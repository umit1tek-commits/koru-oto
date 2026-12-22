// Koru Oto alt sayfa üretici. Tek başına çalıştırılmaz: node tools/build-blog.mjs bunu da çalıştırır.
// Menü, alt bilgi, mobil çubuk ve betikler index.html'den alınır; orada yapılan değişiklik alt sayfalara da geçer.
// Metinler tools/sayfalar.mjs içindedir (TR/EN/DE/RU). Çeviriler assets/js/i18n-sayfalar.js dosyasına yazılır.
import fs from 'node:fs';
import path from 'node:path';
import { SAYFALAR, SOZLUK } from './sayfalar.mjs';

const SITE = 'https://koruoto.com';
const BIZ = SITE + '/#isletme';
const SURUM = '20261222c';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const sayfaYollari = SAYFALAR.map((s) => `/${s.slug}/`);

export function sayfalariUret(ROOT) {
  const ana = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
  const kes = (bas, son) => {
    const i = ana.indexOf(bas), j = ana.indexOf(son, i);
    if (i < 0 || j < 0) throw new Error(`index.html içinde bulunamadı: ${bas} … ${son}`);
    return ana.slice(i, j);
  };
  // Ana sayfaya özgü iç bağlantılar alt sayfada ana sayfaya gider
  const bagla = (html, slug) => html
    .replaceAll('<a href="#top" class="logo">', '<a href="/" class="logo">')
    .replaceAll(`<a href="/${slug}/"`, `<a href="/${slug}/" aria-current="page"`);
  const gtm = kes('<!-- Google Tag Manager', '<meta charset');
  const ikonlar = kes('<link rel="icon" href="/favicon.ico', '<link rel="stylesheet"');
  const ust = kes('<!-- ============ HEADER', '<main>');
  const alt = kes('<!-- ============ FOOTER', '<script src="/assets/js/i18n.js');
  const betik = kes('<script src="/assets/js/i18n.js', '</body>')
    .replace('<script src="/assets/js/main.js', `<script src="/assets/js/i18n-sayfalar.js?v=${SURUM}"></script>\n  <script src="/assets/js/main.js`);
  const stil = ana.match(/<link rel="stylesheet" href="\/assets\/css\/style\.css[^>]*>/)[0];

  const isletme = {
    '@type': ['AutoRepair', 'TireShop'], '@id': BIZ, name: 'Koru Oto – LastikPark Extra', url: SITE + '/',
    logo: SITE + '/icon-512.png', image: SITE + '/assets/img/ibrahim-koru.jpg', telephone: '+905383586636',
    address: { '@type': 'PostalAddress', streetAddress: 'Yeşil Antalya San. Sit. 3189 Sk. 1. Blok No:17', addressLocality: 'Kepez', addressRegion: 'Antalya', addressCountry: 'TR' },
    geo: { '@type': 'GeoCoordinates', latitude: 36.9324766, longitude: 30.6469405 },
    openingHours: 'Mo-Sa 08:00-18:00',
  };

  for (const s of SAYFALAR) {
    const url = `${SITE}/${s.slug}/`;
    const [title, desc] = s.meta.tr;
    const sema = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': s.tur, '@id': url + '#sayfa', url, name: title, description: desc, inLanguage: 'tr', isPartOf: { '@id': SITE + '/#website' }, about: { '@id': BIZ }, primaryImageOfPage: SITE + s.gorsel },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: s.ad, item: url },
        ] },
        ...(s.sema || []),
        ...(s.sss ? [{ '@type': 'FAQPage', mainEntity: s.sss.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []),
        isletme,
      ],
    };
    const html = `<!DOCTYPE html>
<html lang="tr">
<head>
  ${gtm.trimEnd()}
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="theme-color" content="#0b0b0d" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="tr_TR" />
  <meta property="og:site_name" content="Koru Oto" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}${s.gorsel}" />
  <meta name="twitter:card" content="summary_large_image" />
  ${ikonlar.trimEnd()}
  ${stil}
  <link rel="stylesheet" href="/assets/css/sayfa.css?v=${SURUM}" />
  <script type="application/ld+json">
${JSON.stringify(sema, null, 2)}
  </script>
</head>
<body class="page-alt" id="top">

  ${bagla(ust, s.slug).trimEnd()}

  <main>
${s.govde.trim()}
  </main>

  ${bagla(alt, s.slug).trimEnd()}

  ${betik.trimEnd()}
</body>
</html>
`;
    fs.mkdirSync(path.join(ROOT, s.slug), { recursive: true });
    fs.writeFileSync(path.join(ROOT, s.slug, 'index.html'), html);
  }

  const meta = Object.fromEntries(SAYFALAR.map((s) => [`/${s.slug}/`, Object.fromEntries(Object.entries(s.meta).map(([d, [title, desc]]) => [d, { title, desc }]))]));
  fs.writeFileSync(path.join(ROOT, 'assets/js/i18n-sayfalar.js'), `/* Alt sayfa çevirileri. tools/build-sayfalar.mjs üretir; elle düzenlemeyin (kaynak: tools/sayfalar.mjs). */
(function () {
  var K = window.KORU_I18N, t = ${JSON.stringify(SOZLUK, null, 1)}, m = ${JSON.stringify(meta, null, 1)};
  for (var k in t) if (!K.t[k]) K.t[k] = t[k];
  K.meta = m[location.pathname.replace(/index\\.html$/, '')] || {};
})();
`);
  console.log('alt sayfalar:', sayfaYollari.join(' '));
}
