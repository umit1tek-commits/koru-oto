/* Koru Oto — dönüşüm takibi.
   Telefon, WhatsApp, yol tarifi ve Instagram tıklamalarını
   1) dataLayer'a yazar (GTM / GA4 / Google Ads için),
   2) /api/bildirim adresine gönderir (Telegram mesajı için).
   Ziyaretçiyi tanıtan bilgi (isim, telefon, çerez kimliği) toplanmaz. */
(function () {
  var dl = window.dataLayer = window.dataLayer || [];

  // Ziyaretin kaynağı: ilk açılan sayfada belirlenir, sekme kapanana kadar korunur
  function kaynakBul() {
    var q = new URLSearchParams(location.search), ref = '';
    try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    if (ref === location.hostname) ref = '';
    return {
      ads: q.has('gclid') || q.has('gbraid') || q.has('wbraid'),
      utm: (q.get('utm_source') || '').slice(0, 40),
      kampanya: (q.get('utm_campaign') || '').slice(0, 60),
      ref: ref.slice(0, 60)
    };
  }
  var kaynak = kaynakBul();
  try {
    var kayit = sessionStorage.getItem('koru-kaynak');
    // Yeni bir reklam / kampanya tıklaması eski kaynağın yerine geçer
    if (kayit && !kaynak.ads && !kaynak.utm) kaynak = JSON.parse(kayit);
    else sessionStorage.setItem('koru-kaynak', JSON.stringify(kaynak));
  } catch (e) {}

  function sinifla(a) {
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) return { tur: 'telefon', hat: /5050280770$/.test(h) ? 'lastik' : 'servis' };
    if (/^https:\/\/wa\.me\//.test(h)) return { tur: 'whatsapp', hat: 'lastik' };
    if (/^https:\/\/maps\.app\.goo\.gl\//.test(h)) return { tur: 'yol_tarifi', hat: '' };
    if (/^https:\/\/www\.instagram\.com\//.test(h)) return { tur: 'instagram', hat: '' };
    return null;
  }

  function yerBul(a) {
    if (a.closest('.mobilebar')) return 'alt-cubuk';
    if (a.closest('#sm')) return 'mobil-menu';
    if (a.closest('.header')) return 'ust-menu';
    if (a.closest('.footer')) return 'alt-bilgi';
    if (location.pathname.indexOf('/blog/') === 0) return 'yazi-ici';
    var s = a.closest('section[id]');
    return s ? s.id : 'sayfa';
  }

  var son = {};
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    var d = a && sinifla(a);
    if (!d) return;

    // Aynı düğmeye art arda basılması tek dönüşüm sayılır
    var anahtar = d.tur + d.hat, simdi = Date.now();
    if (son[anahtar] && simdi - son[anahtar] < 30000) return;
    son[anahtar] = simdi;

    var yer = yerBul(a);
    dl.push({ event: d.tur + '_tiklama', iletisim_hatti: d.hat || undefined, tiklama_yeri: yer });

    var veri = JSON.stringify({ tur: d.tur, hat: d.hat, yer: yer, sayfa: location.pathname, dil: document.documentElement.lang, kaynak: kaynak });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon('/api/bildirim', veri)) return;
      fetch('/api/bildirim', { method: 'POST', body: veri, keepalive: true }).catch(function () {});
    } catch (err) {}
  }, true);
})();
