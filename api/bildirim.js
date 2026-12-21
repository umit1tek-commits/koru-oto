/* Koru Oto — dönüşüm bildirimi (Vercel Function).
   Siteden gelen tıklamayı Telegram'a iletir. Gerekli ortam değişkenleri (Vercel > Settings > Environment Variables):
     TELEGRAM_BOT_TOKEN  @BotFather'ın verdiği anahtar
     TELEGRAM_CHAT_ID    mesajın gideceği sohbet; birden fazlaysa virgülle ayrılır
   Anahtarlar bu dosyaya veya depoya YAZILMAZ (depo herkese açık).
   Mesaj metni burada kurulur; dışarıdan serbest metin kabul edilmez. IP adresi mesaja ve kayda yazılmaz. */
const TURLER = {
  telefon: '📞 Telefon tıklaması',
  whatsapp: '💬 WhatsApp tıklaması',
  yol_tarifi: '📍 Yol tarifi',
  instagram: '📷 Instagram',
};
const HATLAR = { servis: 'Servis hattı (0538 358 66 36)', lastik: 'Lastik hattı (0505 028 07 70)' };
const YERLER = {
  'alt-cubuk': 'Mobil alt çubuk', 'mobil-menu': 'Mobil menü', 'ust-menu': 'Üst menü',
  hizmetler: 'Hizmetler bölümü', klima: 'Klima bölümü', belirtiler: 'Arıza belirtileri bölümü',
  kampanyalar: 'Kampanyalar bölümü', hakkimizda: 'Hakkımızda bölümü', iletisim: 'İletişim bölümü', yag: 'Yağ değişimi bölümü', sss: 'Sık sorulan sorular',
  'alt-bilgi': 'Sayfa altı', 'yazi-ici': 'Blog yazısı', sayfa: 'Sayfa içi',
};
const DILLER = { en: 'İngilizce', de: 'Almanca', ru: 'Rusça' };
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|curl|wget|python/i;

// Tek sunucu örneği içinde basit hız sınırı (dakikada ziyaretçi başına 8, toplam 40)
const pencere = { bas: 0, toplam: 0, ip: new Map() };
function sinirAsildi(ip) {
  const simdi = Date.now();
  if (simdi - pencere.bas > 60000) { pencere.bas = simdi; pencere.toplam = 0; pencere.ip.clear(); }
  const n = (pencere.ip.get(ip) || 0) + 1;
  pencere.ip.set(ip, n);
  return n > 8 || ++pencere.toplam > 40;
}

const temiz = (s, uzunluk) => (typeof s === 'string' ? s.replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, uzunluk) : '');

function kaynakAdi(k) {
  k = k && typeof k === 'object' ? k : {};
  const kampanya = temiz(k.kampanya, 60);
  const ek = kampanya ? ` · ${kampanya}` : '';
  if (k.ads === true) return `Google Ads${ek}`;
  const utm = temiz(k.utm, 40);
  if (utm) return `${utm}${ek}`;
  const ref = temiz(k.ref, 60).toLowerCase();
  if (!ref) return 'Doğrudan giriş';
  if (/(^|\.)google\./.test(ref)) return 'Google arama';
  if (/instagram\.com$/.test(ref)) return 'Instagram';
  if (/(facebook|fb)\.com$/.test(ref)) return 'Facebook';
  if (/yandex\./.test(ref)) return 'Yandex';
  if (/bing\.com$/.test(ref)) return 'Bing';
  if (/(chatgpt|openai)\.com$/.test(ref)) return 'ChatGPT';
  return ref;
}

function mesajKur(v, ua) {
  const saat = new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date());
  const sayfa = typeof v.sayfa === 'string' && /^\/[a-z0-9\-/]{0,120}$/.test(v.sayfa) ? v.sayfa : '/';
  const yer = YERLER[v.yer] || temiz(v.yer, 30) || 'Sayfa içi';
  const satirlar = [`${process.env.VERCEL_ENV === 'production' ? '' : '[TEST] '}${TURLER[v.tur]}`];
  if (HATLAR[v.hat]) satirlar.push(HATLAR[v.hat]);
  satirlar.push('', `Sayfa: ${sayfa === '/' ? 'Ana sayfa' : sayfa}`, `Yer: ${yer}`, `Kaynak: ${kaynakAdi(v.kaynak)}`);
  satirlar.push(`Cihaz: ${/iphone|ipad/i.test(ua) ? 'iPhone / iPad' : /android/i.test(ua) ? 'Android' : 'Bilgisayar'}`);
  if (DILLER[v.dil]) satirlar.push(`Dil: ${DILLER[v.dil]}`);
  satirlar.push(`Saat: ${saat}`);
  return satirlar.join('\n');
}

module.exports = async function handler(req, res) {
  const bitir = (kod) => { res.statusCode = kod; res.setHeader('Cache-Control', 'no-store'); res.end(); };
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return bitir(405); }

  // Yalnızca sitenin kendi sayfalarından gelen istekler
  let kaynakSite = '';
  try { kaynakSite = new URL(req.headers.origin).host; } catch {}
  if (!kaynakSite || kaynakSite !== req.headers.host) return bitir(403);

  const ua = req.headers['user-agent'] || '';
  if (!ua || BOT.test(ua)) return bitir(204);

  let v;
  try {
    v = req.body;
    if (Buffer.isBuffer(v)) v = v.toString('utf8');
    if (typeof v === 'string') v = v.length > 2000 ? null : JSON.parse(v);
  } catch { v = null; }
  if (!v || typeof v !== 'object' || !Object.hasOwn(TURLER, v.tur)) return bitir(400);

  if (sinirAsildi(String(req.headers['x-forwarded-for'] || '').split(',')[0].trim())) return bitir(429);

  const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const sohbetler = (process.env.TELEGRAM_CHAT_ID || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!token || !sohbetler.length) { console.warn('Telegram ayarları eksik; bildirim gönderilmedi.'); return bitir(204); }

  const text = mesajKur(v, ua);
  const sonuc = await Promise.all(sohbetler.map(async (chat_id) => {
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ chat_id, text, link_preview_options: { is_disabled: true } }),
        signal: AbortSignal.timeout(8000),
      });
      if (r.ok) return true;
      const h = await r.json().catch(() => ({}));
      console.error('Telegram hatası:', r.status, h.description || '');
    } catch (e) { console.error('Telegram bağlantı hatası:', e.name); } // e.message adresi (anahtarı) içerebilir
    return false;
  }));
  return bitir(sonuc.some(Boolean) ? 204 : 502);
};
