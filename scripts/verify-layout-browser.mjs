import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from './browser-runtime.mjs';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4190/game-companion/';
const output = 'outputs/layout-alignment';
const browser = await chromium.launch({headless: true, channel: process.env.BROWSER_CHANNEL || 'msedge'});
const results = [];
const widths = [390, 720, 721, 768, 1100, 1101, 1440, 1500, 1920, 2560];
const readingSamples = {
  'a-little-to-the-left': ['?view=roadmap', '.completion-check'],
  'cat-quest-iii': ['?view=roadmap', '.entity-line .compact-location'],
  talos2: ['?view=roadmap', '.instructions > li'],
  'tin-hearts': ['#/roadmap/l01', '.instruction-text'],
};
const checklistRoutes = {
  'a-little-to-the-left': '?view=trophies',
  'astro-bot': '#view=collections',
  'ball-x-pit': '?view=trophies',
  'cat-quest-ii': '?view=collections',
  'cat-quest-iii': '?view=collections',
  cocoon: '?view=ancestors',
  'dragon-quest-iii-hd-2d-remake': '?view=collections',
  'dynasty-warriors-origins': '#/collections',
  'edf-wb': '',
  'edf-wb2': '',
  edfir: '?view=drones',
  grounded: '?view=collectibles',
  'like-a-dragon-infinite-wealth': '?view=collections',
  'musou-orochi-z': '#materials',
  mycopunk: '?view=collection',
  'no-more-heroes-3': '?view=collect',
  'tails-noir': '?view=trophies',
  talos2: '?view=trophies',
  'thank-goodness-youre-here': '?view=trophies',
  'tin-hearts': '#/checklist',
  'titanfall-2': '?view=collections',
};

async function verifyChecklist(page, slug) {
  const selector = 'main input[type=checkbox]:is([data-id], [data-collect], [data-collect-check], [data-trophy], [data-drone])';
  for (const width of [1440, 390]) {
    await page.setViewportSize({width, height: 1000});
    await page.goto(new URL(`games/${slug}/${checklistRoutes[slug]}`, base).href);
    const choice = page.locator(selector + ':visible:not(:disabled):not(:checked)').first();
    await choice.waitFor({timeout: 12000});
    if (width === 390) {
      const overview = page.locator('.gc-checklist-overview:visible');
      if (await overview.count()) {
        assert.equal(await overview.getAttribute('aria-expanded'), 'false', slug + ': compact checklist by default');
        await overview.click();
        assert.equal(await overview.getAttribute('aria-expanded'), 'true', slug + ': show progress');
        assert.equal(await page.locator('main [data-gc-overview-collapsed]').count(), 0);
        await overview.click();
        assert.equal(await overview.getAttribute('aria-expanded'), 'false', slug + ': hide progress');
      }
    }
    const identity = await choice.evaluate(input => {
      if (input.id) return '#' + CSS.escape(input.id);
      const data = [...input.attributes].filter(attribute => attribute.name.startsWith('data-'));
      return data.map(attribute => `[${attribute.name}="${CSS.escape(attribute.value)}"]`).join('');
    });
    const same = page.locator(`${selector}:is(${identity})`).first();
    const notice = page.locator('.gc-progress-notice');
    if (width > 720) {
      await same.focus();
      await page.keyboard.press('Space');
    } else {
      await same.click();
    }
    await notice.waitFor({timeout: 7000});
    assert.match(await notice.locator('[data-gc-progress-message]').textContent(), /已勾選|已儲存/, `${slug}: save feedback`);
    if (width > 720 && !await same.isVisible()) {
      await page.waitForFunction(() => document.activeElement?.closest('main'),
        undefined, {timeout: 5000});
    }
    const undo = notice.locator('[data-gc-undo]');
    await undo.click();
    await page.waitForFunction(pattern => {
      const input = document.querySelector(pattern);
      return input && !input.checked && input.checkVisibility();
    }, `${selector}:is(${identity})`, {timeout: 7000});
    assert.equal(await same.isChecked(), false, `${slug} at ${width}: undo restores progress`);

    const more = page.locator('.gc-filter-tools > button[aria-expanded]:visible').first();
    if (width <= 720 && await more.count()) {
      await more.click();
      assert.equal(await more.getAttribute('aria-expanded'), 'true', `${slug}: open mobile filters`);
      await more.click();
      assert.equal(await more.getAttribute('aria-expanded'), 'false', `${slug}: close mobile filters`);
    }
    const search = page.locator('main input[type=search]:visible').first();
    if (await search.count()) {
      const composingInput = await search.elementHandle();
      const startingValue = await search.inputValue();
      const visibleRows = await page.locator(selector + ':visible').count();
      async function startComposition() {
        await search.focus();
        await search.evaluate(input => {
          input.dispatchEvent(new CompositionEvent('compositionstart', {bubbles: true}));
          input.value = 'ㄇㄜ';
          input.dispatchEvent(new InputEvent('input', {
            bubbles: true, data: 'ㄇㄜ', inputType: 'insertCompositionText', isComposing: true,
          }));
        });
        assert.equal(await composingInput.evaluate(input => input.isConnected && input === document.activeElement), true,
          `${slug} at ${width}: IME field and focus preserved`);
        assert.equal(await page.locator(selector + ':visible').count(), visibleRows,
          `${slug} at ${width}: composing does not filter results`);
      }
      await startComposition();
      await search.evaluate((input, value) => {
        input.value = value;
        input.dispatchEvent(new CompositionEvent('compositionend', {bubbles: true, data: ''}));
        input.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: 'insertText'}));
      }, startingValue);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(resolve)));
      assert.equal(await composingInput.evaluate(input => input.isConnected && input === document.activeElement), true,
        `${slug} at ${width}: cancelled composition does not replace the field`);
      await startComposition();
      await search.evaluate(input => {
        input.value = 'gc-no-match-82715';
        input.dispatchEvent(new CompositionEvent('compositionend', {bubbles: true, data: input.value}));
      });
      const reset = page.locator('main :is(.empty, .empty-state) button')
        .filter({hasText: /清除搜尋|清除篩選|清除條件|重設條件|重設篩選/}).first();
      await reset.waitFor({timeout: 7000});
      await reset.click();
      assert.equal(await search.inputValue(), '', `${slug} at ${width}: clear from empty results`);
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false,
      `${slug} at ${width}: checklist width`);
  }
}

await fs.mkdir(output, {recursive: true});
try {
  for (const slug of await fs.readdir(new URL('../games/', import.meta.url))) {
    const config = JSON.parse(await fs.readFile(new URL(`../games/${slug}/module.json`, import.meta.url), 'utf8'));
    const context = await browser.newContext({viewport: {width: 1440, height: 1000}, serviceWorkers: 'block', acceptDownloads: true});
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      return url.origin === new URL(base).origin || url.protocol === 'data:' ? route.continue() : route.abort();
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(new URL(`games/${slug}/`, base).href);
    const backupTrigger = page.locator('#open-backup, #backupOpen, #backup');
    await page.waitForFunction(() => {
      const button = document.querySelector('#open-backup, #backupOpen, #backup');
      return button && !button.disabled && document.querySelector('[data-gc-content]');
    });
    const measurements = [];
    for (const width of widths) {
      await page.setViewportSize({width, height: 1000});
      if (width <= 720) {
        assert.ok(await backupTrigger.evaluate(button => button.getBoundingClientRect().height >= 44),
          `${slug} at ${width}: 44px backup button`);
      }
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const measured = await page.evaluate(() => {
        const box = element => {
          const rect = element.getBoundingClientRect(), style = getComputedStyle(element);
          return {x: rect.x, width: rect.width, left: parseFloat(style.paddingLeft), right: parseFloat(style.paddingRight)};
        };
        const main = document.querySelector('[data-gc-content]');
        const toolbar = document.querySelector('[data-gc-toolbar]');
        const identity = document.querySelector('[data-gc-identity]');
        const icon = identity.querySelector('.gc-game-icon');
        const originalIcon = document.querySelector('aside .brand svg, aside .brand .brand-icon, aside .brand .brand-mark, aside .brand .orb-mark, aside .game-title .mark');
        const textSizes = Object.fromEntries(['reading', 'ui', 'page'].map(role => [
          role, getComputedStyle(main).getPropertyValue(`--gc-type-${role}`).trim()
        ]));
        return {width: innerWidth, sidebar: box(document.querySelector('[data-gc-sidebar]')), content: box(main), toolbar: box(toolbar), overflow: document.documentElement.scrollWidth > innerWidth + 1, textSizes,
          identity: {visible: identity.checkVisibility(), x: identity.getBoundingClientRect().x + parseFloat(getComputedStyle(identity).paddingLeft), icon: box(icon).width, iconHeight: icon.getBoundingClientRect().height,
            originalIcon: !!originalIcon, preservedIcon: originalIcon ? originalIcon.isEqualNode(icon.firstElementChild) : icon.hidden,
            title: getComputedStyle(identity.querySelector('.gc-game-name')).fontSize, subtitle: getComputedStyle(identity.querySelector('.gc-game-subtitle')).fontSize,
            portal: identity.querySelector('.gc-portal').href, home: identity.querySelector('.gc-game-home').href}};
      });
      const side = width <= 720 ? 0 : width <= 1100 ? 195 : 244;
      const gutter = width <= 720 ? 16 : width <= 1100 ? 26 : width < 1500 ? 46 : 64;
      const expectedWidth = Math.min(1620, width - side);
      const near = (actual, expected, name) => assert.ok(Math.abs(actual - expected) <= 1, `${slug} at ${width}: ${name} ${actual} expected ${expected}`);
      near(measured.content.x, side, 'content x');
      near(measured.content.width, expectedWidth, 'content width');
      near(measured.content.left, gutter, 'left gutter');
      near(measured.content.right, gutter, 'right gutter');
      assert.equal(measured.identity.visible, true, `${slug} identity hidden at ${width}`);
      near(measured.identity.x, side ? 18 : 16, 'identity x');
      near(measured.identity.icon, measured.identity.originalIcon ? 32 : 0, 'identity icon width');
      near(measured.identity.iconHeight, measured.identity.originalIcon ? 32 : 0, 'identity icon height');
      assert.equal(measured.identity.preservedIcon, true, `${slug} original brand artwork changed`);
      assert.equal(measured.identity.title, '16px');
      assert.equal(measured.identity.subtitle, '12px');
      assert.deepEqual(measured.textSizes, {reading: '16px', ui: '14px', page: side ? '24px' : '22px'}, `${slug} at ${width}: typography scale`);
      assert.equal(measured.identity.portal, new URL(base).href);
      assert.equal(measured.identity.home, new URL(`games/${slug}/`, base).href);
      if (side) { near(measured.sidebar.x, 0, 'sidebar x'); near(measured.sidebar.width, side, 'sidebar width'); }
      near(measured.toolbar.x + measured.toolbar.left, side + gutter, 'toolbar left edge');
      near(measured.toolbar.x + measured.toolbar.width - measured.toolbar.right, side + expectedWidth - gutter, 'toolbar right edge');
      assert.equal(measured.overflow, false, `${slug} page overflow at ${width}`);
      measurements.push(measured);
      if ([768, 1920, 2560].includes(width)) await page.screenshot({path: `${output}/${slug}-${width}.png`});
    }
    await page.setViewportSize({width: 1440, height: 1000});
    await page.screenshot({path: `${output}/${slug}-desktop.png`});
    for (let cycle = 0; cycle < 3; cycle++) {
      await backupTrigger.click();
      const dialog = page.locator('dialog[open][data-gc-panel]');
      await dialog.locator('.gc-backup-actions').waitFor();
      assert.equal(await dialog.locator('.gc-dialog-heading h2').textContent(), '備份與還原');
      assert.equal(await dialog.locator('.gc-dialog-heading h2').evaluate(element => getComputedStyle(element).fontSize), '18px');
      assert.equal(Math.round((await dialog.boundingBox()).width), 850);
      assert.equal(await dialog.locator('.gc-backup-actions button').filter({hasText: /^匯入 JSON$/}).count(), 1);
      const ids = await page.locator('[id]').evaluateAll(elements => elements.map(element => element.id));
      assert.equal(new Set(ids).size, ids.length, `${slug} duplicate IDs after reopening backup`);
      if (cycle === 0) {
        const downloadEvent = page.waitForEvent('download');
        await dialog.locator('.gc-backup-actions button').filter({hasText: /^匯出/}).first().click();
        const download = await downloadEvent;
        assert.equal(await download.failure(), null);
        JSON.parse(await fs.readFile(await download.path(), 'utf8'));
        const fileChooserEvent = page.waitForEvent('filechooser');
        await dialog.locator('.gc-backup-actions button').filter({hasText: /^匯入 JSON$/}).click();
        await (await fileChooserEvent).setFiles([]);
        assert.equal(await dialog.isVisible(), true, `${slug} cancelling file selection keeps backup open`);
        await page.screenshot({path: `${output}/${slug}-backup.png`});
        await dialog.locator('.gc-dialog-heading button').click();
      } else await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog[open]'));
      assert.equal(await backupTrigger.evaluate(button => button === document.activeElement), true, `${slug} backup focus return`);
    }
    if (config.cloudWritesEnabled) {
      assert.equal(await page.locator('[data-gc-toolbar] button').filter({hasText: /Drive.*同步/}).count(), 1, `${slug} duplicate sync entries`);
      const trigger = page.locator('[data-gc-sync-trigger]');
      await trigger.click();
      const dialog = page.locator('dialog[open][data-gc-panel]');
      await dialog.locator('.gc-sync-connection').waitFor();
      assert.equal(await dialog.locator('.gc-dialog-heading h2').textContent(), 'Google Drive 同步');
      assert.equal(Math.round((await dialog.boundingBox()).width), 850);
      assert.equal(await dialog.locator('#sync-start, #cloudUpload').isDisabled(), true);
      assert.equal(await page.locator('dialog[open]').count(), 1);
      await page.screenshot({path: `${output}/${slug}-sync.png`});
      await page.keyboard.press('Escape');
      await backupTrigger.click();
      const backup = page.locator('dialog[open][data-gc-panel]');
      await backup.getByRole('button', {name: 'Google Drive 同步', exact: true}).click();
      await page.locator('.gc-sync-connection:visible').waitFor();
      assert.equal(await page.locator('dialog[open]').count(), 1, `${slug} stacked backup and sync`);
      await page.keyboard.press('Escape');
    } else assert.equal(await page.locator('[data-gc-sync-trigger]').count(), 0);
    await page.setViewportSize({width: 390, height: 844});
    await page.screenshot({path: `${output}/${slug}-mobile.png`});
    await backupTrigger.click();
    const mobileDialog = page.locator('dialog[open][data-gc-panel]');
    const mobile = await mobileDialog.evaluate(element => ({width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height, overflow: element.scrollWidth > element.clientWidth + 1, padding: getComputedStyle(element).paddingLeft}));
    assert.equal(Math.round(mobile.width), 358);
    assert.ok(mobile.height <= 844 * .85 + 1);
    assert.equal(mobile.padding, '16px');
    assert.equal(mobile.overflow, false);
    await page.screenshot({path: `${output}/${slug}-backup-mobile.png`});
    await page.keyboard.press('Escape');
    if (config.cloudWritesEnabled) {
      await page.locator('[data-gc-sync-trigger]').click();
      const syncDialog = page.locator('dialog[open][data-gc-panel]');
      await syncDialog.locator('.gc-sync-connection').waitFor();
      assert.equal(Math.round((await syncDialog.boundingBox()).width), 358);
      assert.equal(await syncDialog.evaluate(element => element.scrollWidth > element.clientWidth + 1), false);
      await page.screenshot({path: `${output}/${slug}-sync-mobile.png`});
      await page.keyboard.press('Escape');
    }
    await page.locator('[data-gc-identity] .gc-game-home').click();
    await page.waitForURL(new URL(`games/${slug}/`, base).href);
    await page.locator('[data-gc-identity] .gc-portal').click();
    await page.waitForURL(new URL(base).href);
    const portalIntro = page.locator('.intro p');
    assert.equal(await portalIntro.evaluate(element => getComputedStyle(element).fontSize), '16px');
    const sample = readingSamples[slug];
    if (sample) {
      const [route, selector] = sample;
      await page.goto(new URL(`games/${slug}/${route}`, base).href);
      const prose = page.locator(selector).first();
      await prose.waitFor();
      for (const width of [390, 1440]) {
        await page.setViewportSize({width, height: 1000});
        const style = await prose.evaluate(element => ({
          size: getComputedStyle(element).fontSize,
          lineHeight: Number.parseFloat(getComputedStyle(element).lineHeight),
          overflow: document.documentElement.scrollWidth > innerWidth + 1,
        }));
        assert.equal(style.size, '16px', `${slug} reading size at ${width}`);
        assert.ok(Math.abs(style.lineHeight - 26.4) < 0.1, `${slug} reading line height at ${width}`);
        assert.equal(style.overflow, false, `${slug} reading overflow at ${width}`);
      }
    }
    try {
      await verifyChecklist(page, slug);
    } catch (error) {
      throw new Error(`${slug} checklist interaction failed at ${page.viewportSize().width}px`, {cause: error});
    }
    assert.deepEqual(errors, [], `${slug} page errors`);
    results.push({slug, measurements, backupCycles: 3, exportedJson: true, cloud: config.cloudWritesEnabled, mobile});
    console.log(`PASS layout and panels ${slug}`);
    await context.close();
  }
  // Offline modules must load the generated common assets from their own SW scope.
  for (const slug of ['edf-wb', 'edf-wb2', 'thank-goodness-youre-here', 'titanfall-2', 'no-more-heroes-3']) {
    const context = await browser.newContext({viewport: {width: 1440, height: 1000}});
    const page = await context.newPage();
    await page.goto(new URL(`games/${slug}/`, base).href);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
    await page.waitForFunction(async () => {
      const keys = await caches.keys();
      for (const key of keys) {
        const cache = await caches.open(key);
        if (await cache.match('./ui-layout.css') && await cache.match('./ui-layout.js')) return true;
      }
      return false;
    });
    await context.setOffline(true);
    await page.reload();
    await page.waitForFunction(() => document.documentElement.dataset.gcLayoutVersion === '20261227.6');
    assert.equal(await page.locator('[data-gc-content]').evaluate(element => getComputedStyle(element).getPropertyValue('--gc-type-reading').trim()), '16px');
    assert.equal(await page.locator('[data-gc-identity]').isVisible(), true);
    assert.equal(await page.locator('[data-gc-sidebar]').evaluate(element => element.getBoundingClientRect().width), 244);
    assert.equal(await page.locator('[data-gc-content]').evaluate(element => element.getBoundingClientRect().width), 1196);
    await context.close();
    console.log(`PASS offline common assets ${slug}`);
  }
  await fs.writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
} finally { await browser.close(); }
