import { randomBytes } from 'node:crypto';
import { createCategory, createItem, readCatalog } from '../../apps/server/src/domain/catalog.js';
import {
  CATALOG_REVISION,
  archiveAtOffice,
  catalogReadsOf,
  createCategoryAtOffice,
  createItemAtOffice,
  createPresetAtOffice,
  deactivatePresetAtOffice,
  makeAvailable,
  mark86,
  openOfficeMenu,
  openOfficePresets,
  openPosOrder,
  outstandingCatalogReads,
  pausePoll,
  tileNamed,
} from '../support/catalog.js';
import { expect, test } from '../support/fixtures.js';

// PHASE1-S7b1, consult C4 item 4 (AC-12's grid half, in two browsers). The back office is in one
// profile and the POS in the other, so each has a cookie jar of its own, and the menu is built through
// the back office's own screens. The POS's clock is installed before its first `goto` and then
// paused: a change can reach the POS only by its poll, and the time the poll is given is stated and
// spent exactly, by `runFor`, never by waiting on a real clock (ADR-011 rule 27). What is asserted
// is state, accessible names and `data-item`, never copy.

const unique = (stem: string) => `${stem}-${randomBytes(4).toString('hex')}`;

/** The budget (AC-12): an 86 reaches a POS tile within three seconds. The poll is every two. */
const BUDGET_MS = 3_000;
const PAGE_MS = 2_000;

const dataItems = (page: import('@playwright/test').Page) =>
  page.locator('.menu-grid > .menu-tile').evaluateAll((tiles) => tiles.map((t) => (t as HTMLElement).dataset.item));

test('P1. an 86 made in the back office reaches the POS tile in two seconds of page time, in place, and its reversal does too', async ({
  world,
  twoProfiles,
}) => {
  const manager = await world.people.manager();
  const cashier = await world.people.cashier();
  const { a: office, b: till } = twoProfiles;
  const category = unique('Mains');
  const names = [unique('Soup'), unique('Satay'), unique('Rice')];

  // 1. The menu, through the screens, and both people signed in.
  await openOfficeMenu(office.page, manager);
  await createCategoryAtOffice(office.page, category);
  for (const [i, name] of names.entries()) await createItemAtOffice(office.page, category, name, String(25_000 + i * 5_000));
  await openPosOrder(till.page, cashier);
  const pos = till.page;
  const soup = tileNamed(pos, names[0]!);
  const satay = tileNamed(pos, names[1]!);
  const rice = tileNamed(pos, names[2]!);
  await expect(soup).toBeVisible();
  await expect(satay).toBeVisible();
  await expect(rice).toBeVisible();
  // The grid of the served menu holds exactly the three, in the order the back office gave them.
  await expect(pos.locator('.menu-grid > .menu-tile')).toHaveCount(3);

  // 2. Pause the POS's clock and wait for it to have no catalog request outstanding.
  await pausePoll(till, pos);
  const order = await dataItems(pos);
  const slot = (await satay.boundingBox())!;
  const grid = (await pos.locator('.menu-grid').boundingBox())!;
  const band = pos.locator('.menu-status');
  const bandBox = (await band.boundingBox())!;
  expect(bandBox.height).toBe(72);
  await expectBandAtBottom(pos);
  const reads = catalogReadsOf(till, pos, CATALOG_REVISION);

  // 3. Mark one item 86 from its BO-03 row. The tile is still enabled: only the poll can bring it.
  await mark86(office.page, names[1]!);
  await expect(satay).not.toHaveAttribute('aria-disabled', 'true');
  expect(catalogReadsOf(till, pos, CATALOG_REVISION)).toBe(reads);

  // 4. Two seconds of page time, against a budget of three.
  expect(PAGE_MS).toBeLessThanOrEqual(BUDGET_MS);
  await pos.clock.runFor(PAGE_MS);
  await expect(satay).toHaveAttribute('aria-disabled', 'true');

  // 5. In place: no reflow, the tag the tile names, the grid and the reserved band where they were,
  //    and a press opens nothing.
  expect(await dataItems(pos)).toEqual(order);
  expect(await satay.boundingBox()).toEqual(slot);
  expect(await pos.locator('.menu-grid').boundingBox()).toEqual(grid);
  expect(await band.boundingBox()).toEqual(bandBox);
  const tagId = await satay.getAttribute('aria-describedby');
  expect(tagId).not.toBeNull();
  await expect(pos.locator(`[id="${tagId}"]`)).toHaveText('Out of stock');
  await expect(satay).toHaveAttribute('aria-label', /, out of stock$/);
  await expect(soup).not.toHaveAttribute('aria-disabled', 'true');
  const url = pos.url();
  // Forced: Playwright's own stability check waits on animation frames, which a paused clock does not deliver.
  await satay.click({ force: true });
  await expect(pos.getByRole('dialog')).toHaveCount(0);
  expect(pos.url()).toBe(url);

  // The reversal, the same way: still disabled until the poll, then enabled in the same slot.
  await expect.poll(() => outstandingCatalogReads(till, pos)).toBe(0);
  await makeAvailable(office.page, names[1]!);
  await expect(satay).toHaveAttribute('aria-disabled', 'true');
  await pos.clock.runFor(PAGE_MS);
  await expect(satay).not.toHaveAttribute('aria-disabled', 'true');
  expect(await dataItems(pos)).toEqual(order);
  expect(await satay.boundingBox()).toEqual(slot);
  expect(await pos.locator('.menu-grid').boundingBox()).toEqual(grid);
  await expect(pos.locator(`[id="${tagId}"]`)).toHaveCount(0);
});

test('P2. a focus on the window refreshes the menu with no page time spent', async ({ world, twoProfiles }) => {
  const manager = await world.people.manager();
  const cashier = await world.people.cashier();
  const { a: office, b: till } = twoProfiles;
  const category = unique('Mains');
  const names = [unique('Soup'), unique('Rice')];

  await openOfficeMenu(office.page, manager);
  await createCategoryAtOffice(office.page, category);
  for (const name of names) await createItemAtOffice(office.page, category, name, '25000');
  await openPosOrder(till.page, cashier);
  const pos = till.page;
  const rice = tileNamed(pos, names[1]!);
  await expect(rice).toBeVisible();
  await pausePoll(till, pos);

  // With the clock still paused, make a change and bring the window to the front.
  await mark86(office.page, names[1]!);
  await expect(rice).not.toHaveAttribute('aria-disabled', 'true');
  await pos.evaluate(() => window.dispatchEvent(new Event('focus')));
  await expect(rice).toHaveAttribute('aria-disabled', 'true');
});

test('P3. the first 2xx body read in the page: the menu names its own version, and an archived item is absent', async ({
  world,
  twoProfiles,
}) => {
  const manager = await world.people.manager();
  const cashier = await world.people.cashier();
  const { a: office, b: till } = twoProfiles;
  const category = unique('Mains');
  const kept = unique('Soup');
  const archived = unique('Satay');

  await openOfficeMenu(office.page, manager);
  await createCategoryAtOffice(office.page, category);
  await createItemAtOffice(office.page, category, kept, '25000');
  await createItemAtOffice(office.page, category, archived, '30000');
  await archiveAtOffice(office.page, archived);
  await openPosOrder(till.page, cashier);
  const pos = till.page;

  // A request by the page itself; the harness reads error bodies only, so the body is read here.
  const served = await pos.evaluate(() => fetch('/api/pos/catalog/menu').then((r) => r.json()));
  const stored = await readCatalog();
  expect(served.version).toBe(stored.version);
  const names: string[] = served.items.map((i: { name: string }) => i.name);
  expect(names).toContain(kept);
  expect(names).not.toContain(archived);
  await expect(tileNamed(pos, kept)).toBeVisible();
  await expect(tileNamed(pos, archived)).toHaveCount(0);
});

test('P4. R1: the longest name and the largest price together keep the price line inside the tile, and the accessible name is whole', async ({
  world,
  twoProfiles,
}) => {
  const manager = await world.people.manager();
  const cashier = await world.people.cashier();
  const { a: office, b: till } = twoProfiles;
  const category = unique('Mains');
  const long = `${'W'.repeat(56)}${randomBytes(4).toString('hex')}`;

  await openOfficeMenu(office.page, manager);
  await createCategoryAtOffice(office.page, category);
  await createItemAtOffice(office.page, category, long, '99999999');
  await openPosOrder(till.page, cashier);
  const pos = till.page;
  const tile = tileNamed(pos, long);
  await expect(tile).toBeVisible();
  await expect(tile).toHaveAttribute('aria-label', `${long}, 99.999.999`);

  const box = (await tile.boundingBox())!;
  expect(box.width).toBe(150);
  expect(box.height).toBe(96);
  const price = (await tile.locator('.menu-tile__price').boundingBox())!;
  expect(price.x).toBeGreaterThanOrEqual(box.x);
  expect(price.y).toBeGreaterThanOrEqual(box.y);
  expect(price.x + price.width).toBeLessThanOrEqual(box.x + box.width);
  expect(price.y + price.height).toBeLessThanOrEqual(box.y + box.height);
  // Its price is whole: the text is not clipped within its own box.
  const clipped = await tile.locator('.menu-tile__price').evaluate((el) => el.scrollWidth > el.clientWidth);
  expect(clipped).toBe(false);
  // The name is clamped by lines, not characters: two lines at most, whole lines, and never under the price.
  const nameBox = tile.locator('.menu-tile__name');
  const name = (await nameBox.boundingBox())!;
  expect(name.y + name.height).toBeLessThanOrEqual(price.y + 1);
  const lines = await nameBox.evaluate((el) => {
    const style = getComputedStyle(el);
    return { clamp: style.getPropertyValue('-webkit-line-clamp'), lineHeight: parseFloat(style.lineHeight), height: el.getBoundingClientRect().height };
  });
  expect(lines.clamp).toBe('2');
  expect(lines.height).toBeLessThanOrEqual(2 * lines.lineHeight + 1);
});

// Round 2, F3 (DESIGN-021 rule 5): the 72px band sits at the menu region's bottom edge whatever body is
// drawn. jsdom cannot measure it, so the geometry is read here, for the states that have no grid too.
async function expectBandAtBottom(pos: import('@playwright/test').Page): Promise<void> {
  const band = pos.locator('.menu-status');
  await expect(band).toHaveCount(1);
  const box = (await band.boundingBox())!;
  const region = (await pos.locator('.order-screen__menu').boundingBox())!;
  expect(box.height).toBe(72);
  expect(Math.abs(box.y + box.height - (region.y + region.height))).toBeLessThanOrEqual(1);
}

test('P5. the band is at the menu region’s bottom edge when the catalog is empty', async ({ world, twoProfiles }) => {
  const cashier = await world.people.cashier();
  const pos = twoProfiles.b.page;
  await openPosOrder(pos, cashier);
  await expect(pos.locator('#menu-empty-catalog')).toBeVisible();
  await expectBandAtBottom(pos);
});

test('P6. the band is at the bottom edge while the first read is loading', async ({ world, twoProfiles }) => {
  const cashier = await world.people.cashier();
  const pos = twoProfiles.b.page;
  const never = new Promise<void>(() => {});
  await pos.route('**/api/pos/catalog/menu', async () => never);
  await openPosOrder(pos, cashier);
  await expect(pos.locator('.menu-loading')).toBeVisible();
  await expectBandAtBottom(pos);
});

test('P7. the band is at the bottom edge in both first-read failures', async ({ world, twoProfiles }) => {
  const cashier = await world.people.cashier();
  const pos = twoProfiles.b.page;
  // A read that fails while the health read answers: the general failure.
  await pos.route('**/api/pos/catalog/menu', (route) => route.abort());
  await openPosOrder(pos, cashier);
  await expect(pos.locator('[data-action="served-retry"]')).toBeVisible();
  const general = await pos.locator('.menu-area .notice__title').innerText();
  await expectBandAtBottom(pos);

  // With the health read refused too, the next poll finds the system unavailable: the other variant.
  await pos.route('**/api/health', (route) => route.abort());
  await pos.clock.runFor(2_000);
  await expect.poll(() => pos.locator('.menu-area .notice__title').innerText()).not.toBe(general);
  await expectBandAtBottom(pos);
});

// PHASE1-S7b2 (consult C4 item 4, step 6; DESIGN-021 rules 8 and 10): AC-12 for the sheet. The menu holds an
// item with a variant and a modifier, which BO-04 can make but only slowly, so it is made through the
// server's own domain functions, as item-editor.spec.ts makes its options; the 86 is the back office's own
// row control. The geometry is read here because jsdom cannot measure it.
async function madeMenu(stem: string, options: Array<[string, bigint]> = [['Regular', 0n], ['Large', 5_000n]], extraModifiers = 0) {
  const category = await createCategory(unique(stem));
  if (category.kind !== 'OK') throw new Error('could not make the category');
  const name = unique('Rice');
  const item = await createItem({
    categoryId: category.record.categoryId,
    name,
    basePrice: 40_000n,
    variants: options.map(([n, priceDelta]) => ({ name: n, priceDelta })),
    modifiers: [
      { name: 'Cheese', priceDelta: 3_000n },
      ...Array.from({ length: extraModifiers }, (_, i) => ({ name: `Extra ${i + 1}`, priceDelta: 1_000n })),
    ],
  });
  if (item.kind !== 'OK') throw new Error('could not make the item');
  const other = unique('Tea');
  const second = await createItem({ categoryId: category.record.categoryId, name: other, basePrice: 20_000n, variants: [], modifiers: [] });
  if (second.kind !== 'OK') throw new Error('could not make the second item');
  return { name, other };
}

test('P8. an 86 made while M-2 is open keeps the sheet and its choices, turns Add off in place, and Cancel returns to the tile', async ({
  world,
  twoProfiles,
}) => {
  const manager = await world.people.manager();
  const cashier = await world.people.cashier();
  const { a: office, b: till } = twoProfiles;
  const { name } = await madeMenu('Mains');

  await openOfficeMenu(office.page, manager);
  await openPosOrder(till.page, cashier);
  const pos = till.page;
  const tile = tileNamed(pos, name);
  await expect(tile).toBeVisible();
  await pausePoll(till, pos);

  // Open another item's sheet by a press, and choose a variant and a modifier.
  await tile.click();
  const sheet = pos.getByRole('dialog');
  await expect(sheet).toBeVisible();
  const large = sheet.getByRole('button', { name: 'Large +5.000', exact: true });
  const cheese = sheet.getByRole('button', { name: 'Cheese +3.000', exact: true });
  const add = sheet.getByRole('button', { name: 'Add to order', exact: true });
  await expect(sheet.getByRole('button', { pressed: true })).toHaveCount(0);
  await expect(add).toHaveAttribute('aria-disabled', 'true');
  await large.click();
  await cheese.click();
  await expect(large).toHaveAttribute('aria-pressed', 'true');
  await expect(cheese).toHaveAttribute('aria-pressed', 'true');
  await expect(add).not.toHaveAttribute('aria-disabled', 'true');
  const before = { add: await add.boundingBox(), large: await large.boundingBox(), body: await sheet.locator('.sheet__body').boundingBox() };

  // The 86 is made in the back office; only the poll can bring it, so the sheet is unchanged until the page's clock moves.
  await mark86(office.page, name);
  await expect(add).not.toHaveAttribute('aria-disabled', 'true');
  await pos.clock.runFor(PAGE_MS);

  // The sheet is open, the choices are kept, and Add alone is off, in the very place it was.
  await expect(add).toHaveAttribute('aria-disabled', 'true');
  await expect(sheet).toBeVisible();
  await expect(large).toHaveAttribute('aria-pressed', 'true');
  await expect(cheese).toHaveAttribute('aria-pressed', 'true');
  await expect(add).not.toHaveAttribute('disabled', /.*/);
  expect(await add.boundingBox()).toEqual(before.add);
  expect(await large.boundingBox()).toEqual(before.large);
  // The notice is in the fixed band, so the body gave way to it and kept its top.
  const body = (await sheet.locator('.sheet__body').boundingBox())!;
  expect(body.y).toBe(before.body!.y);
  expect(body.height).toBeLessThan(before.body!.height);
  await expect(sheet.locator('#served-sheet-notice')).not.toBeEmpty();

  // Cancel returns to the grid with focus on the (86'd) tile.
  await sheet.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(sheet).toHaveCount(0);
  await expect(tile).toBeFocused();
});

test('P9. R1 in the order panel: a 64-character name wraps in full beside the quantity, the amount and the remove control', async ({
  world,
  twoProfiles,
}) => {
  const cashier = await world.people.cashier();
  const { b: till } = twoProfiles;
  const category = await createCategory(unique('Mains'));
  if (category.kind !== 'OK') throw new Error('could not make the category');
  const long = `${'W'.repeat(56)}${randomBytes(4).toString('hex')}`;
  const item = await createItem({ categoryId: category.record.categoryId, name: long, basePrice: 45_000n, variants: [], modifiers: [] });
  if (item.kind !== 'OK') throw new Error('could not make the item');
  await openPosOrder(till.page, cashier);
  const pos = till.page;

  await tileNamed(pos, long).click();
  await expect(pos.getByRole('dialog')).toBeVisible();
  await expect(pos.getByRole('heading', { name: long, exact: true })).toBeVisible();
  await pos.getByRole('button', { name: 'Add to order', exact: true }).click();
  const row = pos.locator('.order-line', { has: pos.locator('.order-line__name', { hasText: long }) });
  await expect(row).toBeVisible();
  const text = await row.locator('.order-line__name').evaluate((el) => ({ shown: el.textContent, clipped: el.scrollWidth > el.clientWidth, lines: el.getClientRects().length }));
  expect(text.shown).toBe(long);
  expect(text.clipped).toBe(false);
  const name = (await row.locator('.order-line__name').boundingBox())!;
  const quantity = (await row.locator('.order-line__quantity').boundingBox())!;
  const amount = (await row.locator('.order-line__amount').boundingBox())!;
  const slot = (await row.locator('.order-line__slot').boundingBox())!;
  // Side by side without overlap: quantity, then the name, then the amount, then the trailing slot.
  expect(quantity.x + quantity.width).toBeLessThanOrEqual(name.x + 1);
  expect(name.x + name.width).toBeLessThanOrEqual(amount.x + 1);
  expect(amount.x + amount.width).toBeLessThanOrEqual(slot.x + 1);
  expect(slot.width).toBe(56);
  // It wrapped: taller than one 15px line.
  expect(name.height).toBeGreaterThan(24);
});

// PHASE1-S7b2 round 2, R4 (DESIGN-021 rule 8): a notice arriving moves neither the scrolled body's position
// nor Add. The item's options overflow the body, so there is a scroll position to keep.
test('P10. a notice arriving keeps the scrolled body where it was, and Add where it was', async ({ world, twoProfiles }) => {
  const manager = await world.people.manager();
  const cashier = await world.people.cashier();
  const { a: office, b: till } = twoProfiles;
  const { name } = await madeMenu('Mains', undefined, 40);

  await openOfficeMenu(office.page, manager);
  await openPosOrder(till.page, cashier);
  const pos = till.page;
  await expect(tileNamed(pos, name)).toBeVisible();
  await pausePoll(till, pos);

  await tileNamed(pos, name).click();
  const sheet = pos.getByRole('dialog');
  await expect(sheet).toBeVisible();
  const body = sheet.locator('.sheet__body');
  const add = sheet.getByRole('button', { name: 'Add to order', exact: true });
  // The options overflow the body: there is something to scroll.
  expect(await body.evaluate((el) => el.scrollHeight > el.clientHeight + 200)).toBe(true);
  await body.evaluate((el) => {
    el.scrollTop = 200;
  });
  const top = await body.evaluate((el) => el.scrollTop);
  expect(top).toBeGreaterThan(0);
  const addBox = await add.boundingBox();
  const bodyBox = (await body.boundingBox())!;

  await mark86(office.page, name);
  await pos.clock.runFor(PAGE_MS);
  await expect(sheet.locator('#served-sheet-notice')).not.toBeEmpty();

  // The notice took room from the body, not from its position or its scroll.
  expect(await body.evaluate((el) => el.scrollTop)).toBe(top);
  expect(await add.boundingBox()).toEqual(addBox);
  const after = (await body.boundingBox())!;
  expect(after.y).toBe(bodyBox.y);
  expect(after.height).toBeLessThan(bodyBox.height);
});

// PHASE1-S7b3 (consult C4 item 9, AC-12's preset half): the POS picker follows the live list. A preset made at the
// back office through BO-07's controls reaches an open picker by the poll alone, and one deactivated there leaves
// it the same way; applying a served preset puts it on the totals. The POS clock is paused, so the only way a
// change can arrive is the two seconds the case spends with `runFor`.
test('P11. the open preset picker gains a preset made at the back office and loses one deactivated there, each in two seconds of page time, and a pressed preset reaches the totals', async ({
  world,
  twoProfiles,
}) => {
  const manager = await world.people.manager();
  const cashier = await world.people.cashier();
  const { a: office, b: till } = twoProfiles;
  // The second item has no variant to choose, so Add is on at once.
  const { other: item } = await madeMenu('Mains');
  const first = unique('Crew');
  const second = unique('Guest');

  await openOfficePresets(office.page, manager);
  await openPosOrder(till.page, cashier);
  const pos = till.page;
  await expect(tileNamed(pos, item)).toBeVisible();
  await tileNamed(pos, item).click();
  await pos.getByRole('button', { name: 'Add to order', exact: true }).click();
  await expect(pos.locator('.order-line', { has: pos.locator('.order-line__name', { hasText: item }) })).toBeVisible();

  // Discount opens the picker directly on an order with nothing applied, and the change sheet over one with a
  // discount, whose "Replace with another preset" leads to the same picker.
  await pos.getByRole('button', { name: 'Discount', exact: true }).click();
  const replace = pos.getByRole('button', { name: 'Replace with another preset', exact: true });
  if (await replace.count()) await replace.click();
  const picker = pos.getByRole('dialog', { name: 'Discount', exact: true });
  await expect(picker).toBeVisible();
  await expect(picker.locator('#preset-heading')).toHaveText('Presets — no approval needed');
  await pausePoll(till, pos);
  const entry = (name: string) => picker.getByRole('button', { name: `${name} — 10%`, exact: true });
  await expect(entry(first)).toHaveCount(0);

  // A preset made at the back office is not in the picker until the poll brings it.
  await createPresetAtOffice(office.page, first, '10');
  await expect(entry(first)).toHaveCount(0);
  await pos.clock.runFor(PAGE_MS);
  await expect(entry(first)).toBeVisible();

  // A second one, and the first deactivated: the second arrives and the first leaves, in the same two seconds.
  await expect.poll(() => outstandingCatalogReads(till, pos)).toBe(0);
  await createPresetAtOffice(office.page, second, '10');
  await deactivatePresetAtOffice(office.page, first);
  await expect(entry(first)).toBeVisible();
  await pos.clock.runFor(PAGE_MS);
  await expect(entry(second)).toBeVisible();
  await expect(entry(first)).toHaveCount(0);

  // Pressing the served preset applies it with no approval and the totals show it.
  await entry(second).click();
  await expect(pos.getByRole('dialog')).toHaveCount(0);
  await expect(pos.locator('.totals__row', { hasText: `${second} 10%` })).toBeVisible();
});
