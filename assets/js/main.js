(function () {
  // Header background on scroll
  var header = document.querySelector('.header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 20); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---------- Çoklu dil (TR / EN / DE / RU) ----------
  var I18N = window.KORU_I18N || { t: {}, meta: {} };
  var LANGS = ['tr', 'en', 'de', 'ru'];
  var lang = 'tr';
  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function T(tr) {
    if (lang === 'tr') return tr;
    var row = I18N.t[norm(tr)];
    var v = row ? row[LANGS.indexOf(lang) - 1] : null;
    return v != null ? v : tr;
  }

  // Sayfadaki çevrilebilir metinleri ve özellikleri bir kez topla (Türkçe asıllarını sakla)
  var textRecs = [], attrRecs = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      var p = n.parentElement;
      if (!p || p.closest('script, style, svg, .lang, .sm__langs')) return NodeFilter.FILTER_REJECT;
      return I18N.t[norm(n.nodeValue)] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  while (walker.nextNode()) {
    var n = walker.currentNode, raw = n.nodeValue;
    textRecs.push({ node: n, key: norm(raw), lead: raw.match(/^\s*/)[0], trail: raw.match(/\s*$/)[0] });
  }
  document.querySelectorAll('[alt], [aria-label]').forEach(function (el) {
    ['alt', 'aria-label'].forEach(function (a) {
      if (el.id === 'burger' && a === 'aria-label') return;
      var v = el.getAttribute(a);
      if (v && I18N.t[norm(v)]) attrRecs.push({ el: el, attr: a, key: norm(v) });
    });
  });

  var metaDesc = document.querySelector('meta[name="description"]');
  function applyLang(next) {
    lang = LANGS.indexOf(next) > -1 ? next : 'tr';
    document.documentElement.lang = lang;
    textRecs.forEach(function (r) { r.node.nodeValue = r.lead + T(r.key) + r.trail; });
    attrRecs.forEach(function (r) { r.el.setAttribute(r.attr, T(r.key)); });
    var m = I18N.meta[lang];
    if (m) { document.title = m.title; if (metaDesc) metaDesc.setAttribute('content', m.desc); }
    var code = document.querySelector('.lang__code');
    if (code) code.textContent = lang.toUpperCase();
    document.querySelectorAll('.lang__menu [data-lang]').forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.lang === lang)); });
    document.querySelectorAll('.sm__langs [data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    var bg = document.getElementById('burger');
    if (bg) bg.setAttribute('aria-label', T(bg.getAttribute('aria-expanded') === 'true' ? 'Menüyü kapat' : 'Menüyü aç'));
    try { localStorage.setItem('koru-lang', lang); } catch (e) {}
  }

  // Dil seçici (açılır menü)
  var langBox = document.getElementById('lang');
  var langBtn = langBox && langBox.querySelector('.lang__btn');
  function setLangMenu(open) { langBox.classList.toggle('is-open', open); langBtn.setAttribute('aria-expanded', String(open)); }
  if (langBox) {
    langBtn.addEventListener('click', function (e) { e.stopPropagation(); setLangMenu(!langBox.classList.contains('is-open')); });
    document.addEventListener('click', function (e) { if (!langBox.contains(e.target)) setLangMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setLangMenu(false); });
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.dataset.lang); if (langBox) setLangMenu(false); });
  });

  // Başlangıç dili: ?lang= > kayıtlı seçim > tarayıcı dili > Türkçe
  var initial = null;
  try { initial = new URLSearchParams(location.search).get('lang'); } catch (e) {}
  if (!initial) { try { initial = localStorage.getItem('koru-lang'); } catch (e) {} }
  if (!initial) {
    var nav0 = (navigator.language || 'tr').slice(0, 2).toLowerCase();
    initial = LANGS.indexOf(nav0) > -1 ? nav0 : 'tr';
  }
  applyLang(initial);

  // Mobile menu (React Bits · StaggeredMenu, vanilla port)
  var burger = document.getElementById('burger');
  var sm = document.getElementById('sm');
  var smPanel = document.getElementById('sm-panel');
  function setMenu(open) {
    sm.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', T(open ? 'Menüyü kapat' : 'Menüyü aç'));
    smPanel.setAttribute('aria-hidden', String(!open));
    if (open) smPanel.removeAttribute('inert'); else smPanel.setAttribute('inert', '');
  }
  burger.addEventListener('click', function () { setMenu(!sm.classList.contains('is-open')); });
  smPanel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sm.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  window.matchMedia('(min-width: 961px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  // Spotlight cards (React Bits · SpotlightCard, vanilla port)
  document.querySelectorAll('.spotlight').forEach(function (card) {
    function move(e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
    card.addEventListener('pointermove', move);
    card.addEventListener('pointerdown', function (e) { move(e); card.classList.add('is-lit'); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) {
      card.addEventListener(t, function () { card.classList.remove('is-lit'); });
    });
  });

  // Reveal on scroll (staggered within a parent)
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); });
        el.style.transitionDelay = Math.min(siblings.indexOf(el), 6) * 80 + 'ms';
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Lightbox
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  var lastFocus = null;
  function openLb(src, alt) {
    lastFocus = document.activeElement;
    lbImg.src = src; lbImg.alt = alt || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lightbox__close').focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.gallery__item').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = btn.querySelector('img');
      openLb(btn.dataset.full, img && img.alt);
    });
  });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lightbox__close')) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  // Year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Logo / "#top" linkleri: en üste yumuşak kaydır
document.querySelectorAll('a[href="#top"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  });
});
