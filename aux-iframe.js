(() => {
  'use strict';
  const frame = document.querySelector('iframe[data-lp360-aux-exec]');
  if (!frame) return;
  const key = frame.dataset.lp360AuxExec;
  const raw = window.LP360_AUX_EXEC_URLS?.[key] || '';
  const valid = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(raw);
  if (!valid) {
    frame.hidden = true;
    frame.style.display = 'none';
    const msg = document.createElement('p');
    msg.style.cssText = 'padding:20px;font:16px system-ui,sans-serif;text-align:center';
    msg.textContent = 'ยังไม่ได้กำหนด AUX_EXEC_URLS.'+key+' ใน sites-config.js';
    frame.parentNode.insertBefore(msg, frame);
    return;
  }
  const url = new URL(raw);
  if (frame.dataset.lp360Mode) url.searchParams.set('mode', frame.dataset.lp360Mode);
  if (frame.dataset.lp360Mod) url.searchParams.set('mod', frame.dataset.lp360Mod);
  if (frame.dataset.lp360Page) url.searchParams.set('page', frame.dataset.lp360Page);
  frame.src = url.href;
  frame.hidden = false;
  frame.style.removeProperty('display');
})();
