// Koru Oto blog üretici — çalıştırma: node tools/build-blog.mjs
// tools/posts/*.mjs içindeki yazılardan /blog/ sayfalarını ve sitemap.xml'i üretir.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { sayfalariUret, sayfaYollari } from './build-sayfalar.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://koruoto.com';
const BIZ = SITE + '/#isletme';
const WA = 'https://wa.me/905050280770?text=Merhaba%20Koru%20Oto%2C%20bilgi%20almak%20istiyorum.';
const MAP = 'https://maps.app.goo.gl/rGv5ADNHbNZxJqmFA';
const IG = 'https://www.instagram.com/koruoto.antalya/';

const I = {
  tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.1z"/></svg>',
  map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.4 2.2 2.2 4.4 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.5 2.3 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.5-.1 5.7-2.3 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.5-2.3-5.7-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.6.1 3.9 1.4 4 4 .1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.6-1.4 3.9-4 4-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.6-.1-3.9-1.4-4-4C3.8 15 3.8 14.7 3.8 12s0-3 .1-4c.1-2.6 1.4-3.9 4-4 1-.1 1.3-.1 4-.1z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.9-13h-1.8v5.4l4.6 2.8.9-1.5-3.7-2.2z"/></svg>',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const trDate = (iso) => new Date(iso + 'T12:00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
const words = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').split(/\s+/).filter(Boolean).length;
const webp = (src) => src.replace(/\.jpg$/, ".webp");
const srcset = (src, w) => `${src.replace(/\.jpg$/, "-640.webp")} 640w, ${webp(src)} ${w}w`;
const ld = (obj) => `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n  </script>`;

function head({ title, desc, url, image, type = 'website', schema }) {
  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <!-- Google Tag Manager (sayfa yüklendikten sonra yüklenir) -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    window.addEventListener('load', function () {
      setTimeout(function () {
        var s = document.createElement('script'); s.async = true;
        s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-TTSZNB8H';
        document.head.appendChild(s);
      }, 1500);
    });
  </script>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="theme-color" content="#0b0b0d" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="${type}" />
  <meta property="og:locale" content="tr_TR" />
  <meta property="og:site_name" content="Koru Oto" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}${image}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/favicon.ico?v=2" sizes="32x32 48x48" />
  <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" />
  <link rel="icon" href="/icon-192.png?v=2" type="image/png" sizes="192x192" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
  <link rel="manifest" href="/site.webmanifest?v=2" />
  <link rel="preload" href="/assets/fonts/barlow-condensed-900-latin.woff2" as="font" type="font/woff2" crossorigin />
  <style>@font-face{font-family:'Barlow Condensed';font-style:italic;font-weight:800;font-display:swap;src:url(/assets/fonts/barlow-condensed-i800-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Barlow Condensed';font-style:italic;font-weight:800;font-display:swap;src:url(/assets/fonts/barlow-condensed-i800-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Barlow Condensed';font-style:italic;font-weight:900;font-display:swap;src:url(/assets/fonts/barlow-condensed-i900-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Barlow Condensed';font-style:italic;font-weight:900;font-display:swap;src:url(/assets/fonts/barlow-condensed-i900-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Barlow Condensed';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/barlow-condensed-600-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Barlow Condensed';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/barlow-condensed-600-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Barlow Condensed';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/barlow-condensed-700-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Barlow Condensed';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/barlow-condensed-700-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Barlow Condensed';font-style:normal;font-weight:800;font-display:swap;src:url(/assets/fonts/barlow-condensed-800-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Barlow Condensed';font-style:normal;font-weight:800;font-display:swap;src:url(/assets/fonts/barlow-condensed-800-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Barlow Condensed';font-style:normal;font-weight:900;font-display:swap;src:url(/assets/fonts/barlow-condensed-900-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Barlow Condensed';font-style:normal;font-weight:900;font-display:swap;src:url(/assets/fonts/barlow-condensed-900-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Inter';font-style:normal;font-weight:400;font-display:swap;src:url(/assets/fonts/inter-400-cyrillic-ext.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;}@font-face{font-family:'Inter';font-style:normal;font-weight:400;font-display:swap;src:url(/assets/fonts/inter-400-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;}@font-face{font-family:'Inter';font-style:normal;font-weight:400;font-display:swap;src:url(/assets/fonts/inter-400-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Inter';font-style:normal;font-weight:400;font-display:swap;src:url(/assets/fonts/inter-400-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Inter';font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/inter-400-cyrillic-ext.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;}@font-face{font-family:'Inter';font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/inter-400-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;}@font-face{font-family:'Inter';font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/inter-400-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Inter';font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/inter-400-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Inter';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/inter-400-cyrillic-ext.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;}@font-face{font-family:'Inter';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/inter-400-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;}@font-face{font-family:'Inter';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/inter-400-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Inter';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/inter-400-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Inter';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/inter-400-cyrillic-ext.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;}@font-face{font-family:'Inter';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/inter-400-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;}@font-face{font-family:'Inter';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/inter-400-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Inter';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/inter-400-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Oswald';font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/oswald-500-cyrillic-ext.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;}@font-face{font-family:'Oswald';font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/oswald-500-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;}@font-face{font-family:'Oswald';font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/oswald-500-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Oswald';font-style:normal;font-weight:500;font-display:swap;src:url(/assets/fonts/oswald-500-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Oswald';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/oswald-500-cyrillic-ext.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;}@font-face{font-family:'Oswald';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/oswald-500-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;}@font-face{font-family:'Oswald';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/oswald-500-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Oswald';font-style:normal;font-weight:600;font-display:swap;src:url(/assets/fonts/oswald-500-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:'Oswald';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/oswald-500-cyrillic-ext.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F;}@font-face{font-family:'Oswald';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/oswald-500-cyrillic.woff2) format('woff2');unicode-range:U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116;}@font-face{font-family:'Oswald';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/oswald-500-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF;}@font-face{font-family:'Oswald';font-style:normal;font-weight:700;font-display:swap;src:url(/assets/fonts/oswald-500-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}</style>
  <link rel="stylesheet" href="/assets/css/style.css?v=20261224a" />
  <link rel="stylesheet" href="/assets/css/blog.css?v=20261225a" />
  ${ld(schema)}
</head>`;
}

function header(current) {
  const cur = (k) => (current === k ? ' aria-current="page"' : '');
  return `
  <header class="header is-scrolled">
    <div class="container header__inner">
      <a href="/" class="logo">
        <span class="logo__main"><b>KORU</b> OTO</span>
        <span class="logo__sub">LastikPark <i>extra</i></span>
      </a>
      <nav class="nav" aria-label="Ana menü">
        <a href="/">Ana Sayfa</a>
        <a href="/hizmetler/">Hizmetler</a>
        <a href="/klima/">Klima</a>
        <a href="/blog/"${cur('blog')}>Blog</a>
        <a href="/hakkimizda/">Hakkımızda</a>
        <a href="/iletisim/">İletişim</a>
        <a href="tel:+905383586636" class="btn btn--red nav__cta">${I.tel}0538 358 66 36</a>
      </nav>
      <div class="bnav-mobile">
        <a href="/">Ana Sayfa</a>
        <a href="/blog/"${cur('blog')}>Blog</a>
      </div>
    </div>
  </header>`;
}

function footer() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer__cta">
        <div>
          <p class="footer__cta-title">Aracınız emin ellerde.</p>
          <p class="footer__cta-text">Randevu ve bilgi için hemen ulaşın.</p>
        </div>
        <div class="footer__cta-actions">
          <a href="tel:+905383586636" class="btn btn--white btn--lg">${I.tel}Hemen Arayın</a>
          <a href="${WA}" target="_blank" rel="noopener" class="btn btn--wa btn--lg">${I.wa}WhatsApp</a>
        </div>
      </div>
      <div class="footer__grid">
        <div class="footer__brand">
          <a href="/" class="logo"><span class="logo__main"><b>KORU</b> OTO</span><span class="logo__sub">LastikPark <i>extra</i></span></a>
          <p class="footer__slogan">Extra servis, extra hizmet, extra bakım…</p>
          <div class="fsoc">
            <a href="${WA}" target="_blank" rel="noopener" class="fsoc__btn fsoc__btn--wa">${I.wa}<span>WhatsApp</span></a>
            <a href="${IG}" target="_blank" rel="noopener" class="fsoc__btn fsoc__btn--ig">${I.ig}<span>Instagram</span></a>
            <a href="${MAP}" target="_blank" rel="noopener" class="fsoc__btn fsoc__btn--map">${I.map}<span>Yol Tarifi</span></a>
            <a href="tel:+905383586636" class="fsoc__btn fsoc__btn--tel">${I.tel}<span>Telefon</span></a>
          </div>
        </div>
        <nav class="footer__col" aria-label="Alt menü">
          <p class="footer__title">Sayfalar</p>
          <a href="/hizmetler/">Hizmetler</a>
          <a href="/klima/">Klima Bakımı</a>
          <a href="/ariza-belirtileri/">Arıza Belirtileri</a>
          <a href="/kampanyalar/">Kampanyalar</a>
          <a href="/blog/">Blog</a>
          <a href="/hakkimizda/">Hakkımızda</a>
          <a href="/iletisim/">İletişim</a>
        </nav>
        <div class="footer__col footer__contact">
          <p class="footer__title">İletişim</p>
          <a href="${MAP}" target="_blank" rel="noopener" class="fline"><span class="fline__i">${I.map}</span><span>Yeşil Antalya San. Sit. 3189 Sk. 1. Blok No:17 · Kepez / Antalya</span></a>
          <a href="tel:+905383586636" class="fline"><span class="fline__i">${I.tel}</span><span>Servis: 0538 358 66 36</span></a>
          <a href="tel:+905050280770" class="fline"><span class="fline__i">${I.tel}</span><span>Lastik: 0505 028 07 70</span></a>
          <a href="${IG}" target="_blank" rel="noopener" class="fline"><span class="fline__i">${I.ig}</span><span>@koruoto.antalya</span></a>
          <p class="fline"><span class="fline__i">${I.clock}</span><span>Pzt – Cmt 08:00 – 18:00 · Pazar kapalı</span></p>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} Koru Oto · Kepez / Antalya</span>
        <span class="footer__tag">Güvenle her yolda</span>
        <a href="https://koddex.co/" target="_blank" rel="noopener nofollow" class="footer__credit" aria-label="Web tasarım: Koddex (yeni sekmede açılır)"><span>Web Tasarım</span><span class="koddex">koddex<i></i></span></a>
      </div>
    </div>
  </footer>

  <nav class="mobilebar" aria-label="Hızlı iletişim">
    <a href="tel:+905383586636" class="mobilebar__call">${I.tel}<span>Ara</span></a>
    <a href="${WA}" target="_blank" rel="noopener" class="mobilebar__wa">${I.wa}<span>WhatsApp</span></a>
    <a href="${MAP}" target="_blank" rel="noopener" class="mobilebar__map">${I.map}<span>Yol Tarifi</span></a>
    <a href="${IG}" target="_blank" rel="noopener" class="mobilebar__ig">${I.ig}<span>Instagram</span></a>
  </nav>
  <script src="/assets/js/takip.js?v=20261222" defer></script>
</body>
</html>
`;
}

const author = { '@type': 'Person', name: 'İbrahim Koru', jobTitle: 'Otomotiv Teknikeri', worksFor: { '@id': BIZ } };

function postPage(p, all) {
  const url = `${SITE}/blog/${p.slug}/`;
  const toc = [...p.body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => [m[1], m[2]]);
  const rel = all.find((x) => x.slug === p.related);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': url + '#yazi',
        headline: p.title,
        description: p.metaDesc,
        image: { '@type': 'ImageObject', url: SITE + p.image.src, width: p.image.w, height: p.image.h },
        datePublished: p.date,
        dateModified: p.modified || p.date,
        inLanguage: 'tr',
        author,
        publisher: { '@id': BIZ },
        mainEntityOfPage: url,
        keywords: p.keywords.join(', '),
        wordCount: words(p.body),
        about: { '@id': BIZ },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog/' },
          { '@type': 'ListItem', position: 3, name: p.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': ['AutoRepair', 'TireShop'],
        '@id': BIZ,
        name: 'Koru Oto – LastikPark Extra',
        url: SITE + '/',
        logo: SITE + '/icon-512.png',
        telephone: '+905383586636',
        address: { '@type': 'PostalAddress', streetAddress: 'Yeşil Antalya San. Sit. 3189 Sk. 1. Blok No:17', addressLocality: 'Kepez', addressRegion: 'Antalya', addressCountry: 'TR' },
      },
    ],
  };

  return `${head({ title: p.metaTitle + ' | Koru Oto', desc: p.metaDesc, url, image: p.image.src, type: 'article', schema })}
<body class="page-blog" id="top">
${header('blog')}
  <main>
    <section class="bhero">
      <div class="container">
        <nav class="crumbs" aria-label="Sayfa yolu"><a href="/">Ana Sayfa</a><span>/</span><a href="/blog/">Blog</a><span>/</span><span>${esc(p.tag)}</span></nav>
        <p class="kicker">${esc(p.tag)}</p>
        <h1 class="title">${esc(p.title)}</h1>
        <p class="bhero__lead">${esc(p.lead)}</p>
        <div class="bhero__meta">
          <span>Yazar: <b>İbrahim Koru</b>, Otomotiv Teknikeri</span>
          <span>Yayın: <time datetime="${p.date}">${trDate(p.date)}</time></span>
          <span>Okuma: ${Math.max(1, Math.round(words(p.body) / 200))} dk</span>
        </div>
      </div>
    </section>

    <div class="container post">
      <article class="prose">
        <figure>
          <img src="${webp(p.image.src)}" srcset="${srcset(p.image.src, p.image.w)}" sizes="(max-width: 1020px) 92vw, 760px" width="${p.image.w}" height="${p.image.h}" alt="${esc(p.image.alt)}" fetchpriority="high" style="max-height:560px;object-fit:cover" />
        </figure>
${p.body}
        <h2 id="sss">Sık sorulan sorular</h2>
        <div class="faq">
${p.faq.map(([q, a]) => `          <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
        </div>

        <div class="author">
          <img src="/assets/img/ibrahim-koru-640.webp" width="1086" height="1448" alt="İbrahim Koru, Otomotiv Teknikeri" loading="lazy" />
          <div>
            <small>Yazar</small>
            <b>İbrahim Koru</b>
            <p>Otomotiv Teknikeri · Koru Oto – LastikPark Extra kurucusu. Kepez Yeşil Antalya Sanayi Sitesi'nde lastik, rot balans, mekanik servis ve periyodik bakım hizmeti veriyor.</p>
          </div>
        </div>

        <div class="postcta">
          <div><b>Aracınız emin ellerde.</b><span>Pzt – Cmt 08:00 – 18:00 · Kepez / Antalya</span></div>
          <div>
            <a href="tel:+905383586636" class="btn btn--red">${I.tel}Servisi Arayın</a>
            <a href="${WA}" target="_blank" rel="noopener" class="btn btn--wa">${I.wa}WhatsApp</a>
          </div>
        </div>

        <div class="sources">
          <p><strong>Kaynaklar</strong> (son kontrol: ${trDate(p.modified || p.date)})</p>
          <ol>
${p.sources.map(([t, u]) => `            <li><a href="${u}" target="_blank" rel="noopener nofollow">${esc(t)}</a></li>`).join('\n')}
          </ol>
          <p>Bu yazı genel bilgilendirme amaçlıdır; aracınıza özel bakım aralıkları için kullanım kılavuzunu esas alın.</p>
        </div>
${rel ? `
        <div class="related">
          <p>İlgili yazı</p>
          <a class="bcard" href="/blog/${rel.slug}/">
            <div class="bcard__body"><span class="bcard__tag">${esc(rel.tag)}</span><h2>${esc(rel.title)}</h2><p>${esc(rel.metaDesc)}</p><span class="bcard__more">Yazıyı oku →</span></div>
          </a>
        </div>` : ''}
      </article>

      <aside class="post__side">
        <nav class="toc" aria-label="İçindekiler">
          <p>İçindekiler</p>
          <ol>
${toc.map(([id, t]) => `            <li><a href="#${id}">${t}</a></li>`).join('\n')}
            <li><a href="#sss">Sık sorulan sorular</a></li>
          </ol>
        </nav>
        <div class="sidecta">
          <b>Koru Oto</b>
          <span>Lastik, rot balans, mekanik servis ve bakım tek çatı altında.</span>
          <a href="tel:+905383586636" class="btn btn--white">${I.tel}0538 358 66 36</a>
          <a href="${MAP}" target="_blank" rel="noopener" class="btn btn--white">${I.map}Yol Tarifi</a>
        </div>
      </aside>
    </div>
  </main>
${footer()}`;
}

function indexPage(posts) {
  const url = `${SITE}/blog/`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': url + '#blog',
        name: 'Koru Oto Blog',
        url,
        inLanguage: 'tr',
        publisher: { '@id': BIZ },
        blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}/`, datePublished: p.date, author })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: SITE + '/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: url },
        ],
      },
    ],
  };
  return `${head({ title: 'Blog: Araç Bakımı ve Oto Tamir Rehberleri | Koru Oto', desc: "Antalya'da araç bakımı, oto servis seçimi, tamir ve lastik üzerine Otomotiv Teknikeri İbrahim Koru'dan pratik rehberler. Kepez / Antalya.", url, image: '/assets/img/ibrahim-koru.jpg', schema })}
<body class="page-blog" id="top">
${header('blog')}
  <main>
    <section class="bhero">
      <div class="container">
        <nav class="crumbs" aria-label="Sayfa yolu"><a href="/">Ana Sayfa</a><span>/</span><span>Blog</span></nav>
        <p class="kicker">Koru Oto Blog</p>
        <h1 class="title">Araç bakımı ve tamir rehberleri</h1>
        <p class="bhero__lead">Antalya'da aracınızı daha uzun, daha güvenli ve daha ekonomik kullanmanız için; servisimizde her gün karşılaştığımız sorulara Otomotiv Teknikeri İbrahim Koru'dan net cevaplar.</p>
      </div>
    </section>
    <div class="container bgrid">
${posts.map((p) => `      <a class="bcard" href="/blog/${p.slug}/">
        <div class="bcard__img"><img src="${p.image.src.replace(/\.jpg$/, "-640.webp")}" width="${p.image.w}" height="${p.image.h}" alt="${esc(p.image.alt)}" loading="lazy" /></div>
        <div class="bcard__body">
          <span class="bcard__tag">${esc(p.tag)} · ${trDate(p.date)}</span>
          <h2>${esc(p.title)}</h2>
          <p>${esc(p.metaDesc)}</p>
          <span class="bcard__more">Yazıyı oku →</span>
        </div>
      </a>`).join('\n')}
    </div>
  </main>
${footer()}`;
}

// ---- Üret ----
const dir = path.join(ROOT, 'tools', 'posts');
const posts = [];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort()) {
  posts.push((await import(pathToFileURL(path.join(dir, f)).href)).default);
}
posts.sort((a, b) => b.date.localeCompare(a.date));

fs.mkdirSync(path.join(ROOT, 'blog'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'blog', 'index.html'), indexPage(posts));
for (const p of posts) {
  fs.mkdirSync(path.join(ROOT, 'blog', p.slug), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'blog', p.slug, 'index.html'), postPage(p, posts));
  const faqWords = p.faq.reduce((n, [q, a]) => n + words(q) + words(a), 0);
  console.log(`${p.slug}: gövde ${words(p.body)} kelime + SSS ${faqWords} = ${words(p.body) + faqWords}`);
}

sayfalariUret(ROOT);

const today = new Date().toISOString().slice(0, 10);
const urls = [
  [SITE + '/', today, '1.0'],
  ...sayfaYollari.map((y) => [SITE + y, today, '0.9']),
  [SITE + '/blog/', posts[0]?.date || today, '0.7'],
  ...posts.map((p) => [`${SITE}/blog/${p.slug}/`, p.modified || p.date, '0.8']),
];
fs.writeFileSync(
  path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(([u, d, pr]) => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${d}</lastmod>\n    <priority>${pr}</priority>\n  </url>`)
    .join('\n')}\n</urlset>\n`
);
console.log('sitemap.xml:', urls.length, 'URL');
