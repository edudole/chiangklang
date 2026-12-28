/* LP360 per-site storage isolation.
 * Prevents localStorage/sessionStorage cache, image URLs, admin sessions and UI preferences
 * from one website being read by another website on the same GitHub Pages origin.
 */
(() => {
  'use strict';
  const cfg = window.APP_CONFIG || {};
  const prefix = String(cfg.CACHE_PREFIX || 'LP360:UNKNOWN:');
  const basePrefix = String(cfg.BASE_CACHE_PREFIX || prefix);
  const siteType = String(cfg.SITE_TYPE || 'UNKNOWN');
  const siteKey = String(cfg.SITE_KEY || 'unknown');

  function canonicalKey(input) {
    const key = String(input == null ? '' : input);
    if (!key.startsWith('LP360:')) return key;
    if (key.startsWith(prefix)) return key;
    if (basePrefix !== prefix && key.startsWith(basePrefix)) return prefix + key.slice(basePrefix.length);

    let m;
    // Old site-scoped keys: convert to this site's namespace.
    if ((m = key.match(/^LP360:DISTRICT:(.*)$/))) return prefix + m[1];
    if ((m = key.match(/^LP360:LIBRARY:(.*)$/))) return prefix + m[1];
    if ((m = key.match(/^LP360:TAMBOL:[^:]+:(.*)$/))) return prefix + m[1];
    if ((m = key.match(/^LP360:TAMBOL:(.*)$/))) return prefix + m[1];

    // Previously-global UI keys such as LP360:TEMPLATE / COLOR / HERO_CONTENT.
    return prefix + 'UI:' + key.slice('LP360:'.length);
  }

  function patchStoragePrototype() {
    if (!window.Storage || !Storage.prototype || Storage.prototype.__lp360SiteIsolated) return;
    const proto = Storage.prototype;
    const get = proto.getItem;
    const set = proto.setItem;
    const remove = proto.removeItem;
    Object.defineProperties(proto, {
      getItem: {
        value: function (k) { return get.call(this, canonicalKey(k)); },
        configurable: true,
        writable: true
      },
      setItem: {
        value: function (k, v) { return set.call(this, canonicalKey(k), v); },
        configurable: true,
        writable: true
      },
      removeItem: {
        value: function (k) { return remove.call(this, canonicalKey(k)); },
        configurable: true,
        writable: true
      },
      __lp360SiteIsolated: { value: true, configurable: true }
    });
  }

  try { patchStoragePrototype(); } catch (_) {}
  window.LP360_STORAGE_KEY = canonicalKey;
  window.LP360_SITE_IDENTITY = Object.freeze({ siteKey, siteType, cachePrefix: prefix });
  if (!cfg.API_URL) {
    const originalFetch = window.fetch;
    if (typeof originalFetch === 'function') window.fetch = function(input, options) {
      const raw = typeof input === 'string' ? input : (input?.url || String(input || ''));
      try {
        const url = new URL(raw, location.href);
        if (url.origin === location.origin && (!raw || /^\s*\?/.test(raw) || url.searchParams.has('mode') || url.searchParams.has('action')))
          return Promise.reject(new Error('LP360: MAIN_EXEC_URL is empty'));
      } catch (_) {}
      return originalFetch.call(this, input, options);
    };
    document.addEventListener('DOMContentLoaded', function() {
      if (!document.getElementById('websiteHeroOverlay')) return;
      document.body.classList.remove('website-data-loading');
      const notice = document.createElement('div');
      notice.setAttribute('role','status');
      notice.style.cssText='padding:12px 16px;background:#fff4d5;color:#5c460e;text-align:center;font:14px system-ui,sans-serif;';
      notice.textContent = 'ยังไม่ได้กำหนด MAIN_EXEC_URL ของ ' + siteKey + ' ใน sites-config.js';
      document.body.prepend(notice);
    }, { once: true });
  }
})();
