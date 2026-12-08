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
    scope.textContent = gameName + ' · 此瀏覽器的網站進度';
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
    if (status) result.append(status);
    dialog.append(result);
    const localBackup = dialog.querySelector('.cloud-backup');
    if (localBackup) dialog.append(localBackup);
    dialog.querySelectorAll('#sync-start').forEach(button => { button.textContent = '立即同步進度'; });
    dialog.querySelectorAll('#sync-confirm, #cloudConfirm').forEach(button => { button.textContent = '確認選擇並同步'; });
  }

  function install() {
    document.documentElement.dataset.gcLayoutVersion = '20261209.3';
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
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, {once: true});
  else install();
})();
