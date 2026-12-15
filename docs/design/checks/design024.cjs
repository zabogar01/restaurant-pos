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
const report = {measurements:[], failures:[]};
const check = (ok, name, details) => { if (!ok) report.failures.push({name, details}); };

function measure({id, selector}) {
  const visible = e => e && e.getClientRects().length && getComputedStyle(e).visibility === 'visible' &&
    (!e.closest('details:not([open])') || e.matches('summary'));
  const find = s => [...document.querySelectorAll(s)].find(visible);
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
  const bad = [...document.querySelectorAll('body *')].filter(e => visible(e) && e.clientWidth && !withinBleed(e) &&
    e.scrollWidth > e.clientWidth + 1 && !e.matches('input, textarea, select, .office-announcement, .served-tile-name'));
  for (const e of bad.slice(0,6)) m.errors.push(['Horizontal content overflow',e.id||e.className||e.tagName,e.scrollWidth,e.clientWidth]);
  const pins = [];
  if (['floor','order','settlement'].includes(id)) pins.push('.floor-actor, .pos__actor');
  if (['order','settlement'].includes(id)) pins.push(find('.running') ? '.running span' : '.totals .t--grand .mono');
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
  const controls = [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [role=button], .key, .btn')];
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
    if (el.matches('.key, .flow-stepper button') && (b.width < 88 || b.height < (id==='settlement'?72:88))) m.errors.push(['Small key',label,rect(el)]);
    if (el.matches('.flow-save, [data-cancel], [data-option], .floor-table') && b.height<72) m.errors.push(['Small target',label,rect(el)]);
  }
  pinned();
  if (!m.controls) m.errors.push('No controls measured');
  return m;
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
    check(links.length===40 && new Set(links).size===40,'Forty distinct previews',links.length);
    const live = new Map();
    for (const [width,height] of targets) {
      await p.setViewportSize({width,height});
      for (const [id,selector] of Object.entries(subjects)) {
        const name = id+'-'+width;
        try {
          const link=links.find(s=>new URL(s).searchParams.get('screen')===id && new URL(s).searchParams.get('size')===width+'x'+height);
          if (!link) throw Error('Missing gallery link');
          await p.goto(link);
          check(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' gallery overflow');
          const frame=p.frame({name:'frost-responsive'});
          const target=frame.url();
          live.set(id,target);
          check(await frame.evaluate(()=>[innerWidth,innerHeight].join('x'))===width+'x'+height,name+' frame dimensions');
          await p.goto(target);
          await p.screenshot({path:path.join(out,name+'.png')});
          const m=await p.evaluate(measure,{id,selector});
          report.measurements.push(m);
          check(!m.errors.length,name,m.errors);
          if (['login','settings','tables'].includes(id)) {
            const disclosure=p.locator('details.office-fixture > summary').first();
            await disclosure.click();
            const expanded=await p.evaluate(measure,{id,selector});
            report.measurements.push({...expanded, disclosure:'open'});
            check(!expanded.errors.length && expanded.controls>m.controls,name+' review controls',expanded.errors);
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
          }
          if (id==='shell') {
            await p.locator('#idle').click();
            check(await p.locator('dialog[open]').isVisible(),name+' M-6');
            await p.screenshot({path:path.join(out,'reauth-'+width+'.png')});
            check(await p.locator('dialog[open] .office-dialog__foot button:visible').evaluateAll(nodes=>nodes.length>0 && nodes.every(n=>{
              const b=n.getBoundingClientRect();return b.left>=0 && b.top>=0 && b.right<=innerWidth && b.bottom<=innerHeight;
            })),name+' M-6 actions');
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
      const m=await p.evaluate(measure,{id,selector:subjects[id]});
      report.measurements.push(m);
      check(!m.errors.length,id+' rotated',m.errors);
    }
  } finally { await browser.close(); }
  fs.writeFileSync(path.join(out,'design024.json'),JSON.stringify(report,null,2));
  console.log(report.measurements.length+' measurements, '+report.failures.length+' failures.');
  if (report.failures.length) { console.log(JSON.stringify(report.failures,null,2)); process.exitCode=1; }
})().catch(e=>{console.error(e);process.exitCode=1;});
