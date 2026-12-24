/* The lead supplies PLAYWRIGHT_MODULE and an external DESIGN_EVIDENCE_DIR. */
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE);
const out = path.resolve(process.env.DESIGN_EVIDENCE_DIR);
if (out === process.cwd() || out.startsWith(process.cwd() + path.sep)) throw Error('Keep evidence outside this worktree.');
const root = path.resolve('docs/design/visual-directions/frost');
const gallery = pathToFileURL(path.join(root, 'responsive.html')).href;
const targets = [[360,740], [768,1024], [1024,768], [1280,800], [1920,1080]];
const subjects = {
  lock: '.lock .keypad', floor: '.floor-grid:not([hidden]) .floor-table',
  order: '.flow-sheet [data-option]', settlement: '.tender-lower .keypad',
  login: '#sign-in', shell: '.bonav [data-nav]', tables: '#table-label', settings: '.settings-group'
};
const report = {measurements:[], keyboard:[], failures:[]};
const check = (ok, name, details) => { if (!ok) report.failures.push({name, details}); };

function measure({id, selector}) {
  const scope = id==='reauth' ? document.querySelector('#reauth-dialog[open]') :
    id==='approval' ? document.querySelector('[data-when~="approval"]:not([hidden]) .modal') : document;
  if (!scope) throw Error('Missing '+id+' dialog');
  const visible = e => e && e.getClientRects().length && getComputedStyle(e).visibility === 'visible' &&
    (!e.closest('details:not([open])') || e.matches('summary'));
  const find = s => [...scope.querySelectorAll(s)].find(visible);
  const rect = e => {
    const {left,top,width,height} = e.getBoundingClientRect();
    return [left,top,width,height].map(Math.round);
  };
  const inside = e => {
    if (!visible(e)) return false;
    const b = e.getBoundingClientRect();
    if (b.left < -1 || b.top < -1 || b.right > innerWidth+1 || b.bottom > innerHeight+1) return false;
    for (let p=e.parentElement; p && p!==document.body; p=p.parentElement) {
      const r=p.getBoundingClientRect(), style=getComputedStyle(p);
      if (style.display === 'contents') continue;
      if (style.overflowX !== 'visible' && (b.left < r.left-1 || b.right > r.right+1)) return false;
      if (style.overflowY !== 'visible' && (b.top < r.top-1 || b.bottom > r.bottom+1)) return false;
    }
    return true;
  };
  const m = {id, width:innerWidth, height:innerHeight, layout:document.documentElement.dataset.layout,
    scroll:document.documentElement.scrollWidth, errors:[], controls:0, pinned:{}};
  if (!find(selector)) m.errors.push('Missing ' + selector);
  if (m.scroll > document.documentElement.clientWidth) m.errors.push('Horizontal page overflow');
  // Only the grand band may extend past its own totals box, and only into
  // the surrounding padding. Its parent and the page must still fit.
  const bleed = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--frost-grand-total-bleed'));
  const withinBleed = e => {
    if (!e.matches('.totals') || e.scrollWidth - e.clientWidth > bleed) return false;
    const band = e.querySelector('.t--grand');
    if (!visible(band)) return false;
    const b = band.getBoundingClientRect(), p = e.parentElement.getBoundingClientRect();
    return b.left >= p.left && b.right <= p.right && [...e.children].every(row =>
      row===band || row.getBoundingClientRect().right <= e.getBoundingClientRect().right+1);
  };
  const bad = [...scope.querySelectorAll('*')].filter(e => visible(e) && e.clientWidth && !withinBleed(e) &&
    e.scrollWidth > e.clientWidth + 1 && !e.matches('input, textarea, select, .office-announcement, .served-tile-name'));
  for (const e of bad.slice(0,6)) m.errors.push(['Horizontal content overflow',e.id||e.className||e.tagName,e.scrollWidth,e.clientWidth]);
  // Compare the actual boxes with D's minima independently of the CSS tokens.
  // Empty slots reserve space but must never be counted as controls.
  m.targets = {};
  const minima = [
    ['standard', '.actions .btn, .floor-action--primary, .flow-save, [data-cancel], [data-option], .close-band .btn, .modal__foot .btn', 0,72],
    ['compact', '.btn--sm, .floor-action:not(.floor-action--primary), .listrow > a', 0,48],
    ['payment', '.settlement-methods .btn, .tender-body > .rowflex .btn', 0,56],
    ['tile', '.tile', 150,96],
    ['category', '.cat', 172,72],
    ['remove', 'a.line__x', 56,56],
    ['reserved', '.line__x--empty', 56,56],
    ['PIN', '.lock .key', 88,88],
    ['tender', '.tender-lower .key', 88,72],
    ['approval', '.modal .key', 72,72],
    ['back', '.pos__bar > a:first-child', 64,48],
    ['floor', '.floor-table', 0,144],
    ['stepper', '.flow-stepper button', 88,88]
  ];
  if (document.documentElement.dataset.screen.startsWith('POS-')) {
    for (const [kind,match,w,h] of minima) {
      const boxes = [...scope.querySelectorAll(match)].filter(visible);
      if (boxes.length) m.targets[kind] = boxes.length;
      for (const el of boxes) {
        const b = el.getBoundingClientRect();
        if (b.width < w || b.height < h) m.errors.push(['Small '+kind,rect(el),[w,h]]);
        if (kind==='reserved' && (el.textContent.trim() || el.matches('a,button,[tabindex]') || el.children.length))
          m.errors.push(['Occupied reserved slot',rect(el)]);
      }
    }
  }
  const pins = [];
  if (scope!==document) {
    if (!inside(scope) || scope.scrollWidth>scope.clientWidth+1) m.errors.push(['Dialog bounds',rect(scope)]);
    for (const el of scope.querySelectorAll('h2, p, label, #credential-message, .modal__foot .muted')) {
      if (!visible(el)) continue;
      el.scrollIntoView({block:'center'});
      if (!inside(el) || el.scrollHeight>el.clientHeight+1) m.errors.push(['Dialog text clipped',el.textContent,rect(el)]);
    }
    if (id==='reauth' && !find('#credential-message')?.textContent.trim()) m.errors.push('No password explanation');
    if (id==='approval' && m.targets.approval!==12) m.errors.push('Missing approval keys');
  }
  if (['floor','order','settlement'].includes(id)) pins.push('.floor-actor, .pos__actor');
  if (['order','settlement'].includes(id)) pins.push(find('.running') ? '.running span' : '.totals .t--grand .mono');
  if (['order','settlement','menu'].includes(id) && (innerWidth<768 || innerHeight<640)) {
    const tax = find('.running > div:first-child small');
    const source = document.querySelector('.totals:not([hidden]) .t--incl .mono:not([hidden])');
    if (!tax || !source || tax.firstChild.textContent!=='Includes tax 10%' ||
        tax.querySelector('b')?.textContent!==source.textContent ||
        tax.getBoundingClientRect().top < find('.running span').getBoundingClientRect().bottom ||
        find('.totals .t--incl')) m.errors.push('Included tax must appear once below the committed total');
    pins.push('.running small');
  }
  if (id === 'settlement') {
    pins.push(find('.running') ? '.running > div:last-child span' : '.pos__body > div:first-child > div:nth-child(2) .mono');
    pins.push('.close-band .btn');
  }
  if (id === 'order') pins.push('[data-cancel]', '.flow-save');
  if (id === 'tables') pins.push('.bonav [aria-current=page]');
  function pinned() {
    for (const s of pins) {
      const el = find(s);
      if (!inside(el)) m.errors.push(['Missing or clipped fixed content',s]);
      else if (m.pinned[s] && String(m.pinned[s]) !== String(rect(el))) m.errors.push(['Moved',s,rect(el)]);
      else m.pinned[s] = rect(el);
    }
  }
  pinned();
  const controls = [...scope.querySelectorAll('a[href], button, input, select, textarea, summary, [role=button], .key, .btn')];
  for (const el of controls) {
    if (!visible(el) || el.closest('[inert]')) continue;
    el.scrollIntoView({block:'center',inline:'nearest'});
    m.controls++;
    const b=el.getBoundingClientRect(), label=el.id||el.getAttribute('aria-label')||el.textContent.trim().slice(0,40);
    if (!inside(el) || !b.width || !b.height || (!el.matches('input,select,textarea') &&
        (el.scrollWidth > el.clientWidth+1 || el.scrollHeight > el.clientHeight+1) && getComputedStyle(el).display!=='inline')) {
      m.errors.push(['Clipped',label,rect(el)]);
    }
    if (el.matches('a[href],button,input,select,textarea') && !el.disabled && !el.matches('[aria-disabled=true]')) {
      // A wrapped inline link has one hit area per line. The centre of the
      // enclosing rectangle can be blank space between the two text runs.
      for (const fragment of el.getClientRects()) {
        if (!fragment.width || !fragment.height) continue;
        const hit=document.elementFromPoint(fragment.left+fragment.width/2,fragment.top+fragment.height/2);
        if (!el.contains(hit)) m.errors.push(['Covered',label,rect(el),hit?.className]);
      }
    }
  }
  pinned();
  if (id==='stock') {
    const tile=find('[data-item=long]'), tag=tile.querySelector('.tag--86'), price=tile.querySelector('.tile__p');
    tile.scrollIntoView({block:'center'});
    const name=tile.querySelector('.served-tile-name').textContent;
    const range=document.createRange();
    range.selectNodeContents(tag);
    const lines=range.getClientRects().length;
    m.stock={tile:rect(tile),tag:rect(tag),price:rect(price),lines};
    const box=tile.getBoundingClientRect();
    if (lines<1 || lines>2 || tag.textContent!=='Out of stock' || price.textContent!=='99.999.999' ||
        tile.getAttribute('aria-label')!==name+', 99.999.999, out of stock' || tile.getAttribute('aria-disabled')!=='true' ||
        price.getBoundingClientRect().right> tag.getBoundingClientRect().left ||
        ![price,tag].every(el=>{
          const b=el.getBoundingClientRect();
          return inside(el) && b.left>=box.left && b.top>=box.top && b.right<=box.right && b.bottom<=box.bottom &&
            el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1;
        })) m.errors.push(['Stock tag or price',m.stock]);
  }
  if (!m.controls) m.errors.push('No controls measured');
  return m;
}

// Do not focus or scroll a control from the test. A missing tab stop must
// still be in the expected list, even if it has a negative tabindex.
async function walkKeyboard(p,name) {
  const expected=await p.evaluate(()=>{
    const root=document.querySelector('dialog[open]')||document;
    const nodes=[...root.querySelectorAll('a[href],button,input,select,textarea,summary,[role=button],[tabindex="0"]')]
      .filter(e=>!e.matches(':disabled') && !e.closest('[inert]') && e.getClientRects().length &&
        getComputedStyle(e).visibility==='visible' && (!e.closest('details:not([open])') || e.matches('summary')));
    window.readKeyboardFocus=()=>{
      const e=document.activeElement, index=nodes.indexOf(e);
      if (index<0) return {index};
      const b=e.getBoundingClientRect(), errors=[];
      const fits=(left,top,right,bottom)=>b.left-6>=left && b.top-6>=top && b.right+6<=right && b.bottom+6<=bottom;
      if (!e.matches(':focus-visible') || getComputedStyle(e).boxShadow==='none') errors.push('Missing focus ring');
      if (!fits(0,0,innerWidth,innerHeight)) errors.push('Ring outside viewport');
      for (let a=e.parentElement;a && a!==document.body;a=a.parentElement) {
        const s=getComputedStyle(a);
        if (s.display==='contents') continue;
        const r=a.getBoundingClientRect(), left=r.left+a.clientLeft, top=r.top+a.clientTop;
        const x=s.overflowX!=='visible', y=s.overflowY!=='visible';
        if (!fits(x?left:0,y?top:0,x?left+a.clientWidth:innerWidth,y?top+a.clientHeight:innerHeight))
          errors.push(['Ring clipped',a.id||a.className,[b.x,b.y,b.width,b.height],[left,top,a.clientWidth,a.clientHeight]]);
      }
      return {index,errors,radio:e.type==='radio'};
    };
    return nodes.map(e=>e.id||e.getAttribute('aria-label')||e.textContent.trim().slice(0,42)||e.value);
  });
  const seen=new Set(), errors=[];
  const press=async key=>{
    await p.keyboard.press(key);
    const step=await p.evaluate(()=>window.readKeyboardFocus());
    if (step.index>=0) {
      seen.add(step.index);
      if (step.errors.length) errors.push([expected[step.index],step.errors]);
    }
    return step;
  };
  for (let n=0;n<expected.length*2+3 && seen.size<expected.length;n++) {
    const step=await press('Tab');
    // The sample mode is one native Tab stop. Arrow keys visit both radios
    // and restore the original selection before the walk continues.
    if (step.radio) { await press('ArrowRight'); await press('ArrowLeft'); }
  }
  const missing=expected.filter((_,i)=>!seen.has(i));
  report.keyboard.push({name,expected:expected.length,focused:seen.size,missing,errors});
  check(expected.length && !missing.length && !errors.length,name+' keyboard',{missing,errors});
}

(async () => {
  fs.mkdirSync(out,{recursive:true});
  const browser = await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const p = await browser.newPage();
    p.setDefaultTimeout(5000);
    p.on('pageerror',e=>check(false,p.url(),e.message));
    p.on('requestfailed',r=>check(false,r.url(),r.failure()));
    await p.goto(gallery);
    const links = await p.locator('.sizes a').evaluateAll(nodes=>nodes.map(n=>n.href));
    check(links.length===161 && new Set(links).size===161,'Original 66 previews and 19 dashboard cases at five sizes',links.length);
    const live = new Map();
    async function record(id,selector,name) {
      const m=await p.evaluate(measure,{id,selector});
      report.measurements.push(m);
      check(!m.errors.length,name,m.errors);
      return m;
    }
    async function office(id,name) {
      if (!['login','shell','tables','settings'].includes(id)) return;
      await walkKeyboard(p,name);
      if (id!=='shell') return;
      await p.locator('#idle').click();
      await p.locator('#continue').click();
      await p.locator('#credential-message').waitFor({state:'visible'});
      await p.screenshot({path:path.join(out,name.replace('shell','reauth')+'.png')});
      await record('reauth','#credential',name+' M-6');
      await walkKeyboard(p,name+' M-6');
    }
    async function orderStates(target,size) {
      const url=new URL(target);
      url.searchParams.set('state','served-price');
      await p.goto(url.href);
      await record('pending','a.line__x','pending-'+size);
      url.searchParams.set('state','approval');
      await p.goto(url.href);
      await p.screenshot({path:path.join(out,'approval-'+size+'.png')});
      await record('approval','.keypad .key','approval-'+size);
    }
    for (const [width,height] of targets) {
      await p.setViewportSize({width,height});
      const screens=width===360 ? {...subjects,stock:'[data-item=long] .tag--86'} : subjects;
      for (const [id,selector] of Object.entries(screens)) {
        const name = id+'-'+width;
        try {
          const link=links.find(s=>new URL(s).searchParams.get('screen')===id && new URL(s).searchParams.get('size')===width+'x'+height);
          if (!link) throw Error('Missing gallery link');
          await p.goto(link);
          check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' gallery overflow');
          const frame=p.frame({name:'frost-responsive'});
          const target=frame.url();
          if (id!=='stock') live.set(id,target);
          check(await frame.evaluate(()=>[innerWidth,innerHeight].join('x'))===width+'x'+height,name+' frame dimensions');
          await p.goto(target);
          if (id==='stock') {
            check(new URL(target).searchParams.get('state')==='served-extremes-86',name+' state');
            await p.locator('[data-item=long]').evaluate(el=>el.scrollIntoView({block:'center'}));
          }
          await p.screenshot({path:path.join(out,name+'.png')});
          const m=await record(id,selector,name);
          await office(id,name);
          if (['login','settings','tables'].includes(id)) {
            const disclosure=p.locator('details.office-fixture > summary').first();
            await disclosure.click();
            const expanded=await p.evaluate(measure,{id,selector});
            report.measurements.push({...expanded, disclosure:'open'});
            check(!expanded.errors.length && expanded.controls>m.controls,name+' review controls',expanded.errors);
            await walkKeyboard(p,name+' review controls');
            await disclosure.click();
          }
          if (id==='order') {
            const total=()=>p.evaluate(()=>document.querySelector('.running span')?.textContent);
            const before=await total();
            await p.locator('[data-group="0"][data-option="0"]').click();
            await p.locator('[data-step="1"]').click();
            check(before && await total()===before,name+' preserves committed total');
            await p.locator('[data-cancel]').click();
            check(!await p.locator('.flow-sheet').count() && await total()===before,name+' cancel');
            const menu=await p.evaluate(measure,{id:'menu',selector:'.menugrid .tile'});
            report.measurements.push(menu);
            check(!menu.errors.length,name+' menu',menu.errors);
            await p.screenshot({path:path.join(out,'menu-'+width+'.png')});
            await orderStates(target,width);
          }
        } catch (e) { check(false,name,e.message); }
      }
    }
    // Rotate the smallest phone. Exercise the short-height rules independently
    // of the forty prescribed gallery frames.
    await p.setViewportSize({width:740,height:360});
    for (const [id,target] of live) {
      await p.goto(target);
      await p.screenshot({path:path.join(out,id+'-rotated.png')});
      await record(id,subjects[id],id+' rotated');
      await office(id,id+'-rotated');
      if (id==='order') await orderStates(target,'rotated');
    }
    for (const [width] of targets) {
      const measured=report.measurements.filter(m=>m.width===width);
      for (const kind of ['standard','compact','payment','tile','category','remove','reserved','PIN','tender','approval','back','floor','stepper'])
        check(measured.some(m=>m.targets[kind]),'Missing '+kind+' measurement at '+width);
    }
  } finally { await browser.close(); }
  fs.writeFileSync(path.join(out,'design024.json'),JSON.stringify(report,null,2));
  console.log(report.measurements.length+' measurements, '+report.failures.length+' failures.');
  if (report.failures.length) { console.log(JSON.stringify(report.failures,null,2)); process.exitCode=1; }
})().catch(e=>{console.error(e);process.exitCode=1;});
