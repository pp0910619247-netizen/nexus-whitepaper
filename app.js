/* Nexus Architect white paper site — language toggle, scrollspy,
   reveal animations, copy-address buttons, mobile nav. No dependencies. */
(function () {
  'use strict';

  var docEl = document.documentElement;

  /* ---------- Language (TH default, remembered) ---------- */
  var LANG_KEY = 'nexus-whitepaper-lang';
  var btnTh = document.getElementById('lang-th');
  var btnEn = document.getElementById('lang-en');
  var currentLang = 'th';

  function setLang(lang, save) {
    currentLang = lang === 'en' ? 'en' : 'th';
    docEl.lang = currentLang;
    docEl.setAttribute('data-lang', currentLang);
    if (btnTh) btnTh.setAttribute('aria-pressed', String(currentLang === 'th'));
    if (btnEn) btnEn.setAttribute('aria-pressed', String(currentLang === 'en'));
    if (save) {
      try { localStorage.setItem(LANG_KEY, currentLang); } catch (e) { /* private mode */ }
    }
  }

  var stored = null;
  try { stored = localStorage.getItem(LANG_KEY); } catch (e) { stored = null; }
  setLang(stored === 'en' ? 'en' : 'th', false);
  if (btnTh) btnTh.addEventListener('click', function () { setLang('th', true); });
  if (btnEn) btnEn.addEventListener('click', function () { setLang('en', true); });
  window.__nexusSetLang = function (lang) { setLang(lang, false); };

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  /* ---------- Copy address buttons ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand('copy')) resolve();
        else reject(new Error('copy failed'));
      } catch (e) {
        reject(e);
      }
      document.body.removeChild(ta);
    });
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      if (!value) return;
      copyText(value).then(function () {
        showToast(currentLang === 'th' ? 'คัดลอกที่อยู่แล้ว' : 'Address copied');
      }).catch(function () {
        showToast(currentLang === 'th' ? 'คัดลอกไม่สำเร็จ' : 'Copy failed');
      });
    });
  });

  /* ---------- Header state, progress bar, back-to-top ---------- */
  var header = document.querySelector('.site-header');
  var progress = document.getElementById('progress');
  var toTop = document.getElementById('to-top');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (toTop) toTop.classList.toggle('show', y > 600);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
      progress.style.width = pct + '%';
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Mobile nav ---------- */
  var menuBtn = document.getElementById('menu-btn');
  var mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Scrollspy for the table of contents ---------- */
  var tocLinks = {};
  document.querySelectorAll('.toc a[href^="#"]').forEach(function (link) {
    var id = link.getAttribute('href').slice(1);
    if (id) tocLinks[id] = link;
  });
  var sections = Object.keys(tocLinks)
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function setActiveToc(id) {
    Object.keys(tocLinks).forEach(function (key) {
      tocLinks[key].classList.toggle('active', key === id);
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveToc(entry.target.id);
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    sections.forEach(function (section) { spyObserver.observe(section); });
    setActiveToc(sections[0].id);
  }
})();
