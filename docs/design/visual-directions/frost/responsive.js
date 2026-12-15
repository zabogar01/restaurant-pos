/* The gallery gives each drawing a real window. Keep the original review fixtures
   at their reference sizes when opened without the gallery or the live link. */
(() => {
  if (window.name !== 'frost-responsive' && new URLSearchParams(location.search).get('size') !== 'window') return;
  const root = document.documentElement;
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = '../responsive.css';
  document.head.append(sheet);
  root.dataset.screen = WF.id;
  function classify() {
    // These boundaries are the tablet and laptop widths in AC-38.
    root.dataset.layout = innerWidth < 768 ? 'phone' : innerWidth < 1280 ? 'tablet' : 'laptop';
    root.toggleAttribute('data-wide-tablet', innerWidth >= 1024);
    root.toggleAttribute('data-short', innerHeight < 640);
  }
  classify();
  addEventListener('resize', classify);

  document.addEventListener('DOMContentLoaded', () => {
    const $ = selector => document.querySelector(selector);
    const idle = $('.floor-idle, .pos__actor .idle');
    if (idle) idle.textContent = 'Idle 30s';
    if (WF.id === 'BO-shell') $('#idle').textContent = 'Simulate idle timeout';

    // A pointer press must keep its target under the finger through release.
    // Only centre keyboard focus when a ring needs room inside its scroller.
    document.addEventListener('focusin', event => {
      if (event.target.matches(':focus-visible') && event.target.closest('.bocontent, .office-dialog, .bonav, .login-page')) {
        event.target.scrollIntoView({block:'center', inline:'nearest'});
      }
    });

    if (WF.id !== 'POS-03' && WF.id !== 'POS-04') return;
    const order = WF.id === 'POS-03';
    const panel = $(order ? '.orderpanel' : '.pos__body > div:first-child');
    const strip = document.createElement('div');
    strip.className = 'running';
    $('.pos__bar').after(strip);
    function figures() {
      // Mirror the committed figures, never the tentative sheet amount.
      const total = panel.querySelector('.totals:not([hidden]) .t--grand .mono:not([hidden])');
      if (!total) return;
      const label = total.parentElement.firstElementChild;
      if (label.textContent !== 'Total') label.textContent = 'Total';
      strip.replaceChildren();
      const row = document.createElement('div');
      row.textContent = 'Total';
      const value = document.createElement('span');
      value.textContent = total.textContent;
      row.append(value);
      const tax = total.closest('.totals').querySelector('.t--incl .mono:not([hidden])');
      if (tax) {
        const included = document.createElement('small');
        included.textContent = tax.parentElement.firstElementChild.textContent;
        const amount = document.createElement('b');
        amount.textContent = tax.textContent;
        included.append(amount);
        row.append(included);
      }
      strip.append(row);
      if (!order) {
        const balance = panel.children[1].querySelector('.rowflex .mono:not([hidden])');
        if (balance) {
          const due = document.createElement('div');
          due.textContent = 'Balance';
          const amount = document.createElement('span');
          amount.textContent = balance.textContent;
          due.append(amount);
          strip.append(due);
        }
      }
    }
    figures();
    if (!order) {
      const tender = $('.settlement-methods').parentElement;
      const close = tender.lastElementChild;
      close.classList.add('close-band');
      function placeClose() {
        const destination = root.dataset.layout === 'phone' ? $('.pos') : tender;
        if (close.parentElement !== destination) destination.append(close);
      }
      if (!$('.pos__body').inert) {
        placeClose();
        addEventListener('resize', placeClose);
      }
      return;
    }
    new MutationObserver(figures).observe(panel, {childList:true, subtree:true});

    // Phone sheets retain the existing inert panel. Give the scroller a read-only
    // copy of the committed lines without reusing any links, IDs or remove slots.
    function context() {
      const body = $('.flow-sheet .sheet__body');
      if (!body) return;
      // In a shallow window the quantity keys scroll with the options so
      // there is still room for the two full-height decision buttons.
      const stepper = $('.flow-stepper');
      if (stepper) {
        const destination = root.hasAttribute('data-short') ? body : $('.flow-commit');
        if (stepper.parentElement !== destination) destination.prepend(stepper);
      }
      if (body.querySelector('.order-context')) return;
      const view = document.createElement('section');
      view.className = 'order-context';
      for (const source of panel.querySelectorAll('.orderpanel__head, .lines')) {
        const copy = source.cloneNode(true);
        copy.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
        copy.querySelectorAll('a, button').forEach(node => {
          const text = document.createElement('div');
          text.className = node.classList.contains('line__x') ? 'line__x line__x--empty' : node.className;
          if (!node.classList.contains('line__x')) text.append(...node.childNodes);
          node.replaceWith(text);
        });
        view.append(copy);
      }
      body.append(view);
    }
    context();
    addEventListener('resize', context);
    new MutationObserver(context).observe($('.pos'), {childList:true});
  });
})();
