/* LP360 central site configuration — เชียงกลาง
 * FAST V5.1: อำเภอ 1 + ตำบล/ศูนย์ 14 + ห้องสมุด 1 + User 14
 * Excel คอลัมน์ E: User EXEC_URL และ STUDENT_PROFILE_EXEC_URL
 * Excel คอลัมน์ F: MAIN_EXEC_URL (เว้นว่างเมื่อระบุว่าเว้นไว้)
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_6ad1ddf406274e8b942cd9ddc1112968~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 1-14: EXEC_URL จาก Excel คอลัมน์ E
  const USER_PAGES = Object.freeze({
    "1": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbxROmh77bcDVF2j6xlQxptrgBoexWE6MAntReQ6-FfaiSCGaTH10Cq795OfRR5lpujNTA/exec",
      SEO_TITLE: "ศกร.ระดับตำบลเปือ",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเปือ",
    }),
    "2": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbzOh-4ARzoEJq59XkZozcFrWV5qVbw-2xXsQ-YnwPaNQspDAahSY_KAUuLJ_QkdFJ83/exec",
      SEO_TITLE: "ศกร.ระดับตำบลเชียงกลาง",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเชียงกลาง",
    }),
    "3": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbxAoe0QL6gHQHqZcxXpiVaJHSh43PUEvOsvAWfvKYVZW8IX24UKg7WX7d-nw5lVRiS9Cw/exec",
      SEO_TITLE: "ศกร.ระดับตำบลพระธาตุ",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลพระธาตุ",
    }),
    "4": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbw5jah0GkRFlqHSYM9BRaTvoDnZ9vXZKsKHvlNKoZW7tI0VyetRGuYjKoC8LL-PcSk/exec",
      SEO_TITLE: "ศกร.ระดับตำบลพระพุทธบาท",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลพระพุทธบาท",
    }),
    "5": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbzJRnTTAFSVpU9DhYSCtRTLem0W5Tw4nO-c6fkHrtpmq2UX5pAlJzfEsOlG-n3zmthy/exec",
      SEO_TITLE: "ศกร.ระดับตำบลเชียงคาน",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเชียงคาน",
    }),
    "6": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbysWcp_qmvZ5Dl6OUdjPzRa8xyGbCmy2sfXKOl48UoAf1rgfdnh9SCFXPRdiERCeMGd/exec",
      SEO_TITLE: "ศกร.ระดับตำบลพญาแก้ว",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลพญาแก้ว",
    }),
    "7": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbz4oE37-HR-By_eoSBwm4zK2iqXO3Fln6dy8Oa_XsZSay8vXFAmfkJEtcolYLt2HgEO/exec",
      SEO_TITLE: "ศศช.บ้านหนองปลา",
      SEO_DESCRIPTION: "ศศช.บ้านหนองปลา",
    }),
    "8": Object.freeze({
      EXEC_URL: "",
      SEO_TITLE: "",
      SEO_DESCRIPTION: "",
    }),
    "9": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbznluEWy1Xjfrg_QP-knQPdX1ZAzVQZepB4JgHaVrDQPjjUwR4UNcWChQGeuV4D05S1ng/exec",
      SEO_TITLE: "ศศช.บ้านห้วยพ่าน",
      SEO_DESCRIPTION: "ศศช.บ้านห้วยพ่าน",
    }),
    "10": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbwi90jk_6a7qNPGGg9ah4AizSOKVoBPnODTAOcaFeZj0Nd-i2hOWX8_kn-yw43gj0wn/exec",
      SEO_TITLE: "ศศช.บ้านปางก้อ",
      SEO_DESCRIPTION: "ศศช.บ้านปางก้อ",
    }),
    "11": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbx7zlB5pqTj2KirEsEO1vWVUyYtrgZIiwN3I0-CUDFxmdS3BwJ_UFENohjvGQ5tTG9E/exec",
      SEO_TITLE: "ศศช.บ้านเกวต",
      SEO_DESCRIPTION: "ศศช.บ้านเกวต",
    }),
    "12": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbye8pI1lAqqdMUD-4C2ohNyfGv7fMYPYMacaLsrNmhIfgJ2pXI6_u9AKq767AbZ6r8k/exec",
      SEO_TITLE: "สกร.เชียงกลาง 1",
      SEO_DESCRIPTION: "สกร.เชียงกลาง 1",
    }),
    "13": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbxRny4dzX0EpggxrysdxDX7hfMMjvn62DCjq6keDJqKqx1Fz0vYjvgZDAn_E5XQ044EpQ/exec",
      SEO_TITLE: "ศกร.ระดับอำเภอเชียงกลาง3",
      SEO_DESCRIPTION: "ศกร.ระดับอำเภอเชียงกลาง3",
    }),
    "14": Object.freeze({
      EXEC_URL: "https://script.google.com/macros/s/AKfycbwvKeLK7vjKws9-EiT7nLE_jyGP9Lhy6JquckIf3RVc0xr7RWZ882LFzBxk5Xwc3Ndi/exec",
      SEO_TITLE: "สกร.ระดับอำเภอเชียงกลาง2",
      SEO_DESCRIPTION: "สกร.ระดับอำเภอเชียงกลาง2",
    }),
  });

  const SITES = Object.freeze({
    "district": Object.freeze({
      SITE_TYPE: "DISTRICT",
      SEO_TITLE: "เว็บไซต์ สกร.ระดับอำเภอเชียงกลาง",
      SEO_DESCRIPTION: "เว็บไซต์ สกร.ระดับอำเภอเชียงกลาง",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyZTdRWhQNe-9S2zWwnPl2F5JhHEm_B_oRQari-XJTt41x9IlEA5wPqB1VUD-aGgl8e/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzKgO3iApoVYZURj-9kUja-0sxDMnyh-spWJfX8TxbGxwdHG1FCqgeJgDBSXkGRzaIB/exec",
      CACHE_PREFIX: "LP360:DISTRICT:CHIANGKLANG-DISTRICT:",
    }),
    "puea": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลเปือ",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเปือ",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxROmh77bcDVF2j6xlQxptrgBoexWE6MAntReQ6-FfaiSCGaTH10Cq795OfRR5lpujNTA/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-PUEA:",
    }),
    "chiangklang": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลเชียงกลาง",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเชียงกลาง",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzOh-4ARzoEJq59XkZozcFrWV5qVbw-2xXsQ-YnwPaNQspDAahSY_KAUuLJ_QkdFJ83/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-CHIANGKLANG:",
    }),
    "phrathat": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลพระธาตุ",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลพระธาตุ",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxAoe0QL6gHQHqZcxXpiVaJHSh43PUEvOsvAWfvKYVZW8IX24UKg7WX7d-nw5lVRiS9Cw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-PHRATHAT:",
    }),
    "phraphutthabat": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลพระพุทธบาท",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลพระพุทธบาท",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbw5jah0GkRFlqHSYM9BRaTvoDnZ9vXZKsKHvlNKoZW7tI0VyetRGuYjKoC8LL-PcSk/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-PHRAPHUTTHABAT:",
    }),
    "chiangkhan": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลเชียงคาน",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลเชียงคาน",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzJRnTTAFSVpU9DhYSCtRTLem0W5Tw4nO-c6fkHrtpmq2UX5pAlJzfEsOlG-n3zmthy/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-CHIANGKHAN:",
    }),
    "phayakaeo": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับตำบลพญาแก้ว",
      SEO_DESCRIPTION: "ศกร.ระดับตำบลพญาแก้ว",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbysWcp_qmvZ5Dl6OUdjPzRa8xyGbCmy2sfXKOl48UoAf1rgfdnh9SCFXPRdiERCeMGd/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-PHAYAKAEO:",
    }),
    "bannongpla": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศศช.บ้านหนองปลา",
      SEO_DESCRIPTION: "ศศช.บ้านหนองปลา",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbz4oE37-HR-By_eoSBwm4zK2iqXO3Fln6dy8Oa_XsZSay8vXFAmfkJEtcolYLt2HgEO/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-BANNONGPLA:",
    }),
    // โฟลเดอร์ชั่วคราวของ user8 (Excel ยังไม่ได้ระบุชื่อเว็บไซต์และ URL)
    "user8": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "",
      SEO_DESCRIPTION: "",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-USER8:",
    }),
    "banhuaiphan": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศศช.บ้านห้วยพ่าน",
      SEO_DESCRIPTION: "ศศช.บ้านห้วยพ่าน",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbznluEWy1Xjfrg_QP-knQPdX1ZAzVQZepB4JgHaVrDQPjjUwR4UNcWChQGeuV4D05S1ng/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-BANHUAIPHAN:",
    }),
    "banpangko": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศศช.บ้านปางก้อ",
      SEO_DESCRIPTION: "ศศช.บ้านปางก้อ",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwi90jk_6a7qNPGGg9ah4AizSOKVoBPnODTAOcaFeZj0Nd-i2hOWX8_kn-yw43gj0wn/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-BANPANGKO:",
    }),
    "bankwet": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศศช.บ้านเกวต",
      SEO_DESCRIPTION: "ศศช.บ้านเกวต",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbx7zlB5pqTj2KirEsEO1vWVUyYtrgZIiwN3I0-CUDFxmdS3BwJ_UFENohjvGQ5tTG9E/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-BANKWET:",
    }),
    "chiangklang1": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "สกร.เชียงกลาง 1",
      SEO_DESCRIPTION: "สกร.เชียงกลาง 1",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbye8pI1lAqqdMUD-4C2ohNyfGv7fMYPYMacaLsrNmhIfgJ2pXI6_u9AKq767AbZ6r8k/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-CHIANGKLANG1:",
    }),
    "chiangklang3": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "ศกร.ระดับอำเภอเชียงกลาง3",
      SEO_DESCRIPTION: "ศกร.ระดับอำเภอเชียงกลาง3",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxRny4dzX0EpggxrysdxDX7hfMMjvn62DCjq6keDJqKqx1Fz0vYjvgZDAn_E5XQ044EpQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-CHIANGKLANG3:",
    }),
    "chiangklang2": Object.freeze({
      SITE_TYPE: "TAMBOL",
      SEO_TITLE: "สกร.ระดับอำเภอเชียงกลาง2",
      SEO_DESCRIPTION: "สกร.ระดับอำเภอเชียงกลาง2",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwvKeLK7vjKws9-EiT7nLE_jyGP9Lhy6JquckIf3RVc0xr7RWZ882LFzBxk5Xwc3Ndi/exec",
      CACHE_PREFIX: "LP360:TAMBOL:CHIANGKLANG-CHIANGKLANG2:",
    }),
    "library": Object.freeze({
      SITE_TYPE: "LIBRARY",
      SEO_TITLE: "ห้องสมุดประชาชนอำเภอเชียงกลาง",
      SEO_DESCRIPTION: "ห้องสมุดประชาชนอำเภอเชียงกลาง",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbz1u9UJ2r0qQW3Db8uCL7YQLZbOF-ohLdMuN2P1jjSnhoFYx1A3ETAWMytR43A88EZw/exec",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:LIBRARY:CHIANGKLANG-LIBRARY:",
    }),
  });

  // URL เพิ่มเติมของหน้า iframe เดิม (เฉพาะกรณีใช้งาน)
  // info.html ใช้ BACKOFFICE_EXEC_URL และ mode=dbadmin โดยอัตโนมัติ
  const AUX_EXEC_URLS = Object.freeze({
    LOGIN009_EXEC_URL: '',
    LOGIN512_EXEC_URL: '',
    BACKOFFICE_EXEC_URL: '',
    SUPERADMIN_EXEC_URL: '',
    PROFILE_EXEC_URL: '',
    PAGE_458753_EXEC_URL: '',
    LIBRARY_QUIZ_EXEC_URL: '',
    LIBRARY_CLASSROOM_EXEC_URL: '',
  });

  function detectSiteKey() {
    const script = document.currentScript;
    let basePath = '/';
    try {
      if (script && script.src) basePath = new URL('.', script.src).pathname;
    } catch (_) {}
    let path = location.pathname || '/';
    if (path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\/+/, '');
    const first = (path.split('/')[0] || '').toLowerCase();
    if (first && Object.prototype.hasOwnProperty.call(SITES, first)) return first;
    return 'district';
  }

  const SITE_KEY = detectSiteKey();
  const site = SITES[SITE_KEY] || SITES.district;
  // Isolate data/theme/login caches from previous deployments.
  function endpointFingerprint(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return (hash >>> 0).toString(36);
  }
  const runtimePrefix = site.CACHE_PREFIX + 'V51:' + endpointFingerprint(String(site.MAIN_EXEC_URL || '') + '|' + String(site.STUDENT_PROFILE_EXEC_URL || '')) + ':';
  const cfg = Object.freeze({
    SITE_KEY,
    SITE_TYPE: site.SITE_TYPE,
    SEO_TITLE: site.SEO_TITLE || '',
    SEO_DESCRIPTION: site.SEO_DESCRIPTION || '',
    EXEC_URL: site.MAIN_EXEC_URL,
    API_URL: site.MAIN_EXEC_URL,
    MAIN_EXEC_URL: site.MAIN_EXEC_URL,
    STUDENT_PROFILE_EXEC_URL: site.STUDENT_PROFILE_EXEC_URL || '',
    CACHE_PREFIX: runtimePrefix,
    BASE_CACHE_PREFIX: site.CACHE_PREFIX,
    GLOBAL_ICON_URL: GLOBAL_ICON_URL
  });

  function applyGlobalIcon_() {
    if (!GLOBAL_ICON_URL || !document || !document.head) return;
    const defs = [
      ['icon', 'image/png'],
      ['shortcut icon', 'image/png'],
      ['apple-touch-icon', ''],
      ['apple-touch-icon-precomposed', '']
    ];
    defs.forEach(([rel, type]) => {
      let el = document.head.querySelector('link[data-lp360-global-icon="' + rel + '"]');
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        el.setAttribute('data-lp360-global-icon', rel);
        document.head.appendChild(el);
      }
      if (type) el.type = type;
      el.href = GLOBAL_ICON_URL;
    });
  }

  window.LP360_AUX_EXEC_URLS = AUX_EXEC_URLS;
  window.LP360_SITES_CONFIG = SITES;
  window.LP360_USER_PAGES_CONFIG = USER_PAGES;
  window.LP360_GLOBAL_ICON_URL = GLOBAL_ICON_URL;
  window.LP360_CURRENT_SITE_KEY = SITE_KEY;
  window.APP_CONFIG = cfg;
  if (cfg.STUDENT_PROFILE_EXEC_URL) {
    window.STUDENT_PROFILE_WEB_APP_URL = cfg.STUDENT_PROFILE_EXEC_URL;
  }
  applyGlobalIcon_();
})();
