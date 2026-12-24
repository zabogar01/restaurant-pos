/* The lead supplies PLAYWRIGHT_MODULE and DESIGN_EVIDENCE_DIR outside the worktree. */
const fs=require('node:fs'), path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE);
const out=path.resolve(process.env.DESIGN_EVIDENCE_DIR);
if(out===process.cwd()||out.startsWith(process.cwd()+path.sep))throw Error('Keep evidence outside the worktree.');
fs.mkdirSync(out,{recursive:true});
const root=path.resolve('docs/design/visual-directions/frost');
const gallery=pathToFileURL(path.join(root,'responsive.html')).href;
const today=pathToFileURL(path.join(root,'back-office/today.html')).href+'?size=window&state=';
const report={measurements:[],checks:[],failures:[]};
let browser,context,viewport,name;
function check(ok,label,detail){
  const record={...viewport,name,label,passed:!!ok};
  report.checks.push(record);
  if(!ok)report.failures.push({...record,detail});
}
async function isolated(label,run){
  name=label;
  const p=await context.newPage();
  p.setDefaultTimeout(5000);
  p.on('pageerror',e=>check(false,'Page error',e.message));
  p.on('requestfailed',r=>check(false,r.url(),r.failure()));
  try{
    await p.setViewportSize(viewport);
    await run(p);
  }catch(error){
    check(false,'Case completed',error.stack);
    await p.screenshot({path:path.join(out,name+'-failed-'+viewport.width+'.png'),timeout:3000}).catch(()=>{});
  }finally{await p.close();}
}
const cases=['default','ready','empty','one-day','zero','prior-zero','same','same-date','loading','error','partial',
  'overflow','incident','receipt','reauth','reauth-kitchen','phase0','today-proposal','session-ended-draft'];
const days=['2026-09-29','2026-09-30','2026-10-01','2026-10-02','2026-10-03','2026-10-04','2026-10-05'];
const quick='nav[aria-label="Quick actions"] a';
const points='.trend a';

function measure(){
  const errors=[],targets=[],figures=[];
  const scope=document.querySelector('dialog[open]')||document;
  const visible=e=>e?.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&
    (e.matches('summary')||!e.closest('details:not([open])'));
  const box=e=>e.getBoundingClientRect();
  const onScreen=e=>visible(e)&&box(e).top>=0&&box(e).bottom<=innerHeight+1;
  const state=document.documentElement.dataset.state;
  const first={};
  for(const selector of ['.office-day','#orders-summary','#orders-rows tr:first-child','.office-emergency:not([hidden]) a','.office-receipt','#reauth-alert button']){
    const e=document.querySelector(selector);
    if(visible(e))first[selector]=box(e).toJSON();
  }
  if(visible(document.querySelector('#orders-table'))&&!scope.matches?.('dialog')){
    for(const selector of ['.office-day','#orders-summary','#orders-rows tr:first-child','[aria-label="Quick actions"] a']){
      if(!onScreen(document.querySelector(selector)))errors.push(['below fold',selector]);
    }
  }
  if(document.documentElement.scrollWidth>innerWidth)errors.push('Horizontal page scroll');
  for(const e of scope.querySelectorAll('*')){
    if(!visible(e)||!e.clientWidth||e.matches('input,select,.office-announcement'))continue;
    if(e.scrollWidth>e.clientWidth+1)errors.push(['horizontal overflow',e.id||e.className||e.tagName,e.scrollWidth,e.clientWidth]);
  }
  // Scroll one subject at a time. Test every scroll owner, including the phone rail.
  for(const e of scope.querySelectorAll('a[href],button,input,select,summary,.amount,td.num,td.time')){
    if(!visible(e))continue;
    const figure=e.matches('.amount,td'), label=e.id||e.ariaLabel||e.innerText;
    e.scrollIntoView({block:'center',inline:'nearest'});
    const r=box(e);
    if(!r.width||!r.height||r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1)
      errors.push(['outside viewport',label,r.toJSON()]);
    if(!e.matches('input,select')&&e.clientHeight&&e.scrollHeight>e.clientHeight+1)errors.push(['clipped text',label]);
    if(e.matches('.office-button')&&r.height<(e.matches('.small')?28:36))errors.push(['button height',label]);
    for(let parent=e.parentElement;parent&&parent!==document.body;parent=parent.parentElement){
      const b=box(parent),s=getComputedStyle(parent);
      if(s.overflowX!=='visible'&&(r.left<b.left-1||r.right>b.right+1)||
         s.overflowY!=='visible'&&(r.top<b.top-1||r.bottom>b.bottom+1))errors.push(['clipped',label,parent.id||parent.className]);
    }
    if(!e.disabled&&!e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))
      errors.push(['covered',label]);
    if(figure){
      const range=document.createRange();
      range.selectNodeContents(e);
      const text=range.getBoundingClientRect();
      if(range.getClientRects().length!==1||text.left<r.left-1||text.right>r.right+1)errors.push(['split or shortened',label]);
      figures.push([label,text.width]);
    }else targets.push([label,r.width,r.height]);
  }
  return {state,width:innerWidth,height:innerHeight,first,targets,figures,errors};
}

async function inspect(p,state,links){
  const id=state==='default'?'today':state==='session-ended-draft'?'today-draft':state==='today-proposal'?state:'today-'+state;
  const size=viewport.width+'x'+viewport.height;
  const href=links.find(link=>link.endsWith('?screen='+id+'&size='+size));
  check(href,'Registered gallery link',id);
  if(!href)return;
  await p.goto(href);
  const frame=p.frame({name:'frost-responsive'});
  await frame.locator('html[data-state="'+state+'"][data-layout]').waitFor({state:'attached'});
  check(await frame.evaluate(()=>innerWidth+'x'+innerHeight)===size,'Preview window');
  check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Gallery fits');
  const live=await p.locator('#live').getAttribute('href');
  const preview=frame.url();
  await p.goto(live);
  // Both entry points add the incident's default alert context on load.
  check(p.url()===preview,'Fit this window keeps the fixture',{preview,live:p.url()});
  const shot=suffix=>p.screenshot({path:path.join(out,state+'-'+viewport.width+suffix+'.png')});
  await shot('');
  const visible=s=>p.locator(s).first().isVisible();
  check(await p.evaluate(()=>document.documentElement.dataset.state)===state,'Requested state');
  if(state==='session-ended-draft'){
    check(await visible('#draft-note')&&!await visible('.bo')&&await p.locator('#username').inputValue()===''&&
      await p.locator('#password').inputValue()==='','BO-01 isolates the held draft');
  }else if(state==='phase0'){
    check(await p.locator('main *, .bonav *, .office-day').count()===0,'Phase 0 stays empty');
  }else{
    const reading=['loading','error'].includes(state);
    check(await visible('.office-day')===!reading&&await visible('#orders-title')===!reading,'Operational read');
    check(await p.locator(quick).count()===4,'Quick routes remain present');
    check(await visible('#proposal')===(state==='today-proposal'),'Proposal isolation');
    check(await visible('#orders-table')===(!reading&&state!=='ready'),'Outstanding orders');
    if(state==='ready')check(await p.locator('#orders-summary').innerText()==='No open orders. Review the day at End of day.','No open orders');
    if(await visible('#orders-table'))check((await p.locator('#orders-summary').innerText()).includes('at the POS'),'POS instruction');
    if(reading||['empty','partial'].includes(state)){
      check(await p.locator('.snapshot,.trend,.amount').count()===0,'No invented report');
      check(await visible('main button')===['partial','error'].includes(state),'Retry only on failure');
      if(state==='empty'){
        check(await visible('#sales .office-empty'),'First run');
        check(await p.locator('#orders-rows tr').count()===3&&await visible('#orders-rows tr')&&
          (await p.locator('#orders-summary').innerText()).startsWith('3 orders remain open.'),'First evening retains all outstanding orders');
      }
    }else{
      const expected=state==='one-day'?1:7;
      const comparison=await p.locator('.snapshot:last-child .net p').innerText();
      const values=await p.locator('.snapshot:last-child .figures dd:first-of-type').allTextContents();
      check(values.length===6&&await p.locator(points).count()===expected,'Tiles and real points',values);
      const captions={'one-day':'No earlier report','prior-zero':'Up +2.327.575 from Sun 4 Oct 2026 (net sales 0)',
        zero:'Down −2.017.500',same:'Unchanged',overflow:'Up +999.997.982.499',
        'same-date':'Up +310.075 from Mon 5 Oct 2026, closed 14:00 WIB'};
      check(comparison.includes(captions[state]||'Up +310.075 from Sun 4 Oct 2026'),'Comparison',comparison);
      if(state==='zero')check(values.join('|')==='0|0|—|0|0|0'&&await p.locator('.net > .amount').innerText()==='0'&&
        await p.locator('.track span').last().evaluate(e=>!e.offsetWidth),'Real zero and undefined average',values);
      else if(state==='overflow')check(values[0]==='999.999.999.999'&&await p.locator('#orders-rows tr').count()===36,'Stress sample',values);
      else check(values.join('|')==='2.483.500|9|258.619|247.500|155.925|2','Stored figures and rounded average',values);
      const rows=await p.locator(points).evaluateAll(nodes=>nodes.map(a=>({
        id:new URL(a.href).searchParams.get('report'),date:a.querySelector('time').dateTime,
        label:a.ariaLabel,caption:a.querySelector('time').textContent,value:a.querySelector('.amount').innerText,
        sample:new URL(a.href).searchParams.get('state'),
        bar:a.querySelector('.track span').getBoundingClientRect().width,track:a.querySelector('.track').getBoundingClientRect().width
      })));
      if(state==='zero')check(rows.at(-1).sample==='emptyday','Explicitly orderless day opens the no-orders sample');
      if(state==='prior-zero')check(rows.at(-2).value==='0'&&rows.at(-2).sample!=='emptyday','Refunded day retains its report');
      const openings=state==='same-date'?[...days.slice(1),days.at(-1)]:days;
      const keys=state==='same-date'?[...days.slice(1,-1),'close-41','close-42']:days;
      if(state==='same-date'){
        const [first,second]=rows.slice(-2);
        check(first.label!==second.label&&first.id!==second.id&&first.date===second.date,'Distinct same-date reports',[first,second]);
        for(const [row,time] of [[first,'14:00 WIB'],[second,'06:00 WIB next day']]){
          check(row.caption==='Mon 5 Oct, closed '+time&&row.label.startsWith('Mon 5 Oct 2026, closed '+time+','),
            'Closing time in visible and accessible labels '+time,row);
        }
        check((await p.locator('#report-title').innerText()).includes('Mon 5 Oct 2026, closed 06:00 WIB next day'),'Latest close identified');
      }
      const max=rows.reduce((peak,r)=>{const n=BigInt(r.value.replaceAll('.',''));return n>peak?n:peak;},0n);
      for(const [i,r] of rows.entries()){
        check(r.date===openings.at(i-expected)&&r.id===keys.at(i-expected)&&r.label.includes(r.value+' IDR, open report'),'Report identity and name '+i,r);
        const ratio=max?Number(BigInt(r.value.replaceAll('.',''))*100000n/max)/100000:0;
        check(r.track>0&&Math.abs(r.bar-r.track*ratio)<1,'Zero-based bar '+i,r);
      }
      if(state==='today-proposal'){
        const panel=await p.locator('#proposal').innerText();
        check(await p.locator('#proposal dt').count()===6&&panel.includes('Not a report.')&&
          await p.locator('#proposal a').count()===0,'Proposal labelling and no live report');
        check(!/\b(Up|Down)\b/i.test(panel)&&
          await p.locator('#proposal .net p').textContent()==='Last closed day, Mon 5 Oct 2026 (full day): 2.327.575',
          'Full-day reference without direction or difference',panel);
      }
    }
    if(state==='incident'||state==='receipt'){
      const above=s=>p.locator(s).evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight);
      check(await above('.office-receipt')&&await visible('.office-emergency')===(state==='incident'),'Receipt urgency');
      if(state==='incident')check(await above('.office-emergency a'),'Emergency above fold');
    }
    if(state.startsWith('reauth')){
      await p.keyboard.press('Escape');
      check(await visible('dialog[open]')&&await p.evaluate(()=>document.activeElement.id==='credential'),'M-6 lock and focus');
      check(await visible('#queue-incidents')===(state==='reauth-kitchen'),'Emergency above scrim');
    }else if(await visible('.snapshot')){
      for(const [selector,suffix] of [['.snapshot','-figures'],['.trend','-trend']]){
        await p.locator(selector).first().evaluate(e=>e.scrollIntoView({block:'start'}));
        await shot(suffix);
      }
      await p.locator('main').evaluate(e=>e.scrollTop=0);
    }
  }
  const m=await p.evaluate(measure);
  report.measurements.push(m);
  check(m.targets.length>0,'Visible controls');
  for(const error of m.errors)check(false,'Geometry',error);
  check(!m.errors.length,'Controls and whole figures fit',m.errors.length);
}

// Reach each target by Tab from the start, without supplying focus to it.
async function reach(p,selector,index=0){
  const target=p.locator(selector).nth(index);
  for(let step=0;step<40;step++){
    if(await target.evaluate(e=>e===document.activeElement)){
      check(await target.evaluate(e=>{
        const r=e.getBoundingClientRect();
        return e.matches(':focus-visible')&&r.top>=6&&r.left>=6&&r.right<=innerWidth-6&&r.bottom<=innerHeight-6&&
          e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
      }),'Unobscured keyboard focus',selector);
      return;
    }
    await p.keyboard.press('Tab');
  }
  throw Error('Unreachable by keyboard: '+selector+' '+index);
}
async function open(p,selector,index,file,day){
  await reach(p,selector,index);
  await Promise.all([p.waitForURL(u=>u.pathname.endsWith('/'+file+'.html')),p.keyboard.press('Enter')]);
  const u=new URL(p.url());
  check(u.pathname.endsWith('/'+file+'.html')&&(!day||u.searchParams.get('report')===day),'Enter destination',u.href);
}
async function walk(){
  const routes=['prototype/back-office/end-of-day','prototype/back-office/reports','frost/back-office/menu','frost/back-office/tables'];
  for(const [i,file] of routes.entries())await isolated('route-'+i,async p=>{
    await p.goto(today+'default');
    await open(p,quick,i,file);
  });
  for(const [i,id] of days.entries())await isolated('point-'+i,async p=>{
    await p.goto(today+'default');
    await open(p,points,i,'frost/back-office/report-detail',id);
  });
  for(const [i,id] of ['close-41','close-42'].entries())await isolated('same-date-'+id,async p=>{
    await p.goto(today+'same-date');
    await open(p,points,i+5,'frost/back-office/report-detail',id);
  });
  for(const state of ['error','partial'])await isolated(state+'-retry',async p=>{
    await p.goto(today+state+'&alerts=both');
    await reach(p,'main button');
    await p.keyboard.press('Enter');
    check(!await p.locator('.snapshot').isVisible()&&await p.locator('#orders-table').isVisible()===(state==='partial'),'Withhold unread figures during retry');
    await p.locator('.snapshot').waitFor();
    check(await p.evaluate(()=>document.activeElement.id)===(state==='partial'?'report-title':'orders-title'),'Recovery focus');
    check(await p.locator('.office-receipt').isVisible()&&await p.locator('.office-emergency').isVisible(),'Alert context survives');
  });
  await isolated('reverse',async p=>{
    await p.goto(today+'default');
    await reach(p,points,6);
    for(let i=5;i>=0;i--){
      await p.keyboard.press('Shift+Tab');
      check(await p.locator(points).nth(i).evaluate(e=>document.activeElement===e),'Reverse point '+i);
    }
  });
  await isolated('resume',async p=>{
    await p.goto(today+'reauth');
    await reach(p,'#switch-manager');
    await p.keyboard.press('Enter');
    check(await p.evaluate(()=>document.activeElement.id==='stay'),'Stay first');
    await p.keyboard.press('Enter');
    await p.keyboard.press('Shift+Tab');
    await p.keyboard.type('sample');
    await p.keyboard.press('Enter');
    check(!await p.locator('dialog').isVisible()&&await p.locator(quick).first().evaluate(e=>e===document.activeElement),'Resume restores route focus');
  });
  await isolated('queued-incident',async p=>{
    await p.goto(today+'reauth-kitchen');
    await reach(p,'#queue-incidents');
    await p.keyboard.press('Enter');
    check(await p.locator('dialog').isVisible(),'Incident deferred behind M-6');
    await p.keyboard.type('sample');
    await Promise.all([p.waitForURL('**/incidents.html*'),p.keyboard.press('Enter')]);
    check(await p.locator('.office-emergency').isVisible(),'Incident still present');
  });
}

(async()=>{
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  context=await browser.newContext();
  for(const [width,height] of [[360,740],[768,1024],[1024,768],[1280,800],[1920,1080]]){
    viewport={width,height};
    let links=[];
    await isolated('gallery',async p=>{
      await p.goto(gallery);
      links=await p.locator('.sizes a').evaluateAll(as=>as.map(a=>a.href));
    });
    for(const state of cases)await isolated(state,p=>inspect(p,state,links));
    await walk();
  }
  check(report.measurements.length===95,'All gallery cases measured',report.measurements.length);
  await context.close();
})().catch(e=>check(false,'Run',e.stack)).finally(async()=>{
  if(browser)await browser.close();
  fs.writeFileSync(path.join(out,'design026.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({measurements:report.measurements.length,checks:report.checks.length,failures:report.failures},null,2));
  if(report.failures.length)process.exitCode=1;
});
