/* The lead supplies PLAYWRIGHT_MODULE and a DESIGN_EVIDENCE_DIR outside the repo. */
const fs=require('node:fs'), path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE);
const root=path.resolve('docs/design/visual-directions/frost');
const url=file=>pathToFileURL(path.join(root,file+'.html')).href;
const out=path.resolve(process.env.DESIGN_EVIDENCE_DIR);
if(out===process.cwd()||out.startsWith(process.cwd()+path.sep))throw Error('Keep evidence outside the worktree.');
fs.mkdirSync(out,{recursive:true});
const report={measurements:[],checks:[],failures:[]};
let width,browser;
function check(ok,name,detail){
  report.checks.push({width,name,passed:!!ok});
  if(!ok)report.failures.push({width,name,detail});
}
const previews={
  items:'#variants-burger dl',availability:'#stock-burger button:enabled',
  categories:'#draft-order [data-move]',switches:'#rate-confirm[open]',
  idle:'#pos-error',tables:'#table-seats',floor:'.floor-seats'
};

// A long collection may scroll vertically. Every control must fit its actual
// scroller and accept a centre hit after scrolling, including beneath sticky headers.
function measure({name,selector}){
  const scope=document.querySelector('dialog[open]')||document;
  const visible=e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&!e.closest('details:not([open])');
  const errors=[], targets=[];
  const layout=document.documentElement.dataset.layout;
  if(!scope.matches?.(selector)&&![...scope.querySelectorAll(selector)].some(visible))errors.push('Missing '+selector);
  if(document.documentElement.scrollWidth>innerWidth)errors.push('Page scrolls sideways');
  for(const e of scope.querySelectorAll('*')){
    if(!visible(e)||!e.clientWidth||e.matches('input,textarea,select,.office-announcement'))continue;
    if(e.scrollWidth>e.clientWidth+1)errors.push(['overflow',e.id||e.className||e.tagName,e.scrollWidth,e.clientWidth]);
  }
  for(const e of scope.querySelectorAll('a[href],button,input,select,textarea')){
    if(!visible(e)||e.closest('[inert]'))continue;
    e.scrollIntoView({block:'center',inline:'nearest'});
    const r=e.getBoundingClientRect(), label=e.id||e.getAttribute('aria-label')||e.innerText;
    let w=0,h=0;
    if(e.matches('.floor-table'))h=144;
    else if(e.matches('.floor-action--primary'))h=72;
    else if(e.matches('.floor-action,.floor-warning a'))h=48;
    else if(e.matches('.office-field'))h=40;
    else if(e.matches('.office-button'))h=e.matches('.small')?28:36;
    if(layout==='phone'&&e.closest('#item-table'))w=h=48;
    if(r.height<h||r.width<w)errors.push(['minimum',label,r.width,r.height,w,h]);
    if(!r.width||!r.height||r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1)errors.push(['viewport',label,r.toJSON()]);
    if(!e.matches('input,textarea,select')&&e.scrollHeight>e.clientHeight+1)errors.push(['clipped label',label]);
    for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){
      const b=p.getBoundingClientRect(),style=getComputedStyle(p);
      if(style.overflowX!=='visible'&&(r.left<b.left-1||r.right>b.right+1)||
        style.overflowY!=='visible'&&(r.top<b.top-1||r.bottom>b.bottom+1))errors.push(['clipped',label,p.id||p.className]);
    }
    if(!e.disabled&&!e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))errors.push(['covered',label]);
    targets.push([label,r.width,r.height]);
  }
  const header=scope.querySelector('#item-table th');
  if(header&&visible(header)){
    const table=header.closest('table'),last=table.querySelector('th:last-child');
    if(header.clientWidth<100||Math.abs(last.getBoundingClientRect().right-table.getBoundingClientRect().right)>1)errors.push('Item columns do not fill the table');
  }
  const tables=[...scope.querySelectorAll('.floor-table')].filter(visible);
  for(const table of tables){
    const mark=table.querySelector('.floor-seats'), subject=table.querySelector('strong').innerText;
    const text=mark?.innerText;
    if(!mark||!/^([2-9]|1\d|20) seats$|^1 seat$/.test(text)||mark.tabIndex>=0||
      !table.getAttribute('aria-label').startsWith(subject+', '+text+' recommended, '))errors.push(['seat label',subject]);
    for(const child of table.querySelectorAll('strong,.floor-seats,.floor-table-amount')){
      const b=child.getBoundingClientRect(),r=table.getBoundingClientRect();
      if(b.left<r.left||b.right>r.right||b.top<r.top||b.bottom>r.bottom)errors.push(['floor content',subject]);
    }
    if(table.matches('.floor-table--open')&&!table.querySelector('.floor-table-amount')?.innerText)errors.push(['missing amount',subject]);
  }
  if(!targets.length)errors.push('No controls');
  return {name,width:innerWidth,height:innerHeight,layout,targets,errors,tables:tables.length};
}

(async()=>{
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  let p,viewport;
  const context=await browser.newContext();
  async function isolated(name,run){
    p=await context.newPage();
    try{
      await p.setViewportSize(viewport);
      p.on('pageerror',e=>check(false,name+' page error',e.message));
      await run();
    }catch(error){
      check(false,name,error.stack);
      await p.screenshot({path:path.join(out,name+'-failed-'+width+'.png'),timeout:3000}).catch(()=>{});
    }finally{await p.close();}
  }
  const navigate=href=>p.goto(href,{waitUntil:'domcontentloaded'});
  // Use the drawings' response selector for deterministic keyboard walks.
  // Pending and settlement are separate observations, independent of tab timers.
  const pending=()=>p.evaluate(()=>{document.querySelector('#fixture-response,#table-response').value='pending';});
  const finish=()=>p.evaluate(()=>document.querySelector('#finish-command').click());
  const go=(screen,state='default')=>navigate(url(screen==='floor'?'pos/floor':'back-office/'+screen)+'?size=window&state='+state);
  const record=async(frame,name,selector,expectedTables)=>{
    const m=await frame.evaluate(measure,{name,selector});
    report.measurements.push(m);
    check(!m.errors.length,name+' geometry',m.errors.slice(0,8));
    if(expectedTables!==undefined)check(m.tables===expectedTables,name+' table count',m.tables);
  };
  const key=k=>p.keyboard.press(k);
  // Tab from the real entry point. Never inject focus or click a keyboard target.
  async function reach(selector){
    for(let i=0;i<90;i++){
      if(await p.evaluate(s=>document.activeElement.matches(s),selector)){
        const hit=await p.evaluate(()=>{
          const e=document.activeElement,b=e.getBoundingClientRect();
          return e.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2));
        });
        check(hit,'Keyboard reaches '+selector);return;
      }
      await key('Tab');
    }
    throw Error('Tab did not reach '+selector);
  }
  async function press(selector,k='Enter'){await reach(selector);await key(k);}
  async function fill(selector,value){
    await reach(selector);await key('ControlOrMeta+a');await key('Backspace');await p.keyboard.type(value);
  }
  const visible=s=>p.locator(s).isVisible();
  const value=s=>p.locator(s).inputValue();
  const text=s=>p.locator(s).innerText();
  async function walkMenu(){
    await go('menu');
    await press('#categories-view');
    check(await visible('#category-table')&&!await visible('#filters'),'Categories alone');
    await press('[data-reorder=mains]');
    await press('[data-move=burger][data-delta="1"]');
    check(await p.locator('#draft-order li').nth(1).getAttribute('data-order-id')==='burger','Move down');
    await press('#save-menu');
    check((await text('#page-status')).includes('Item order in Mains saved.'),'Save complete item order');
    await press('#items-view');
    await fill('#search-items','bur');
    const filter=async (id,letters,expected)=>{
      const selector='#filter-'+id;
      await reach(selector);await p.keyboard.type(letters);await key('Tab');
      check(await value(selector)===expected,'Keyboard filter '+id+' '+expected,await value(selector));
    };
    await filter('category','m','mains');
    await filter('status','ar','Archived');
    check(await visible('#no-match')&&!await visible('#menu-empty'),'No match differs from first run');
    await filter('status','ac','Active');
    await filter('stock','o','Out of stock');
    check(await visible('#no-match')&&await p.evaluate(()=>MenuFixture.commands.length===1),'Stock filter is read only');
    await filter('stock','al','All');
    check(await p.locator('[data-expand=burger]').getAttribute('aria-label')==='3 variants for Burger','Expander begins with its visible count and noun');
    await press('[data-expand=burger]','Space');
    check((await text('#variants-burger')).includes('-10.000')&&await p.locator('#variants-burger button').count()===0,'Read-only signed variant delta');
    await press('[data-stock=burger]');
    await key('Escape');
    check(await p.evaluate(()=>document.activeElement.dataset.stock==='burger'&&MenuFixture.commands.length===1),'Escape cancels availability');
    await key('Enter');await key('Enter');
    check(await text('#page-status')==='Burger is now out of stock. At the POS it is disabled in place, not removed.','FE-038 consequence');
    await press('[data-actions=burger]');
    check(await visible('[data-edit=burger]')&&await visible('[data-item-state=burger]'),'Actions open');
    await press('[data-duplicate=burger]');
    await p.waitForFunction(()=>!!window.ItemFixture);
    check(await p.evaluate(()=>ItemFixture.newItem&&!ItemFixture.commands.length&&ItemFixture.draft.name==='Burger (copy)'&&
      ItemFixture.draft.variants.length===3&&ItemFixture.draft.modifiers.length===3&&ItemFixture.draft.price==='100000'&&
      ItemFixture.draft.variants.every(v=>v.new)),'Duplicate opens an unsaved create');
    await key('Escape');
    check(await visible('#departure'),'Copied fields guarded');
    await key('Escape');
    await press('#save-item');
    await p.waitForFunction(()=>!!window.MenuFixture);
    check(await p.evaluate(()=>MenuFixture.items.some(r=>r.name==='Burger (copy)'&&r.active&&r.available)&&
      !MenuFixture.items.find(r=>r.id==='burger').available),'Explicit create starts available and preserves its source');
    await press('[data-actions=burger]');await press('[data-duplicate=burger]');
    await p.waitForFunction(()=>!!window.ItemFixture);
    check(await value('#item-name')==='Burger (copy 2)','Duplicate avoids an active copy name');
    await record(p,'duplicate-create','#item-name');
  }
  async function walkReturn(){
    await go('menu');
    await press('#new-item');await p.waitForFunction(()=>!!window.ItemFixture);
    check(await value('#item-category')==='','All categories starts unchosen');
    await press('#cancel-edit');await p.waitForFunction(()=>!!window.MenuFixture);
    await p.locator('#filter-category').selectOption('seasonal');
    await press('#new-item');await p.waitForFunction(()=>!!window.ItemFixture);
    check(await value('#item-category')==='','Archived category starts unchosen');
    await fill('#item-name','Plum');await fill('#item-price','25000');await press('#save-item');
    check(await text('#item-category-error')==='Choose a category.'&&await p.evaluate(()=>!ItemFixture.commands.length&&document.activeElement.id==='item-category'),'Unchosen category blocks create');
    await go('menu');
    await p.locator('#filter-category').selectOption('mains');
    await press('#new-item');await p.waitForFunction(()=>!!window.ItemFixture);
    check(await value('#item-category')==='mains','Active category preselected');
    await press('#cancel-edit');await p.waitForFunction(()=>!!window.MenuFixture);
    await fill('#search-items','bur');
    await p.locator('#filter-status').selectOption('All');
    await p.locator('#filter-stock').selectOption('Available');
    await press('[data-actions=burger]');await press('[data-edit=burger]');await p.waitForFunction(()=>!!window.ItemFixture);
    await fill('#item-name','Sandwich');await press('#save-item');await p.waitForFunction(()=>!!window.MenuFixture);
    check(await value('#search-items')==='bur'&&await value('#filter-category')==='mains'&&await value('#filter-status')==='All'&&
      await value('#filter-stock')==='Available'&&await visible('#no-match')&&await text('#page-status')==='Sandwich saved.'&&
      await p.evaluate(()=>document.activeElement.id==='page-status'),'Return keeps all filters and focuses named result for a renamed item');
  }
  async function walkIdleRecovery(){
    await go('settings','idle-stale');
    check(await value('#pos-idle')==='5'&&await value('#office-idle')==='60'&&await text('#pos-current')==='Current value: 10 minutes'&&
      await text('#office-current')==='Current value: 30 minutes'&&await p.locator('#save-idle').isDisabled(),'Compare both current limits with unchanged draft before choosing');
    await press('#use-idle');
    check(await value('#pos-idle')==='10'&&await value('#office-idle')==='30'&&await p.evaluate(()=>SettingsFixture.commands===1),'Use current pair sends nothing');
    await go('settings','idle-stale');await pending();await press('#keep-idle');
    check(await value('#pos-idle')==='5'&&await value('#office-idle')==='60'&&await p.evaluate(()=>SettingsFixture.commands===1),'Keep preserves both draft limits without a save');
    await press('#save-idle');await finish();
    check((await text('#pos-limit')).startsWith('5 minutes')&&(await text('#office-limit')).startsWith('60 minutes')&&
      await p.evaluate(()=>SettingsFixture.commands===2&&SettingsFixture.version===4),'Explicit save after Keep compares against the new pair');
    for(const discard of [false,true]){
      await go('settings','idle-unknown-read-failed');
      const withheld=()=>p.evaluate(()=>['pos-limit','office-limit','pos-current','office-current'].every(id=>!document.getElementById(id).textContent));
      check(await withheld()&&await p.locator('#save-idle').isDisabled()&&await value('#pos-idle')==='5','Failed read withholds current pair, preserves draft');
      if(discard){
        await press('#cancel-idle');await press('#discard');
        check(await withheld()&&!await visible('#idle-view')&&!await visible('#change-idle')&&await visible('#retry-idle'),'Discard leaves no stale facts');
      }
      await press('#retry-idle');
      check(await p.evaluate(()=>SettingsFixture.commands===1&&SettingsFixture.rereads===2)&&
        (discard?(await text('#pos-limit')).startsWith('5 minutes'):await visible('#idle-choices')&&await value('#pos-idle')==='5'),'Retry reads only, '+(discard?'after discard':'before comparing a changed pair'));
    }
  }
  async function walkSettings(){
    await go('settings','first-run');
    const on=k=>p.locator('#'+k+'-switch').getAttribute('aria-checked');
    check(await on('tax')==='true'&&await on('service')==='true'&&await value('#tax-rate')===''&&await value('#service-rate')===''&&
      (await text('#pos-limit')).startsWith('10 minutes')&&(await text('#office-limit')).startsWith('60 minutes'),'Defaults before version 1');
    await go('settings','edit');
    await press('#tax-switch','Space');await press('#service-switch','Space');
    check(await value('#tax-rate')==='10'&&await value('#service-rate')==='5'&&await on('tax')==='false'&&await on('service')==='false','Off retains both rates');
    await pending();await press('#save-settings');
    const copy=await text('#rate-confirm');
    check(['removes the tax line','Prices include tax, so they do not go down','lowers the total','Orders already open keep','Only orders opened after you save'].every(t=>copy.includes(t))&&
      await p.evaluate(()=>document.activeElement.id==='confirm-back'&&!SettingsFixture.commands),'Confirmation before any write',copy);
    await press('#confirm-save');
    check(await p.evaluate(()=>SettingsFixture.pending&&SettingsFixture.version===4),'Rate save pending');
    await finish();
    check(await p.evaluate(()=>SettingsFixture.version===5),'Version 5 answered');
    check(await text('#tax-state')==='Off'&&await text('#service-state')==='Off'&&await p.evaluate(()=>SettingsFixture.commands===1),'One settings version');
    await press('[data-change=tax]');
    await press('#tax-switch','Space');await press('#service-switch','Space');
    check(await value('#tax-rate')==='10'&&await value('#service-rate')==='5'&&await on('tax')==='true'&&await on('service')==='true','Rates restored');
    await press('#save-settings');
    check(await text('#confirm-effect')==='Turning tax on shows the tax line on new orders. Prices include tax, so they do not go up. Turning the service charge on adds it to new orders and raises their total by the charge.','Both switch-on effects');
    await go('settings','service-off');
    await fill('#service-rate','0');await press('#service-switch','Space');await pending();await press('#save-settings');
    check(await text('#confirm-effect')==='The new service charge is 0%, so turning it on does not change the total of new orders.','New service rate zero replaces increase');
    await press('#confirm-save');await finish();
    await press('[data-change=service]');
    await fill('#service-rate','5');await press('#service-switch','Space');await press('#save-settings');
    check((await text('#confirm-changes')).includes('from 0% to 5%')&&
      await text('#confirm-effect')==='The service charge was 0%, so turning it off does not change the total of new orders.','Previous rate zero replaces decrease even with a new stored rate');
    await go('settings');
    await pending();await press('#change-idle');
    for(const [pos,office] of [['',''],['2.5','5.5'],['0','121'],['31','14']]){
      await fill('#pos-idle',pos);await fill('#office-idle',office);await press('#save-idle');
      check((await text('#pos-error')).includes('1 to 30')&&(await text('#office-error')).includes('15 to 120')&&
        await p.evaluate(()=>document.activeElement.id==='pos-idle'&&!SettingsFixture.commands),'Idle bounds '+pos+'/'+office);
    }
    await fill('#pos-idle','1');await fill('#office-idle','120');await press('#save-idle');
    check(await p.locator('#save-idle').isDisabled()&&await p.locator('#pos-idle').isDisabled(),'Idle pending');
    await finish();
    check((await text('#idle-status')).includes('sign-ins after saving')&&(await text('#idle-status')).includes('including you')&&
      await p.evaluate(()=>SettingsFixture.version===4&&SettingsFixture.commands===1),'New sign-ins only, no order version');
    await press('#change-idle');await fill('#pos-idle','30');await fill('#office-idle','15');await press('#save-idle');
    await finish();check((await text('#pos-limit')).startsWith('30 minutes'),'POS maximum');
    check((await text('#office-limit')).startsWith('15 minutes'),'Both opposite inclusive bounds');
  }
  async function walkTables(){
    await go('tables','empty');
    await press('#first-table');
    check(await value('#table-seats')===''&&await p.locator('#table-seats').evaluate(e=>e.required),'Seats starts blank and required');
    await press('#save-table');
    check(await text('#label-error')==='Enter a table label.'&&await text('#seats-error')==='Enter a seat count from 1 to 20.'&&
      await p.evaluate(()=>!TableFixture.commands&&document.activeElement.id==='table-label'),'Both required errors together, label focused first');
    await fill('#table-label','Garden');
    for(const v of ['','0','2.5','21']){
      await fill('#table-seats',v);await press('#save-table');
      check((await text('#seats-error')).includes('1 to 20')&&await p.evaluate(()=>!TableFixture.commands&&document.activeElement.id==='table-seats'),'Seats refusal '+v);
    }
    await pending();await fill('#table-seats','1');await press('#save-table');
    check(await p.locator('#table-seats').isDisabled(),'Seats locked pending');await finish();
    check(await text('.table-seats')==='1 seat','Create at minimum');
    await press('#table-rows [data-edit]');await fill('#table-seats','20');await press('#save-table');
    await finish();check(await text('.table-seats')==='20 seats','Maximum saved');
    check(await text('.table-name')==='Garden'&&await p.evaluate(()=>TableFixture.commands===2),'Seats-only edit at maximum');
  }
  for(const [w,height] of [[360,740],[768,1024],[1024,768],[1280,800],[1920,1080]]){
    width=w;viewport={width,height};
    let links=[];
    await isolated('gallery',async()=>{
      await navigate(url('responsive'));
      links=await p.locator('.sizes a').evaluateAll(list=>list.map(a=>a.href));
    });
    for(const [name,selector] of Object.entries(previews))await isolated(name,async()=>{
      const href=links.find(h=>h.endsWith('?screen='+name+'&size='+width+'x'+height));
      check(!!href,'Gallery link '+name);
      if(!href)return;
      // The gallery sets iframe.src after creating an empty frame. Wait for
      // the child navigation and its visible subject before reading its window.
      await p.goto(href,{waitUntil:'load'});
      const frame=p.frame({name:'frost-responsive'});
      await frame.locator(selector).first().waitFor({state:'visible'});
      check(await frame.evaluate(()=>innerWidth+'x'+innerHeight)===width+'x'+height,'Frame '+name);
      if(name==='idle')check(await frame.evaluate(()=>{
        const area=document.querySelector('.bocontent').getBoundingClientRect();
        return ['#pos-error','#office-error'].every(id=>{
          const error=document.querySelector(id).getBoundingClientRect();
          return error.height>0&&error.top>=area.top&&error.bottom<=area.bottom;
        });
      }),'Idle preview opens on both refusals');
      await record(frame,name,selector,name==='floor'?12:undefined);
      // The surrounding gallery is shorter than its iframe. Capture the exact
      // same live URL at the review size, without cropping it to the gallery.
      await p.goto(frame.url(),{waitUntil:'load'});
      await p.screenshot({path:path.join(out,name+'-'+width+'.png')});
    });
    for(const [state,n] of Object.entries({clear:11,dayclosed:11,'after-close':12,'after-close-receipt':12,incident:12,'receipt-warning':12,overflow:24}))await isolated('floor-'+state,async()=>{
      await go('floor',state);await record(p,'floor-'+state,'.floor-seats',n);
    });
    for(const [screen,states] of Object.entries({
      menu:['loading','error','items-partial','item-archived','item-restored','duplicate-item-restore','eightysix','available','leaserejected',
        ...['86','available','item-archive','item-restore'].flatMap(command=>['pending','failure','unknown','session'].map(result=>result+'-'+command)),
        'default','empty','no-match','overflow','archived','row-menu','categories','reorder-items-stale','items-reauth','items-ended'],
      settings:['first-run','tax-off','service-off','switches-off','idle-edit','idle-empty','idle-format','idle-saved','idle-unchanged','idle-failure','idle-unknown','idle-pending','idle-stale','idle-unknown-read-failed'],
      tables:['create','both-empty','seats-empty','seats-format','seats-range']
    }))for(const state of states)await isolated(screen+'-'+state,async()=>{
      await go(screen,state);
      const marker=screen==='menu'?({
        loading:'#read-state p',error:'#retry-read','items-partial':'#retry-read',leaserejected:'#phase-note'
      }[state]||(state.startsWith('session-')?'#menu-reauth[open]':
        /^(pending-|failure-|unknown-|item-archived|item-restored|duplicate-item-restore|eightysix|available)/.test(state)?'#page-status':'button')):
        ({'idle-stale':'#idle-choices','idle-unknown-read-failed':'#retry-idle','both-empty':'#seats-error'}[state]||'button');
      await record(p,screen+'-'+state,marker);
      if(screen==='menu'&&state==='overflow'){
        const diff=await p.evaluate(()=>{
          const owner=document.querySelector('.bocontent');owner.scrollTop=1000;
          return document.querySelector('#item-table th').getBoundingClientRect().top-owner.getBoundingClientRect().top;
        });
        check(Math.abs(diff)<1,'Sticky library header',diff);
      }
    });
    for(const walk of [walkMenu,walkReturn,walkSettings,walkIdleRecovery,walkTables])await isolated(walk.name,walk);
  }
  check(report.measurements.length===345,'All screen measurements',report.measurements.length);
  await context.close();
})().catch(e=>check(false,'Run',e.stack)).finally(async()=>{
  if(browser)await browser.close();
  fs.writeFileSync(path.join(out,'design025.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({measurements:report.measurements.length,checks:report.checks.length,failures:report.failures},null,2));
  if(report.failures.length)process.exitCode=1;
});
