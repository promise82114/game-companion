/* Presentation only. Existing module controls keep their handlers and storage contracts. */
(() => {
  'use strict';
  const script = document.currentScript;
  const slug = script.dataset.game;
  const gameName = script.dataset.title;
  const cloudEnabled = script.dataset.cloud === 'true';
  const find = selector => document.querySelector(selector);

  function prepareIdentity(sidebar) {
    // Keep legacy nodes for module-specific decorators; expose one common identity.
    const originalIcon = sidebar.querySelector('.brand svg, .brand .brand-icon, .brand .brand-mark, .brand .orb-mark, .game-title .mark');
    sidebar.querySelectorAll('.brand, .game-title, .portal').forEach(element => { element.hidden = true; });
    const header = document.createElement('div');
    header.dataset.gcIdentity = '';
    const portal = document.createElement('a');
    portal.className = 'gc-portal';
    portal.href = '../../';
    portal.textContent = '← 遊戲目錄';
    const home = document.createElement('a');
    home.className = 'gc-game-home';
    home.href = './';
    home.setAttribute('aria-label', gameName + '首頁');
    const icon = document.createElement('span');
    icon.className = 'gc-game-icon';
    icon.setAttribute('aria-hidden', 'true');
    if (originalIcon) icon.append(originalIcon.cloneNode(true));
    else icon.hidden = true; // Text-only brands keep their original identity.
    const labels = document.createElement('span');
    labels.className = 'gc-game-labels';
    const parts = gameName.split(/[｜／]/).map(part => part.trim());
    if (!/\p{Script=Han}/u.test(parts[0]) && parts.length > 1 && /\p{Script=Han}/u.test(parts[1])) parts.unshift(parts.splice(1, 1)[0]);
    const [primary, ...secondary] = parts;
    const title = document.createElement('strong');
    title.className = 'gc-game-name';
    title.textContent = primary.trim();
    const subtitle = document.createElement('small');
    subtitle.className = 'gc-game-subtitle';
    subtitle.textContent = secondary.join(' / ').trim() || 'Game Companion';
    labels.append(title, subtitle);
    home.append(icon, labels);
    header.append(portal, home);
    sidebar.prepend(header);
    if (slug === 'mycopunk') {
      // Its mobile navigation lives in a closed dialog; keep the identity visible.
      const media = matchMedia('(max-width:720px)');
      const place = () => media.matches ? document.body.insertBefore(header, find('.site-header')) : sidebar.prepend(header);
      media.addEventListener('change', place);
      place();
    }
  }

  function section(title, className) {
    const element = document.createElement('section');
    element.className = className;
    const heading = document.createElement('h3');
    heading.textContent = title;
    element.append(heading);
    return element;
  }

  function prepareHeader(dialog, title) {
    dialog.dataset.gcPanel = '';
    let header = dialog.querySelector('.gc-dialog-heading');
    if (header) return;
    const heading = dialog.querySelector('h2');
    if (!heading) return;
    const close = [...dialog.querySelectorAll('button')].find(button => /^(關閉.*|×|✕)$/.test(button.textContent.trim())) || document.createElement('button');
    const oldParent = close.parentElement;
    header = document.createElement('div');
    header.className = 'gc-dialog-heading';
    heading.textContent = title;
    heading.id ||= dialog.id + '-heading';
    dialog.setAttribute('aria-labelledby', heading.id);
    close.type = 'button';
    close.textContent = '關閉';
    close.setAttribute('aria-label', '關閉' + title);
    close.addEventListener('click', () => dialog.close());
    header.append(heading, close);
    dialog.prepend(header);
    if (oldParent?.tagName === 'FORM' && !oldParent.children.length) oldParent.remove();
  }

  function prepareBackup(dialog) {
    prepareHeader(dialog, '備份與還原');
    const body = dialog.querySelector('#backup-tools-content') || dialog;
    if (body.querySelector('.gc-backup-actions')) return;
    const scope = document.createElement('p');
    scope.className = 'gc-backup-scope';
    scope.textContent = gameName + ' · 進度儲存在此裝置的瀏覽器。下載 JSON 可另存一份備份。';
    if (body === dialog) dialog.querySelector('.gc-dialog-heading').after(scope);
    else body.prepend(scope);
    const actions = document.createElement('div');
    actions.className = 'gc-backup-actions';
    scope.after(actions);
    const localHeading = document.createElement('h3');
    localHeading.className = 'gc-backup-label';
    localHeading.textContent = '本機';
    actions.before(localHeading);
    for (const heading of dialog.querySelectorAll('h3:not(.gc-backup-label)')) {
      if (heading.textContent.trim() === '本機') heading.remove();
    }
    const progress = body.querySelector('#export-progress, #export-button, #export');
    const full = body.querySelector('#export-all, #export-recovery');
    if (progress) {
      progress.textContent = ['ball-x-pit', 'edfir', 'musou-orochi-z', 'thank-goodness-youre-here'].includes(slug) ? '匯出完整復原備份' : '匯出進度 JSON';
      actions.append(progress);
    }
    let importButton = body.querySelector('#import-open, #import-button');
    const file = body.querySelector('input[type=file]') || find('#import-file');
    if (!importButton && file) {
      importButton = document.createElement('button');
      importButton.type = 'button';
      importButton.disabled = file.disabled;
      importButton.addEventListener('click', () => file.click());
      const label = file.closest('label');
      if (label) label.hidden = true;
      else if (file.parentElement.tagName === 'P') file.parentElement.hidden = true;
      else file.hidden = true;
    }
    if (importButton) { importButton.textContent = '匯入 JSON'; actions.append(importButton); }
    if (full) { full.textContent = '匯出完整復原備份'; actions.append(full); }
    const advancedItems = [...dialog.querySelectorAll('#recovery-side, .snapshot, .backup-card')].map(element => element.matches('select') ? element.closest('label, p') : element).filter(Boolean);
    if (advancedItems.length) {
      const advanced = document.createElement('section');
      advanced.className = 'gc-advanced';
      const summary = document.createElement('h3');
      summary.textContent = '進階復原';
      advanced.append(summary, ...advancedItems);
      dialog.append(advanced);
    }
    if (cloudEnabled && !dialog.querySelector('#cloudOpen, #open-cloud-sync, .gc-backup-cloud')) {
      const cloud = section('雲端', 'gc-backup-cloud');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Google Drive 同步';
      button.addEventListener('click', () => { dialog.close(); find('#open-sync, #cloudOpen, #cloudQuick').click(); });
      cloud.append(button);
      dialog.append(cloud);
    }
    dialog.querySelectorAll('#cloudOpen, #open-cloud-sync').forEach(button => { button.textContent = 'Google Drive 同步'; });
    const cloudHeading = dialog.querySelector('.cloud-entry > h3');
    if (cloudHeading) cloudHeading.textContent = '雲端';
    const reset = dialog.querySelector('.reset-section');
    if (reset) dialog.append(reset);
    dialog.querySelector(':scope > .eyebrow')?.remove();
  }

  const trophyTableGames = new Set([
    'a-little-to-the-left', 'astro-bot', 'ball-x-pit', 'cat-quest-ii', 'cat-quest-iii', 'cocoon',
    'dragon-quest-iii-hd-2d-remake', 'edfir', 'grounded', 'like-a-dragon-infinite-wealth',
    'no-more-heroes-3', 'tails-noir', 'tails-of-iron-2', 'talos2', 'thank-goodness-youre-here',
    'tin-hearts', 'titanfall-2',
  ]);
  const trophyData = JSON.parse(find('#gc-trophy-data')?.textContent || '{}');
  const tierCodes = {
    P:'platinum', platinum:'platinum', 白金:'platinum',
    G:'gold', gold:'gold', 金:'gold',
    S:'silver', silver:'silver', 銀:'silver',
    B:'bronze', bronze:'bronze', 銅:'bronze',
  };
  const tierNames = {platinum:'白金', gold:'金', silver:'銀', bronze:'銅'};
  const trophyControl = 'input[type=checkbox]:is([data-trophy], [data-group=trophies], [data-group=trophyEarned], [data-check=trophies])';

  function trophyTierIcon(tier) {
    const namespace = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(namespace, 'svg');
    svg.dataset.trophyTier = tier;
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('fill','none');
    svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-width','1.7');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label',tierNames[tier]+'獎盃');
    const cup = document.createElementNS(namespace,'path');
    cup.setAttribute('d','M8 4h8v7a4 4 0 0 1-8 0zm0 2H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 2v5m-4 0h8');
    const badge = document.createElementNS(namespace,'path');
    badge.setAttribute('d',{
      platinum:'m12 6 2.4 3-2.4 3-2.4-3z',
      gold:'m12 6 .9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z',
      silver:'M14 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
      bronze:'m12 7 2.3 4h-4.6z',
    }[tier]);
    badge.setAttribute('fill','currentColor');
    badge.setAttribute('stroke','none');
    svg.append(cup,badge);
    return svg;
  }

  function prepareTrophyIdentity(row, input) {
    const existing = row.querySelector('svg[data-tier], svg[data-trophy-tier]');
    const annotated = row.querySelector('[data-tier], [data-trophy-grade], .trophy-grade, .grade, .badge');
    const id = input.dataset.id || input.dataset.trophy || input.dataset.key;
    const verified = trophyData[id];
    const [tier, original] = Array.isArray(verified) ? verified : [verified];
    const pieces = [...row.querySelectorAll('.pill, .pill .cf-zh, small, p:first-of-type, .meta')].slice(0,12)
      .flatMap(element=>element.textContent.split(/[·：:]/));
    const code = tier || existing?.dataset.tier || existing?.dataset.trophyTier ||
      [annotated?.dataset.tier, annotated?.dataset.trophyGrade, annotated?.textContent, ...pieces]
        .map(value=>tierCodes[value?.trim().replace(/(?:獎盃|盃|杯)$/,'')]).find(Boolean);
    if (Object.hasOwn(tierNames,code)) {
      const image = trophyTierIcon(code);
      if (existing) existing.replaceWith(image);
      else input.after(image);
    }
    if (original) {
      const name = input.labels[0]?.querySelector('span');
      if (name && !name.querySelector('.original-name')) {
        const translation = document.createElement('small');
        translation.className = 'original-name';
        translation.lang = 'en';
        translation.textContent = original;
        name.append(translation);
      }
    }
  }

  function installTrophyRows(main) {
    const focused = main.contains(document.activeElement) ? document.activeElement : null;
    const groups = new Map();
    for (const input of main.querySelectorAll(trophyControl)) {
      const row = input.closest('tr, article.row, article.list-row, article.trophy-row, article.trophy-detail, .record, .row');
      if (!row || row.hasAttribute('data-gc-trophy-row') || row.parentElement.closest('td, details, [data-gc-trophy-fields]')) continue;
      row.dataset.gcTrophyRow = '';
      prepareTrophyIdentity(row,input);
      if (row.matches('tr, [role=row]')) continue;
      if (!groups.has(row.parentElement)) groups.set(row.parentElement, []);
      groups.get(row.parentElement).push(row);

      const label = input.labels[0] || input.parentElement;
      let name = [...row.children].find(element=>element !== input && element.contains(label));
      if (input.parentElement === row && label !== row) {
        name = document.createElement('div');
        name.className = 'gc-trophy-direct-name';
        const icon = row.querySelector(':scope > [data-trophy-tier]');
        name.append(input);
        if (icon) name.append(icon);
        name.append(label);
        row.prepend(name);
      }
      if (!name) continue;
      row.setAttribute('role','row');
      name.dataset.gcTrophyName = '';
      name.setAttribute('role','cell');
      const fields = document.createElement('div');
      fields.dataset.gcTrophyFields = '';
      fields.setAttribute('role','cell');
      fields.append(...[...row.children].filter(element=>element!==name));
      row.append(fields);
      const action = document.createElement('div');
      action.dataset.gcTrophyAction = '';
      action.setAttribute('role','cell');
      row.append(action);
      const secondary = fields.querySelectorAll(
        '.source-links, .source-refs, .source-mark, .trophy-instructions, ' +
        'details, .body > p:nth-of-type(n+2)'
      );
      const topLevel = [...secondary].filter(node=>![...secondary].some(parent=>parent!==node&&parent.contains(node)));
      if (topLevel.length) {
        const detail = document.createElement('div');
        detail.dataset.gcTrophyDetail = '';
        detail.setAttribute('role','cell');
        detail.id = 'gc-trophy-detail-' + (input.id || input.dataset.id || input.dataset.trophy);
        detail.hidden = true;
        detail.append(...topLevel);
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.textContent = '詳情';
        toggle.setAttribute('aria-controls',detail.id);
        toggle.setAttribute('aria-expanded','false');
        toggle.addEventListener('click',()=>{
          detail.hidden = !detail.hidden;
          toggle.setAttribute('aria-expanded',String(!detail.hidden));
          toggle.textContent = detail.hidden ? '詳情' : '收合';
        });
        action.append(toggle);
        row.append(detail);
      }
    }
    for (const [parent, rows] of groups) {
      const selected = new Set(rows);
      for (const first of rows) {
        if (first.parentElement !== parent) continue;
        const table = document.createElement('div');
        table.dataset.gcTrophyTable = '';
        table.setAttribute('role','table');
        table.setAttribute('aria-label','獎盃列表');
        const header = document.createElement('div');
        header.dataset.gcTrophyHeader = '';
        header.setAttribute('role','row');
        for (const text of ['獎盃','取得條件與追蹤','詳情']) {
          const column = document.createElement('span');
          column.setAttribute('role','columnheader');
          column.textContent = text;
          header.append(column);
        }
        table.append(header);
        first.before(table);
        for (let node=first; node && selected.has(node);) {
          const next=node.nextElementSibling;
          table.append(node);
          node=next;
        }
      }
    }
    if (focused?.isConnected && document.activeElement === document.body) focused.focus({preventScroll:true});
  }

  function prepareTrophyList(main) {
    const active = trophyTableGames.has(slug) && /^獎盃列表/.test(main.querySelector('h1')?.textContent.trim() || '');
    main.toggleAttribute('data-gc-standard-trophy', active);
    if (active) installTrophyRows(main);
  }

  function prepareSync(dialog) {
    prepareHeader(dialog, 'Google Drive 同步');
    if (dialog.querySelector('.gc-sync-connection')) return;
    const connection = section('連接狀態與帳號', 'gc-sync-section gc-sync-connection');
    const verification = section('本次授權安全驗證', 'gc-sync-section');
    const operation = section('同步操作', 'gc-sync-section');
    for (const [target, selector] of [
      [connection, '#sync-connect, #sync-disconnect, #cloudConnect, #cloudDisconnect, #cloudAuthStatus'],
      [verification, '#sync-verify, #cloudVerify, #cloudSafety'],
      [operation, '#sync-start, #cloudUpload, #cloudRead']
    ]) {
      const actions = document.createElement('div');
      actions.className = 'gc-sync-actions';
      for (const control of dialog.querySelectorAll(selector)) actions.append(control);
      target.append(actions);
    }
    dialog.append(connection, verification, operation);
    const comparison = section('配對與差異', 'gc-sync-section');
    for (const element of dialog.querySelectorAll('.cloud-summary, #cloudChoices')) comparison.append(element);
    const review = dialog.querySelector('#sync-review, #cloud-review, #cloudConflicts');
    if (review) comparison.append(review);
    dialog.append(comparison);
    const result = section('操作結果', 'gc-sync-section');
    const status = dialog.querySelector('#sync-status, #cloudStatus, #cloud-status');
    if (status) {
      status.setAttribute('role', 'status');
      result.append(status);
    }
    dialog.append(result);
    const localBackup = dialog.querySelector('.cloud-backup');
    if (localBackup) dialog.append(localBackup);
    dialog.querySelectorAll('#sync-start').forEach(button => { button.textContent = '立即同步進度'; });
    dialog.querySelectorAll('#sync-confirm, #cloudConfirm').forEach(button => { button.textContent = '確認選擇並同步'; });
  }

  function prepareInteractions(main, sidebar) {
    const mobile = matchMedia('(max-width:720px)');
    const undoSelector = '#undo, #undo-last';
    const progressSelector = 'input[type=checkbox]:is([data-id], [data-collect], [data-collect-check], [data-complete], [data-step], [data-condition], [data-trophy], [data-drone], [data-branch], [data-weapon], [data-mission], [data-clear], [data-run-clear], [data-collection-complete], [data-artifact-complete], [data-collection-star], [data-puzzle-complete], [data-waypoint-complete])';
    const itemKey = input => input.dataset.id || input.dataset.collect || input.dataset.collectCheck ||
      input.dataset.complete || input.dataset.step || input.dataset.condition || input.dataset.trophy ||
      input.dataset.drone || input.dataset.branch || input.dataset.weapon || input.dataset.mission ||
      input.dataset.clear || input.dataset.runClear ||
      (input.dataset.collectionComplete && 'collectible-' + input.dataset.collectionComplete) ||
      (input.dataset.artifactComplete && 'artifact-' + input.dataset.artifactComplete) ||
      ((input.dataset.collectionStar || input.dataset.puzzleComplete) && 'puzzle-' + (input.dataset.collectionStar || input.dataset.puzzleComplete)) ||
      (input.dataset.waypointComplete && 'waypoint-' + input.dataset.waypointComplete);
    const visible = node => node && node.getClientRects().length > 0 && !node.closest('[hidden]');
    const progressControls = () => [...main.querySelectorAll(progressSelector)];
    const findItem = key => progressControls().find(input => itemKey(input) === key && !input.disabled && visible(input));
    const resultFocus = () => [...main.querySelectorAll('.empty, #no-results, .empty-state, [type=search]')].find(visible) ||
      [...main.querySelectorAll('h1, h2')].find(visible) || main;
    const focus = node => {
      if (!node.matches('button, a[href], input, select, [tabindex]')) node.tabIndex = -1;
      node.focus({preventScroll: true});
    };
    const button = label => Object.assign(document.createElement('button'), {type: 'button', textContent: label});

    const notice = document.createElement('div');
    notice.className = 'gc-progress-notice';
    notice.hidden = true;
    const message = document.createElement('span');
    message.dataset.gcProgressMessage = '';
    const announcement = document.createElement('div');
    announcement.className = 'gc-progress-announcement';
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-atomic', 'true');
    const undo = button('撤銷');
    undo.dataset.gcUndo = '';
    const dismiss = button('關閉');
    dismiss.setAttribute('aria-label', '關閉進度提示');
    notice.append(message, undo, dismiss);
    document.body.append(notice, announcement);
    let pending, removed, restoring, lastEdit;
    let hideTimer;
    const hide = () => { notice.hidden = true; clearTimeout(hideTimer); };
    dismiss.onclick = () => { hide(); focus(resultFocus()); };
    undo.onclick = () => {
      const control = find(undoSelector);
      if (!control || control.disabled || control.hidden) return;
      restoring = lastEdit;
      hide();
      control.click();
      schedule();
    };
    main.addEventListener('change', event => {
      const input = event.target;
      if (!input.matches?.(progressSelector)) {
        pending = null;
        hide();
        schedule();
        return;
      }
      const controls = progressControls().filter(visible);
      const index = controls.indexOf(input);
      const key = itemKey(input);
      if (!key) return;
      pending = {
        input, key, checked: input.checked, focused: input === document.activeElement,
        label: (input.closest('tr')?.querySelector('.item-name')?.textContent ||
          input.labels?.[0]?.textContent || input.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' '),
        near: [...controls.slice(index + 1), ...controls.slice(0, index).reverse()].map(itemKey).filter(id => id !== key),
      };
      hide();
    }, true);
    // Games dispatch committed record keys only after their own write succeeds.
    document.addEventListener('gc:progress-saved', event => {
      const keys = event.detail;
      if (!keys?.length) return;
      const checked = pending && keys.includes(pending.key) ? pending : null;
      pending = null;
      removed = checked?.focused ? checked : null;
      restoring = null;
      lastEdit = {key: checked?.key ?? keys[0], checked: checked ? !checked.checked : false};
      const label = checked?.label.replace(/^已取得[：:]\s*|\s*已取得$/g, '');
      message.textContent = keys.length > 1 ? `已儲存 ${keys.length} 項進度` :
        label ? `${checked.checked ? '已勾選' : '已取消'}「${label.slice(0, 72)}」` : '已儲存在此裝置';
      announcement.textContent = message.textContent;
      notice.hidden = false;
      undo.hidden = true;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => { if (!notice.contains(document.activeElement)) hide(); }, 10000);
      schedule();
    });
    document.addEventListener('click', event => {
      if (event.target.closest?.(undoSelector)) hide();
      if (event.target.closest?.('dialog, [data-gc-sidebar] nav')) { pending = removed = restoring = null; hide(); }
      if (main.contains(event.target) && event.target.closest?.('a, button, input, select')) hide();
    }, true);
    window.addEventListener('popstate', hide);
    window.addEventListener('hashchange', hide);

    const searchSelector = 'input[type=search], input[data-filter=search], input[data-filter=query]';
    const compositions = new WeakMap();
    // Hold the original field and results until the IME commits, as in Origins.
    main.addEventListener('compositionstart', ({target}) => {
      if (target.matches?.(searchSelector)) compositions.set(target, {composing: true, before: target.value});
    }, true);
    main.addEventListener('compositionend', ({target}) => {
      const state = compositions.get(target);
      if (!state?.composing) return;
      state.composing = false;
      // Some browsers emit their final input after compositionend and some do not.
      setTimeout(() => {
        if (compositions.get(target) !== state || state.applied || !target.isConnected) return;
        if (target.value === state.before) return;
        target.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: 'insertText'}));
      }, 0);
    }, true);
    main.addEventListener('input', event => {
      const {target} = event;
      if (!target.matches?.(searchSelector)) return;
      const state = compositions.get(target);
      if (event.isComposing || state?.composing || (state && !state.applied && target.value === state.before) ||
        (state?.applied && target.value === state.value)) {
        event.stopImmediatePropagation();
        return;
      }
      if (state?.applied) compositions.delete(target);
      else if (state) { state.applied = true; state.value = target.value; }
    }, true);

    const overviewButton = button('查看完成度');
    overviewButton.className = 'gc-checklist-overview';
    let overviewBlocks = [];
    let overviewOpen = false;
    let checklistView;
    const shownCategories = new WeakMap();
    const viewKey = () => {
      const hash = location.hash;
      if (hash.startsWith('#/')) return hash.split('/')[1];
      if (hash.startsWith('#view=')) return new URLSearchParams(hash.slice(1)).get('view');
      return new URLSearchParams(location.search).get('view') || hash.slice(1).split('/')[0];
    };
    const updateOverview = () => {
      overviewButton.setAttribute('aria-expanded', String(overviewOpen));
      overviewButton.textContent = overviewOpen ? '收起完成度' : '查看完成度';
      for (const block of overviewBlocks) block.toggleAttribute('data-gc-overview-collapsed', !overviewOpen);
    };
    overviewButton.onclick = () => { overviewOpen = !overviewOpen; updateOverview(); };
    function prepareChecklistOverview() {
      const view = viewKey();
      const isList = ['collections', 'collectibles', 'collection', 'collect', 'checklist', 'trophies', 'trackers', 'ancestors', 'buildings', 'weapons', 'drones', 'characters', 'materials', 'skills'].includes(view) ||
        (slug === 'musou-orochi-z' && !view) || (['edf-wb', 'edf-wb2'].includes(slug) && document.body.dataset.section !== 'missions');
      main.toggleAttribute('data-gc-checklist', Boolean(isList));
      if (isList && mobile.matches) {
        for (const strip of main.querySelectorAll('.collection-tabs, .pills, .report-tabs, .weapon-scope-tabs, .collection-groups')) {
          const current = strip.querySelector(':scope > :is([aria-current]:not([aria-current="false"]), [aria-pressed="true"])');
          if (!current || strip.scrollWidth <= strip.clientWidth || shownCategories.get(strip) === current) continue;
          shownCategories.set(strip, current);
          const {left, right} = strip.getBoundingClientRect();
          const item = current.getBoundingClientRect();
          if (item.left < left || item.right > right) strip.scrollLeft += item.left - left - 4;
        }
      }
      const optionalNote = main.querySelector('[data-gc-optional-note]');
      const compactNote = Boolean(optionalNote && isList && mobile.matches);
      if (optionalNote && optionalNote.hasAttribute('data-gc-compact-note') !== compactNote) {
        optionalNote.toggleAttribute('data-gc-compact-note', compactNote);
        optionalNote.open = !compactNote;
      }
      const blocks = isList && mobile.matches ? [...main.querySelectorAll(
        '.stats, .collection-stats, .summary-grid, #accessoryCategoryStats, #weaponLevelStats' +
        (slug === 'mycopunk' ? ', .collection-summary' : '')
      )].filter(block => !block.closest('dialog, .row, .step, .puzzle') && !block.hidden) : [];
      if (checklistView === view && blocks.length === overviewBlocks.length &&
        blocks.every((block, index) => block === overviewBlocks[index])) return;
      for (const block of overviewBlocks) block.removeAttribute('data-gc-overview-collapsed');
      if (checklistView !== view) overviewOpen = false;
      checklistView = view;
      overviewBlocks = blocks;
      if (!blocks.length) { overviewButton.remove(); return; }
      blocks[0].before(overviewButton);
      updateOverview();
    }
    const scopeSelector = 'select:is(#status, #filter, #trophy-filter, #status-filter, #filter-status, [data-filter=status])';
    const moreSelector = 'select:not(:is(#status, #filter, #trophy-filter, #status-filter, #filter-status, [data-filter=status], #chapter-select, #section-select))';
    const emptySelector = '.empty, .empty-state, #no-results, #recommendedEmpty, #favoriteEmpty, [data-gc-empty]';
    const missingValues = ['missing', 'pending', 'unfinished', 'unearned', 'unobtained', 'incomplete', 'open'];
    const doneChoice = select => [...select.options].find(option => /^(done|obtained|owned|earned|complete|completed|collected)$/.test(option.value));
    const neutralChoice = select => [...select.options].find(option =>
      option.value === '' || option.value === 'all' || (select.id === 'sort-filter' && option.value === 'source'));
    const apply = (control, value, type) => {
      const id = control.id;
      control.value = value;
      control.dispatchEvent(new Event(type, {bubbles: true}));
      const replacement = id ? document.getElementById(id) : main.querySelector(searchSelector);
      if (visible(replacement)) focus(replacement);
    };
    const expanded = new Map();

    function enhanceFilters() {
      const searches = [...main.querySelectorAll(searchSelector)].filter(visible);
      const search = searches[0];
      const filterBar = search?.closest('.toolbar, .filter-panel, #filters, .weapon-filters, .filter-row, .filters');
      const scope = filterBar?.querySelector(scopeSelector) || [...main.querySelectorAll(scopeSelector)].find(visible);
      const more = filterBar ? [...filterBar.querySelectorAll(moreSelector)].filter(select =>
        neutralChoice(select) && !select.closest('[hidden], details') && !select.disabled) : [];
      const active = more.filter(select => select.value !== neutralChoice(select).value);
      if (filterBar && more.length) {
        const key = search.id || search.dataset.filter;
        more.forEach(select => {
          const field = select.closest('label');
          if (field && !field.contains(search) && field.querySelectorAll('select').length === 1) field.dataset.gcExtraFilter = '';
          else select.dataset.gcExtraFilter = '';
        });
        let tools = filterBar.querySelector('.gc-filter-tools');
        if (!tools) {
          tools = document.createElement('div');
          tools.className = 'gc-filter-tools';
          const searchField = [...filterBar.children].find(child => child.contains(search));
          searchField.after(tools);
        }
        const isOpen = expanded.get(key) === true;
        filterBar.dataset.gcFiltersOpen = String(isOpen);
        const signature = JSON.stringify([isOpen, active.map(select => [select.id, select.value])]);
        if (tools.dataset.signature !== signature) {
          tools.dataset.signature = signature;
          const toggle = button(isOpen ? '收起篩選' : '更多篩選');
          toggle.setAttribute('aria-expanded', String(isOpen));
          toggle.onclick = () => {
            expanded.set(key, !isOpen);
            enhanceFilters();
            tools.querySelector('button')?.focus({preventScroll: true});
          };
          tools.replaceChildren(toggle, ...active.map(select => {
            const label = select.selectedOptions[0]?.textContent.trim();
            const clear = button(label + ' ×');
            clear.setAttribute('aria-label', '清除篩選：' + label);
            clear.onclick = () => apply(select, neutralChoice(select).value, 'change');
            return clear;
          }));
        }
      }
      for (const empty of main.querySelectorAll(emptySelector)) {
        if (!visible(empty)) continue;
        const previous = empty.querySelector('.gc-empty-actions');
        const edfFilter = main.querySelector('#filter [data-filter].active');
        const completedFilter = edfFilter?.dataset.filter === 'missing' && main.querySelector('#filter [data-filter=owned]');
        const signature = JSON.stringify([search?.value, scope?.value, active.map(select => select.value), !!completedFilter]);
        if (previous?.dataset.signature === signature) continue;
        previous?.remove();
        const text = empty.textContent;
        if (/尚未收錄|未列出|尚無自己的實測|資料尚未/.test(text) && !/符合|搜尋|篩選/.test(text)) continue;
        const actions = document.createElement('span');
        actions.className = 'gc-empty-actions';
        actions.dataset.signature = signature;
        const existingAction = empty.querySelector('button:not(.gc-empty-actions button), a[href]');
        if (search?.value.trim() && !existingAction) {
          const clear = button('清除搜尋');
          clear.onclick = () => apply(search, '', 'input');
          actions.append(clear);
        }
        if (!search?.value.trim() && scope && missingValues.includes(scope.value) && doneChoice(scope)) {
          const completed = button('查看已完成');
          completed.onclick = () => apply(scope, doneChoice(scope).value, 'change');
          actions.append(completed);
        } else if (!search?.value.trim() && completedFilter) {
          const completed = button('查看已取得');
          completed.onclick = () => { completedFilter.click(); focus(completedFilter); };
          actions.append(completed);
        }
        if (active.length && !search?.value.trim() && !existingAction) {
          const select = active[0];
          const clear = button('清除「' + select.selectedOptions[0].textContent.trim() + '」篩選');
          clear.onclick = () => apply(select, neutralChoice(select).value, 'change');
          actions.append(clear);
        }
        if (actions.childElementCount) empty.append(actions);
      }
    }

    let frame;
    function schedule() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        prepareTrophyList(main);
        prepareChecklistOverview();
        enhanceFilters();
        const control = find(undoSelector);
        undo.hidden = !control || control.disabled || control.hidden;
        if (removed && !findItem(removed.key)) {
          if (main.contains(document.activeElement) || document.activeElement === document.body) {
            const available = new Map(progressControls().filter(input => !input.disabled && visible(input)).map(input => [itemKey(input), input]));
            focus(removed.near.map(key => available.get(key)).find(Boolean) || resultFocus());
          }
          removed = null;
        }
        const restored = restoring && findItem(restoring.key);
        if (restored && restored.checked === restoring.checked) { focus(restored); restoring = null; }
      });
    }
    main.addEventListener('input', event => {
      if (event.target.type !== 'checkbox') hide();
      schedule();
    });
    new MutationObserver(schedule).observe(main, {subtree: true, childList: true, attributes: true, attributeFilter: ['hidden']});
    mobile.addEventListener('change', schedule);
    sidebar.addEventListener('click', event => {
      const link = event.target.closest?.('nav a[href], nav button[data-tab], nav button[data-view]');
      if (mobile.matches && link && !link.matches('[disabled]')) sidebar.querySelector('details[open] > summary')?.parentElement.removeAttribute('open');
    });
    schedule();
  }

  function install() {
    document.documentElement.dataset.gcLayoutVersion = '20261227.6';
    const sidebar = find('aside');
    const main = find('main');
    sidebar.dataset.gcSidebar = '';
    prepareIdentity(sidebar);
    main.dataset.gcContent = '';
    const workspace = main.closest('div.workspace');
    if (workspace) workspace.dataset.gcFrame = '';
    else main.dataset.gcFrame = '';
    document.querySelectorAll('.layout, .shell, .app-layout').forEach(element => { element.dataset.gcWrapper = ''; });
    const toolbar = find('.workspace-bar, .site-header, .masthead') || workspace?.querySelector('.header-inner') || workspace?.querySelector('header') || main.querySelector('.topbar');
    if (toolbar) {
      toolbar.dataset.gcToolbar = '';
      toolbar.querySelectorAll('a[href="../../"]').forEach(element => { element.hidden = true; });
      if (!workspace && !main.contains(toolbar)) toolbar.dataset.gcFrame = '';
    }
    const backup = find(slug === 'talos2' ? '#backup-tools-dialog' : '#backup-dialog, #backupDialog');
    const openBackup = find('#open-backup, #backupOpen, #backup');
    openBackup.textContent = '備份與還原';
    openBackup.dataset.gcBackupTrigger = '';
    openBackup.setAttribute('aria-haspopup', 'dialog');
    openBackup.setAttribute('aria-controls', backup.id);
    const sync = cloudEnabled ? find('#sync-dialog, #cloudDialog') : null;
    const panels = [backup, sync].filter(Boolean);
    for (const dialog of panels) {
      const prepare = () => dialog === backup ? prepareBackup(dialog) : prepareSync(dialog);
      prepareHeader(dialog, dialog === backup ? '備份與還原' : 'Google Drive 同步');
      new MutationObserver(() => { if (dialog.open) prepare(); }).observe(dialog, {attributes: true, attributeFilter: ['open']});
    }
    if (sync) {
      let trigger = find('#open-sync, #cloudQuick, #cloudOpen');
      if (!trigger) {
        trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.addEventListener('click', () => find('#cloudQuick, #cloudOpen').click());
        openBackup.before(trigger);
      }
      trigger.textContent = trigger.id === 'cloudQuick' && trigger.title ? 'Google Drive 同步 · ' + trigger.title : 'Google Drive 同步';
      trigger.setAttribute('aria-haspopup', 'dialog');
      trigger.setAttribute('aria-controls', sync.id);
      trigger.dataset.gcSyncTrigger = '';
      if (trigger.parentElement === openBackup.parentElement) openBackup.before(trigger);
    }
    openBackup.parentElement.classList.add('gc-data-tools');
    // Close the background panel before the existing module opens its child flow.
    backup.addEventListener('click', event => {
      if (event.target.closest('#cloudOpen, #open-cloud-sync')) backup.close();
    }, true);
    const menu = sidebar.querySelector('details');
    if (menu) {
      const media = matchMedia('(max-width:720px)');
      const updateMenu = () => { menu.open = !media.matches; };
      media.addEventListener('change', updateMenu);
      updateMenu();
    }
    prepareInteractions(main, sidebar);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once: true});
  else install();
})();
