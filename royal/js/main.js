/* =========================================================
   មង្គលការ រុំ ដាវីន & ស៊ិន សុជាតិ — main.js
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ================= 🌐 ភាសា / LANGUAGE ================= */
  const DICT  = window.I18N || { km: {}, en: {} };
  const LANGS = ['km', 'en'];
  const LS_KEY = 'wlang';

  /* អានតម្លៃពី ?name=... ឬ #name=...
     Facebook/Messenger មិនផ្ញើផ្នែកក្រោយសញ្ញា '#' ទៅ server ទេ ដូច្នេះ
     #g=1 និង #g=145 រាប់ជាតំណតែមួយចំពោះវា — រូបមើលជាមុនចេញភ្លាមៗគ្រប់លើក។
     ?g=... ចាស់នៅដំណើរការដដែល។ */
  function urlParam(name) {
    try {
      const s = new URLSearchParams(location.search).get(name);
      if (s) return s;
      return new URLSearchParams(location.hash.replace(/^#/, '')).get(name);
    } catch (e) { return null; }
  }

  function pickLang() {
    try {
      const q = urlParam('lang');
      if (q && LANGS.indexOf(q) > -1) return q;           // ?lang=en ឬ #lang=en
      const saved = localStorage.getItem(LS_KEY);
      if (saved && LANGS.indexOf(saved) > -1) return saved;
    } catch (e) {}
    return 'km';                                           // លំនាំដើម = ខ្មែរ
  }
  let LANG = pickLang();

  /** អត្ថបទតាមភាសា — បើគ្មានក្នុង en ប្រើខ្មែរជំនួស */
  function t(key) {
    const a = DICT[LANG] || {}, b = DICT.km || {};
    return (key in a) ? a[key] : (b[key] || '');
  }

  /* ------------------- លេខ / numerals ------------------- */
  const KH_DIGITS = ['០','១','២','៣','៤','៥','៦','៧','៨','៩'];
  const toKhDigits = n => String(n).replace(/\d/g, d => KH_DIGITS[+d]);
  const num = n => (LANG === 'km' ? toKhDigits(n) : String(n));
  const pad2 = n => (n < 10 ? '0' : '') + n;

  const KH_DAYS = ['អាទិត្យ','ចន្ទ','អង្គារ','ពុធ','ព្រហស្បតិ៍','សុក្រ','សៅរ៍'];
  const KH_MONTHS = ['មករា','កុម្ភៈ','មីនា','មេសា','ឧសភា','មិថុនា',
                     'កក្កដា','សីហា','កញ្ញា','តុលា','វិច្ឆិកា','ធ្នូ'];
  const EN_DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const EN_MONTHS = ['January','February','March','April','May','June',
                     'July','August','September','October','November','December'];

  /** '2026-02-14' -> Date (local, midday to dodge DST/offset edges) */
  function parseDate(iso, time) {
    if (!iso) return null;
    const [y, m, d] = iso.split('-').map(Number);
    const [hh, mm] = (time || '12:00').split(':').map(Number);
    return new Date(y, m - 1, d, hh || 0, mm || 0, 0, 0);
  }

  /** km: 'ថ្ងៃសៅរ៍ ទី១៤ ខែកុម្ភៈ ឆ្នាំ២០២៦'  ·  en: 'Saturday, 14 February 2026' */
  function formatDate(dt) {
    if (!dt) return '';
    if (LANG === 'en') {
      return EN_DAYS[dt.getDay()] + ', ' + dt.getDate() + ' ' +
             EN_MONTHS[dt.getMonth()] + ' ' + dt.getFullYear();
    }
    return 'ថ្ងៃ' + KH_DAYS[dt.getDay()] +
           ' ទី' + toKhDigits(dt.getDate()) +
           ' ខែ' + KH_MONTHS[dt.getMonth()] +
           ' ឆ្នាំ' + toKhDigits(dt.getFullYear());
  }

  const PLACEHOLDER = () => (LANG === 'en' ? 'Date to be announced' : 'ថ្ងៃ… ខែ… ឆ្នាំ… (សូមបញ្ជាក់)');

  /* ------------------- កាលបរិច្ឆេទ / dates ------------------- */
  const ceremony = parseDate(CONFIG.ceremonyDate, CONFIG.startTime);
  const rong     = parseDate(CONFIG.rongDate, '16:00');
  const ready    = !!(CONFIG.dateConfirmed && ceremony);

  function fillDates() {
    const lunar = (CONFIG.lunarText || '').trim();
    const cText = ready ? formatDate(ceremony) : PLACEHOLDER();
    const rText = ready ? formatDate(rong || ceremony) : PLACEHOLDER();
    const suffix = (LANG === 'km' && lunar) ? ' (' + lunar + ')' : '';

    ['coverDate', 'heroDate'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = cText + suffix;
    });
    const d1 = document.getElementById('dayDate1');
    const d2 = document.getElementById('dayDate2');
    if (d1) d1.textContent = rText;
    if (d2) d2.textContent = cText;
 
    fillSaveDate();
  }


  /* ---- SAVE THE DATE (ស្បែករាជវាំង) ---- */
  function fillSaveDate() {
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    if (!document.getElementById('sdDay')) return;
    if (!ready) {
      ['sdMonth', 'sdWeekday', 'sdDay', 'sdTime', 'sdYear'].forEach(id => set(id, '…'));
      return;
    }
    const h = +CONFIG.startTime.split(':')[0];
    const m = CONFIG.startTime.split(':')[1];
    if (LANG === 'en') {
      const h12 = h % 12 || 12;
      set('sdMonth', EN_MONTHS[ceremony.getMonth()]);
      set('sdWeekday', EN_DAYS[ceremony.getDay()]);
      set('sdDay', String(ceremony.getDate()));
      set('sdTime', h12 + ':' + m + ' ' + (h < 12 ? 'AM' : 'PM'));
      set('sdYear', String(ceremony.getFullYear()));
      return;
    }
    const part = h < 12 ? 'ព្រឹក' : (h < 17 ? 'រសៀល' : 'ល្ងាច');
    set('sdMonth', 'ខែ' + KH_MONTHS[ceremony.getMonth()]);
    set('sdWeekday', 'ថ្ងៃ' + KH_DAYS[ceremony.getDay()]);
    set('sdDay', toKhDigits(ceremony.getDate()));
    set('sdTime', 'ម៉ោង ' + toKhDigits(pad2(h)) + ':' + toKhDigits(m) + ' ' + part);
    set('sdYear', 'ឆ្នាំ' + toKhDigits(ceremony.getFullYear()));
  }

  /* ------------------- ដាក់អត្ថបទតាមភាសា / apply language ------------------- */
  function applyLang(lang, save) {
    LANG = (LANGS.indexOf(lang) > -1) ? lang : 'km';
    document.documentElement.lang = LANG;
    document.body.dataset.lang = LANG;

    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-alt]').forEach(el => { el.setAttribute('alt', t(el.dataset.i18nAlt)); });

    document.title = t('doc.title');
    const lb = $('#langBtn');
    if (lb) {
      lb.setAttribute('aria-label', t('aria.lang'));
      $$('[data-lang-opt]', lb).forEach(s => {
        s.classList.toggle('on', s.dataset.langOpt === LANG);
      });
    }

    fillDates();
    tick();

    if (save) { try { localStorage.setItem(LS_KEY, LANG); } catch (e) {} }
  }

  const langBtn = $('#langBtn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLang(LANG === 'km' ? 'en' : 'km', true);
    });
  }

  /* ------------------- ឈ្មោះភ្ញៀវ ?to=... / guest name ------------------- */
  try {
    const code = urlParam('g');                    // ?g=7 ឬ #g=7 — ខ្លី (ណែនាំ)
    const list = window.GUESTS || {};
    const name = (code && list[code]) || urlParam('to') || '';   // ?to=ឈ្មោះ — បម្រុង
    const g    = $('#guestName');
    if (name && g) {
      // '&' ជាប់ជាមួយពាក្យបន្ទាប់ ដើម្បីកុំឲ្យបាក់ជួរអាក្រក់
      g.textContent = name.trim().slice(0, 60).replace(/\s*&\s*/g, ' & ');
      document.body.classList.add('has-guest');
    }
  } catch (e) { /* ignore */ }

  /* ------------------- ចម្រៀង / music ------------------- */
  const bgm = $('#bgm');
  const musicBtn = $('#musicBtn');
  let musicOn = false;
  let musicOk = true;

  // ដាក់ឯកសារចម្រៀងតាម config.js (ប្ដូរឈ្មោះឯកសារនៅទីនោះមួយកន្លែង)
  if (bgm && CONFIG.music) {
    bgm.src = CONFIG.music;
    // បង្ហាញប៊ូតុងភ្លាម — កុំរង់ចាំចម្រៀងផ្ទុក (ឯកសារធំ + អ៊ីនធឺណិតយឺត)
    showMusicBtn();
    bgm.addEventListener('error', () => {
      musicOk = false;
      if (musicBtn) musicBtn.hidden = true;   // គ្មានចម្រៀង -> លាក់ប៊ូតុង
      console.warn('[wedding] រកមិនឃើញឯកសារចម្រៀង: ' + CONFIG.music);
    });
  }

  /** បង្ហាញប៊ូតុងចម្រៀង + រំកិលដើម្បីឲ្យភ្ញៀវដឹងថាចុចបាន */
  var hintTimer;
  function showMusicBtn() {
    if (!musicBtn || !musicOk || musicBtn.hidden === false) return;
    musicBtn.hidden = false;
    setBtn(false);
    if (!musicOn) {
      musicBtn.classList.add('hint');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(() => musicBtn.classList.remove('hint'), 9000);
    }
  }

  function fadeIn() {
    let v = 0;
    const fade = setInterval(() => {
      v = Math.min(0.55, v + 0.04);
      try { bgm.volume = v; } catch (e) {}
      if (v >= 0.55) clearInterval(fade);
    }, 120);
  }

  /* ភ្ញៀវបិទចម្រៀងដោយខ្លួនឯង -> កុំបើកវិញដោយស្វ័យប្រវត្តិ */
  let userPaused = false;
  let armed = false;
  let musicWanted = false;   // បានស្នើឲ្យលេងហើយ (កុំឲ្យការដោះសោបិទវិញ)

  /** សាកលេងចម្រៀង — បើ browser ទប់ស្កាត់ រង់ចាំការប៉ះលើកក្រោយ */
  function startMusic() {
    if (!bgm || !musicOk || !CONFIG.autoPlayMusic || userPaused) { setBtn(false); return; }
    musicWanted = true;
    try { bgm.volume = 0; } catch (e) {}
    const p = bgm.play();
    if (p && p.then) {
      p.then(() => { setBtn(true); fadeIn(); })
       .catch(() => {
         // ព្យាយាមម្ដងទៀតភ្លាម រួចទើបរង់ចាំការប៉ះលើកក្រោយ
         const again = bgm.play();
         if (again && again.then) {
           again.then(() => { setBtn(true); fadeIn(); })
                .catch(() => { setBtn(false); armFirstGesture(); });
         } else { setBtn(false); armFirstGesture(); }
       });
    } else {
      setBtn(true); fadeIn();
    }
  }

  /** បើ browser ទប់ស្កាត់ — ប៉ះ/រំកិល/ចុចកន្លែងណាក៏បាន ចម្រៀងនឹងចាប់ផ្ដើម */
  function armFirstGesture() {
    if (armed) return;
    armed = true;
    const go = (ev) => {
      // កុំជាន់ជាមួយការចុចប៊ូតុងចម្រៀងផ្ទាល់
      if (ev && ev.target && ev.target.closest && ev.target.closest('#musicBtn')) return;
      if (userPaused || musicOn || !musicOk) return;
      try { bgm.volume = 0; } catch (e) {}
      const pr = bgm.play();
      if (pr && pr.then) pr.then(() => { setBtn(true); fadeIn(); }).catch(() => {});
      else { setBtn(true); fadeIn(); }
    };
    ['pointerdown', 'touchstart', 'keydown', 'scroll'].forEach(e =>
      document.addEventListener(e, go, { once: true, passive: true }));
  }

  function setBtn(on) {
    musicOn = on;
    if (!musicBtn) return;
    musicBtn.classList.toggle('playing', on);
    musicBtn.classList.toggle('muted', !on);
    if (on) { musicBtn.classList.remove('hint'); clearTimeout(hintTimer); }
  }

  if (musicBtn) {
    musicBtn.addEventListener('click', () => {
      if (!bgm) return;
      musicBtn.classList.remove('hint');
      if (musicOn) {
        bgm.pause(); userPaused = true; setBtn(false); toast(t('msg.musicOff'));
      } else {
        userPaused = false;
        try { bgm.volume = 0.55; } catch (e) {}
        const pr = bgm.play();
        if (pr && pr.then) {
          pr.then(() => { setBtn(true); toast(t('msg.musicOn')); })
            .catch(() => toast(t('msg.noSong')));
        } else { setBtn(true); }
      }
    });
  }

  /* ចាក់វីដេអូ -> ផ្អាកចម្រៀង (កុំឲ្យឮពីរជាន់គ្នា) + វីដេអូមួយម្ដង */
  (function videoVsMusic() {
    const vids = document.querySelectorAll('video');
    if (!vids.length) return;
    vids.forEach(function (v) {
      v.addEventListener('play', function () {
        vids.forEach(function (o) { if (o !== v && !o.paused) o.pause(); });
        if (bgm && !bgm.paused) {
          bgm.pause();
          userPaused = true;   // កុំឲ្យការប៉ះលើកក្រោយបើកចម្រៀងវិញ
          setBtn(false);
        }
      });
    });
  })();

  /* ------------------- បើកធៀប / open the invitation ------------------- */
  const cover = $('#cover');
  const main = $('#main');

  function openInvitation() {
    if (!cover || cover.classList.contains('open')) return;

    /* ⚠️ ចម្រៀងត្រូវចាប់ផ្ដើម "មុនគេ" ក្នុងការចុច
       browser អនុញ្ញាតចម្រៀងតែពេលវាកើតភ្លាមៗពីដៃភ្ញៀវ */
    startMusic();

    cover.classList.add('open');
    document.body.classList.remove('locked');
    main.setAttribute('aria-hidden', 'false');
    main.classList.add('show');
    if (musicBtn && musicOk) musicBtn.hidden = false;
    setTimeout(() => { if (!musicOn && musicOk) showMusicBtn(); }, 900);
    makePetals();
    setTimeout(() => { window.scrollTo({ top: 0 }); revealNow(); }, 60);
    setTimeout(() => { cover.style.display = 'none'; }, 1200);
  }

  const openBtn = $('#openBtn');
  if (openBtn) {
    /* ដោះសោចម្រៀងតាំងពីម្រាមដៃប៉ះ (មុនពេល click) — ចាំបាច់លើ iPhone */
    const unlock = () => {
      if (!CONFIG.autoPlayMusic) return;          // ភ្ញៀវចុចដោយខ្លួនឯង -> មិនបាច់ដោះសោ
      if (!bgm || !musicOk || musicOn || musicWanted) return;
      try {
        bgm.volume = 0;
        const pr = bgm.play();
        if (pr && pr.then) {
          pr.then(() => {
            // បើភ្ញៀវបានចុចបើកធៀបរួចហើយ ទុកឲ្យវាលេងបន្ត
            if (musicWanted || musicOn) { setBtn(true); fadeIn(); return; }
            bgm.pause();
            try { bgm.currentTime = 0; } catch (e) {}
          }).catch(() => {});
        }
      } catch (e) {}
    };
    openBtn.addEventListener('pointerdown', unlock, { once: true });
    openBtn.addEventListener('touchstart', unlock, { once: true, passive: true });
    openBtn.addEventListener('click', openInvitation);
  }

  /* ------------------- រាប់ថយក្រោយ / countdown ------------------- */
  const cdEls = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') };
  const cdNote = $('#cdNote');

  function tick() {
    if (!ready) {
      if (cdNote) cdNote.textContent = t('cd.noDate');
      return;
    }
    const diff = ceremony.getTime() - Date.now();
    if (diff <= 0) {
      Object.values(cdEls).forEach(el => el && (el.textContent = num(0)));
      if (cdNote) cdNote.textContent = t('cd.arrived');
      return;
    }
    const s = Math.floor(diff / 1000);
    if (cdEls.d) cdEls.d.textContent = num(Math.floor(s / 86400));
    if (cdEls.h) cdEls.h.textContent = num(pad2(Math.floor(s / 3600) % 24));
    if (cdEls.m) cdEls.m.textContent = num(pad2(Math.floor(s / 60) % 60));
    if (cdEls.s) cdEls.s.textContent = num(pad2(s % 60));
    if (cdNote) cdNote.textContent = t('cd.note');
  }

  /* ដាក់ភាសាដំបូង (បំពេញអត្ថបទ + កាលបរិច្ឆេទ + រាប់ថយក្រោយ) */
  applyLang(LANG, false);
  setInterval(tick, 1000);

  /* ------------------- ប្រតិទិន / add to calendar ------------------- */
  const calBtn = $('#calBtn');
  if (calBtn) {
    calBtn.addEventListener('click', () => {
      if (!ready) { toast(t('msg.noDate')); return; }
      const start = parseDate(CONFIG.ceremonyDate, CONFIG.startTime);
      const end = parseDate(CONFIG.ceremonyDate, CONFIG.endTime);
      const fmt = dt => dt.getFullYear() + pad2(dt.getMonth() + 1) + pad2(dt.getDate()) +
                        'T' + pad2(dt.getHours()) + pad2(dt.getMinutes()) + '00';
      const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
        '&text=' + encodeURIComponent(t('cal.title')) +
        '&dates=' + fmt(start) + '/' + fmt(end) +
        '&details=' + encodeURIComponent(t('cal.contact') + CONFIG.phones.join(' / ') + '\n' + CONFIG.mapUrl) +
        '&location=' + encodeURIComponent(CONFIG.venue) +
        '&ctz=Asia/Phnom_Penh';
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ------------------- ចែករំលែក / share -------------------
     សារពេញលេញសម្រាប់ Telegram / Messenger (មិនមែនតែតំណ)
     ------------------------------------------------------- */
  /** ទម្រង់ថ្ងៃខែសម្រាប់សារ — km: 'ថ្ងៃអាទិត្យទី០៣ ខែមករា ឆ្នាំ២០២៧' */
  function formatDateMsg(dt) {
    if (!dt) return '';
    if (LANG === 'en') return formatDate(dt);
    return 'ថ្ងៃ' + KH_DAYS[dt.getDay()] +
           'ទី' + toKhDigits(pad2(dt.getDate())) +
           ' ខែ' + KH_MONTHS[dt.getMonth()] +
           ' ឆ្នាំ' + toKhDigits(dt.getFullYear());
  }

  function buildMessage(guestName, link) {
    const hello = guestName ? (t('msg.greet') + ' ' + guestName) : t('msg.greetAll');
    return t('msg.invite')
      .split('{hello}').join(hello)
      .split('{date}').join(ready ? formatDateMsg(ceremony) : '')
      .split('{link}').join(link);
  }
  window.buildInviteMessage = buildMessage;   // សម្រាប់ tools/make-messages.py ធ្វើតេស្ត

  const shareBtn = $('#shareBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      // តំណទូទៅ (ដកលេខកូដភ្ញៀវចេញ) ដើម្បីកុំឲ្យបន្តឈ្មោះខុសមនុស្ស
      const link = location.href.split('?')[0] + (LANG === 'en' ? '?lang=en' : '');
      const text = buildMessage('', link);
      try {
        if (navigator.share) { await navigator.share({ title: t('share.title'), text: text }); return; }
        await navigator.clipboard.writeText(text);
        toast(t('msg.copied'));
      } catch (e) { /* user cancelled */ }
    });
  }

  /* ------------------- ផែនទី / map ------------------- */
  const mapBtn = $('#mapBtn');
  if (mapBtn && CONFIG.mapUrl) mapBtn.href = CONFIG.mapUrl;

  /* ------------------- ផ្កាធ្លាក់ / petals ------------------- */
  function makePetals() {
    const box = $('#petals');
    if (!box || box.childElementCount) return;
    const n = CONFIG.petalCount || 12;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'petal' + (i % 3 === 0 ? ' gold' : '');
      const size = 8 + Math.random() * 9;
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.animationDuration = (9 + Math.random() * 9) + 's';
      p.style.animationDelay = (-Math.random() * 12) + 's';
      box.appendChild(p);
    }
  }

  /* ------------------- បង្ហាញពេលរំកិល / scroll reveal ------------------- */
  let io = null;
  function revealNow() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('in'));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    }
    items.forEach((el, i) => {
      if (el.classList.contains('in')) return;
      el.style.transitionDelay = ((i % 5) * 70) + 'ms';
      io.observe(el);
    });
  }

  /* ------------------- អាល់ប៊ុមទទេ / empty gallery ------------------- */
  window.addEventListener('load', () => {
    setTimeout(() => {
      const g = $('#gallery'), empty = $('#galleryEmpty');
      if (g && empty && g.childElementCount === 0) { empty.hidden = false; }
    }, 800);
  });

  /* ------------------- Toast ------------------- */
  let toastTimer;
  function toast(msg) {
    const t2 = $('#toast');
    if (!t2) return;
    t2.textContent = msg;
    t2.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t2.classList.remove('show'), 2600);
  }

  (function qrSaveAll() {
    document.querySelectorAll('.qr-save').forEach(qrSave);
  })();

  function qrSave(btn) {
    if (!btn) return;
    const url  = btn.getAttribute('href');
    const name = btn.getAttribute('download') || 'KHQR.jpg';

    /* ទូរស័ព្ទ៖ <a download> មិនចូល Gallery ទេ — iOS ដាក់ចូល Files, Android ដាក់ចូល Downloads។
       ផ្លូវតែមួយដែលចូល Gallery ពិតគឺ share sheet របស់ប្រព័ន្ធ (Save Image / រក្សាទុករូប)។
       navigator.share() ត្រូវហៅភ្លាមៗពេលចុច — បើរង់ចាំ fetch ក្នុង handler
       នោះ iOS Safari ចាត់ទុកថាលែងជាសកម្មភាពរបស់អ្នកប្រើ ហើយបដិសេធ។
       ដូច្នេះទាញរូបទុកជាមុនតាំងពីទំព័របើក។ */
    let qrFile = null;
    if (window.File && navigator.canShare) {
      const prefetch = function () {
        fetch(url).then(function (r) { return r.ok ? r.blob() : null; })
          .then(function (b) {
            if (!b) return;
            const f = new File([b], name, { type: b.type || 'image/jpeg' });
            if (navigator.canShare({ files: [f] })) qrFile = f;
          })
          .catch(function () { /* បណ្ដាញដាច់ — ធ្លាក់ទៅផ្លូវ download ធម្មតា */ });
      };
      if ('requestIdleCallback' in window) requestIdleCallback(prefetch);
      else setTimeout(prefetch, 1500);
    }

    const canDownload = 'download' in document.createElement('a');

    btn.addEventListener('click', function (ev) {
      if (qrFile) {
        ev.preventDefault();
        navigator.share({ files: [qrFile] }).catch(function (err) {
          if (err && err.name === 'AbortError') return;   // អ្នកប្រើបិទខ្លួនឯង
          window.open(url, '_blank', 'noopener');
          toast(t('msg.qrLong'));
        });
        return;
      }
      if (!canDownload) {
        ev.preventDefault();
        window.open(url, '_blank', 'noopener');
        toast(t('msg.qrLong'));
        return;
      }
      toast(t('msg.qrSave'));
    });
  }

  /* បើកដោយស្វ័យប្រវត្តិបើគ្មានគម្រប / safety: no cover -> show main */
  if (!cover && main) { main.classList.add('show'); revealNow(); makePetals(); }
})();
