// Koru Oto alt sayfa içerikleri. Her metin T(tr, en, de, ru) ile yazılır; çeviriler sözlüğe eklenir.
// Ana sayfada zaten bulunan metinler A(tr) ile yazılır (çevirisi assets/js/i18n.js içindedir).
import fs from 'node:fs';
import vm from 'node:vm';

export const SOZLUK = {};
const kutu = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL('../assets/js/i18n.js', import.meta.url), 'utf8'), kutu);
const ANA = kutu.window.KORU_I18N.t;
const e = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const A = (tr) => { if (!(tr in ANA)) throw new Error('Ana sözlükte yok: ' + tr); return e(tr); };
const T = (tr, en, de, ru) => {
  if (!en || !de || !ru) throw new Error('Çeviri eksik: ' + tr);
  if (!ANA[tr]) SOZLUK[tr] = [en, de, ru];
  return e(tr);
};

const TEL = 'tel:+905383586636', LASTIK = 'tel:+905050280770';
const MAP = 'https://maps.app.goo.gl/rGv5ADNHbNZxJqmFA', IG = 'https://www.instagram.com/koruoto.antalya/';
const wa = (m) => `https://wa.me/905050280770?text=${encodeURIComponent(m)}`;
const dis = 'target="_blank" rel="noopener"';

// ---------- İkonlar (ana sayfadaki çizgi ikonlarla aynı stil) ----------
const svg = (ic) => `<svg viewBox="0 0 48 48" aria-hidden="true">${ic}</svg>`;
const K = {
  lastik: svg('<circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="3.5"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M10.6 37.4l4.2-4.2M33.2 14.8l4.2-4.2"/>'),
  rot: svg('<rect x="6" y="10" width="7" height="28" rx="2"/><rect x="35" y="10" width="7" height="28" rx="2"/><path d="M13 24h22M24 18v12"/><path d="M9.5 6v-2M38.5 6V4M7 6l2.5-3L12 6M36 6l2.5-3L41 6"/>'),
  tamir: svg('<ellipse cx="24" cy="24" rx="12" ry="19"/><ellipse cx="24" cy="24" rx="5" ry="9"/><path d="M14 12l-4 2M14 20l-5 1M14 28l-5-1M14 36l-4-2"/>'),
  jant: svg('<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="4"/><path d="M24 20V6M27.8 22.8l13.3-4.4M26.4 27.2l8.2 11.4M21.6 27.2l-8.2 11.4M20.2 22.8L6.9 18.4"/>'),
  bakim: svg('<rect x="7" y="9" width="34" height="32" rx="3"/><path d="M7 18h34M16 5v8M32 5v8M17 30l5 5 9-10"/>'),
  yag: svg('<path d="M8 18h18l6 6h8l-4 4H30l-4 6H8z"/><path d="M14 18v-5h6v5M4 22h4"/><path d="M41 30c0 2-1.5 3.5-3 3.5S35 32 35 30c0-1.6 3-5 3-5s3 3.4 3 5z"/>'),
  triger: svg('<circle cx="15" cy="32" r="9"/><circle cx="34" cy="14" r="7"/><path d="M8.6 25.6 29 9M21.6 38 39.6 18.4"/><circle cx="15" cy="32" r="2.5"/><circle cx="34" cy="14" r="2"/>'),
  debriyaj: svg('<circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="8"/><path d="M24 5v11M24 32v11M5 24h11M32 24h11"/><circle cx="24" cy="24" r="2"/>'),
  fren: svg('<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="6"/><circle cx="24" cy="12" r="1.5"/><circle cx="24" cy="36" r="1.5"/><circle cx="12" cy="24" r="1.5"/><circle cx="36" cy="24" r="1.5"/><path d="M38 10c3 3 5 8 5 14s-2 11-5 14"/>'),
  ontakim: svg('<path d="M10 38 30 18"/><circle cx="34" cy="14" r="5"/><circle cx="8" cy="40" r="3"/><path d="M14 30l4 4M18 26l4 4M22 22l4 4"/>'),
  amortisor: svg('<path d="M24 4v6M24 38v6M16 10h16M16 38h16M16 15l16 5M16 22l16 5M16 29l16 5M16 10v5M32 34v4"/>'),
  klima: svg('<path d="M24 5v38M7.5 14.5l33 19M40.5 14.5l-33 19M19 8l5 5 5-5M19 40l5-5 5 5M9 21l6-2-1-6M39 27l-6 2 1 6M39 21l-6-2 1-6M9 27l6 2-1 6"/>'),
};
const kucuk = {
  tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1z" fill="currentColor"/></svg>',
};

// ---------- Bileşenler ----------
const ust = ({ ad, kicker, h1, lead, dugme, buz }) => `
    <section class="phero${buz ? ' phero--ice' : ''}">
      <div class="container">
        <nav class="crumbs" aria-label="${T('Sayfa yolu', 'Breadcrumb', 'Brotkrumen', 'Навигационная цепочка')}"><a href="/">${T('Ana Sayfa', 'Home', 'Startseite', 'Главная')}</a><span>/</span><span aria-current="page">${ad}</span></nav>
        <p class="kicker${buz ? ' kicker--ice' : ''}">${kicker}</p>
        <h1 class="title">${h1}</h1>
        <p class="phero__lead">${lead}</p>
        <div class="phero__actions">${dugme}</div>
      </div>
    </section>`;
const araDugme = `<a href="${TEL}" class="btn btn--red btn--lg">${kucuk.tel}${A('Servisi Ara')}</a>`;
const waDugme = (m) => `<a href="${wa(m)}" ${dis} class="btn btn--glass btn--lg">${A("WhatsApp'tan Randevu")}</a>`;
const baslik = (kicker, h2, lead) => `
        <header class="section__head reveal">
          <p class="kicker">${kicker}</p>
          <h2 class="title">${h2}</h2>${lead ? `
          <p class="section__lead">${lead}</p>` : ''}
        </header>`;
const rehber = () => T('Rehberi oku →', 'Read the guide (Turkish) →', 'Ratgeber lesen (Türkisch) →', 'Читать (на турецком) →');
const kart = (ik, h3, p, href, etiket) => `
          <a class="service reveal" href="${href}">
            <div class="service__icon">${K[ik]}</div>
            <h3>${h3}</h3>
            <p>${p}</p>
            <span class="service__more">${etiket || rehber()}</span>
          </a>`;
const belirti = (h3, p, fix) => `
          <article class="symptom spotlight reveal">
            <div class="symptom__wave"><i></i><i></i><i></i></div>
            <h3>${h3}</h3>
            <p>${p}</p>
            <span class="symptom__fix">${fix}</span>
          </article>`;
const img = (ad, w, h, alt, buyuk = true) => `<img src="/assets/img/${ad}.webp" srcset="/assets/img/${ad}-640.webp 640w, ${buyuk ? `/assets/img/${ad}-800.webp 800w, ` : ''}/assets/img/${ad}.webp ${w}w" sizes="(max-width: 700px) 92vw, 600px" width="${w}" height="${h}" alt="${alt}" loading="lazy" />`;
const adim = (n, h3, p, sinif = 'spotlight') => `
            <li class="${sinif} reveal"><span>${n}</span><div><h3>${h3}</h3><p>${p}</p></div></li>`;
const bant = (h, p, href, etiket) => `
        <div class="cta-band reveal">
          <div>
            <h3>${h}</h3>
            <p>${p}</p>
          </div>
          <a href="${href}" class="btn btn--white btn--lg">${etiket}</a>
        </div>`;
const emin = () => bant(A('Emin değil misiniz? Bize gösterin.'), A('Uzman ekibimiz sorunu tespit etsin, size net bilgi versin.'), TEL, A('Hemen Arayın'));
const sss = (liste) => `
    <section class="section section--faq">
      <div class="container">
        <header class="section__head reveal">
          <p class="kicker">${A('Sık Sorulan Sorular')}</p>
          <h2 class="title">${A('Merak')} <span class="red">${A('ettikleriniz')}</span></h2>
        </header>
        <div class="hfaq reveal">
${liste.map(([q, a]) => `          <details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('\n')}
        </div>
      </div>
    </section>`;
// Soru-cevap: şemada ham metin, sayfada kaçışlı metin kullanılır
const S = (tr, en, de, ru) => { T(tr[0], en[0], de[0], ru[0]); T(tr[1], en[1], de[1], ru[1]); return tr; };
const ANA_SSS = {
  nerede: ['Koru Oto nerede?', 'Koru Oto, Antalya Kepez\'de Yeşil Antalya Sanayi Sitesi 3189 Sokak 1. Blok No:17 adresinde, Hazar Petrol\'ün arkasındadır. Google Haritalar\'da "Koru Oto" yazarak yol tarifi alabilirsiniz.'],
  saat: ['Çalışma saatleriniz nedir?', 'Pazartesi–Cumartesi 08:00–18:00 arası açığız. Pazar günü kapalıyız.'],
  randevu: ['Randevu almam gerekiyor mu?', 'Lastik değişimi gibi kısa işlemler çoğu zaman beklemeden yapılır. Periyodik bakım ve mekanik arızalar için önceden aramanız, parçanın hazır olmasını sağlar. Servis hattı: 0538 358 66 36. Lastik hattı ve WhatsApp: 0505 028 07 70.'],
  bakim: ['Periyodik bakım kaç kilometrede bir yapılır?', 'Üreticilerin büyük kısmı 10.000–15.000 km aralığında veya en geç yılda bir bakım önerir; hangisi önce dolarsa o esas alınır. Kesin aralık aracınızın kullanım kılavuzunda yazar.'],
};
for (const [q, a] of Object.values(ANA_SSS)) { A(q); A(a); }

const mobil = S(
  ['Yerinde lastik değişimi yapıyor musunuz?', 'Hayır, yerinde lastik hizmetimiz yok. Lastik satışı, montajı ve tamiri Kepez\'deki servisimizde yapılır. Lastiğiniz yolda patladıysa güvenli bir yere çekin, stepneyi takarak veya yol yardımıyla servise ulaşabilirsiniz.'],
  ['Do you change tyres on site?', 'No, we do not offer a mobile tyre service. Tyre sales, fitting and repairs are done at our workshop in Kepez. If you get a flat on the road, pull over somewhere safe and reach us with your spare wheel or roadside assistance.'],
  ['Wechseln Sie Reifen auch vor Ort?', 'Nein, einen mobilen Reifenservice bieten wir nicht an. Verkauf, Montage und Reparatur erfolgen in unserer Werkstatt in Kepez. Bei einer Panne halten Sie an einer sicheren Stelle und kommen mit dem Ersatzrad oder per Pannenhilfe zu uns.'],
  ['Есть ли у вас выездной шиномонтаж?', 'Нет, выездного шиномонтажа у нас нет. Продажа, монтаж и ремонт шин выполняются в нашем сервисе в Кепезе. Если колесо пробито в дороге, остановитесь в безопасном месте и доберитесь до нас на запаске или с помощью эвакуатора.']
);

// ================= HİZMETLER =================
const hizmetSss = [
  S(['İşlemden önce fiyat öğrenebilir miyim?', 'Yağ, balata veya lastik değişimi gibi standart işlemlerde fiyat, aracın modeli bilindiğinde önceden söylenebilir. Mekanik arızalarda önce kontrol yapılır, ardından yapılacak işlem ve maliyeti anlatılır.'],
    ['Can I get a price before the work starts?', 'For standard jobs such as oil, brake pads or tyres we can tell you the price in advance once we know the car model. For mechanical faults we inspect the car first, then explain the work and its cost.'],
    ['Erfahre ich den Preis vor Beginn der Arbeit?', 'Bei Standardarbeiten wie Öl-, Bremsbelag- oder Reifenwechsel können wir den Preis nennen, sobald wir das Fahrzeugmodell kennen. Bei mechanischen Defekten prüfen wir zuerst das Auto und erklären dann Arbeit und Kosten.'],
    ['Можно ли узнать цену до начала работ?', 'Стоимость стандартных работ, таких как замена масла, колодок или шин, можно назвать заранее, если известна модель авто. При механических неисправностях мы сначала проводим осмотр, затем объясняем объём работ и их стоимость.']),
  ANA_SSS.bakim, ANA_SSS.randevu, mobil,
];
const hizmetler = {
  slug: 'hizmetler', ad: 'Hizmetler', tur: 'CollectionPage', gorsel: '/assets/img/dukkan.jpg', sss: hizmetSss,
  meta: {
    tr: ['Oto Servis Hizmetleri: Lastik, Bakım, Tamir | Koru Oto', "Koru Oto hizmetleri: lastik ve jant, rot balans, periyodik bakım, yağ, triger, debriyaj, fren, ön takım, amortisör ve klima. Kepez/Antalya'da tek çatı altında."],
    en: ['Car Services: Tyres, Maintenance, Repairs | Koru Oto', 'Koru Oto services in Kepez, Antalya: tyres and rims, wheel alignment, maintenance, oil, timing belt, clutch, brakes, suspension, shock absorbers and A/C.'],
    de: ['Kfz-Leistungen: Reifen, Wartung, Reparatur | Koru Oto', 'Leistungen von Koru Oto in Kepez, Antalya: Reifen und Felgen, Achsvermessung, Inspektion, Öl, Zahnriemen, Kupplung, Bremsen, Fahrwerk, Stoßdämpfer und Klima.'],
    ru: ['Услуги автосервиса: шины, ТО, ремонт | Koru Oto', 'Услуги Koru Oto в Кепезе, Анталья: шины и диски, развал-схождение, ТО, масло, ГРМ, сцепление, тормоза, подвеска, амортизаторы и кондиционер.'],
  },
  govde: `${ust({
    ad: A('Hizmetler'), kicker: T('Hizmetlerimiz', 'Our Services', 'Unsere Leistungen', 'Наши услуги'),
    h1: `${A("Koru Oto'da")} <span class="red shiny">${A('Yok Yok!')}</span>`,
    lead: T('Lastikten klimaya, periyodik bakımdan debriyaja kadar yaptığımız işlerin tamamı bu sayfada. Her başlıkta, Otomotiv Teknikeri İbrahim Koru\'nun hazırladığı ayrıntılı rehbere ulaşabilirsiniz.', 'Everything we do is on this page, from tyres to A/C and from routine maintenance to clutches. Each topic links to a detailed guide by automotive technician İbrahim Koru.', 'Auf dieser Seite finden Sie alle unsere Arbeiten, von Reifen bis Klima und von der Inspektion bis zur Kupplung. Zu jedem Thema gibt es einen ausführlichen Ratgeber von Kfz-Techniker İbrahim Koru.', 'На этой странице собраны все наши работы: от шин до кондиционера, от планового ТО до сцепления. По каждой теме есть подробное руководство автотехника Ибрагима Кору.'),
    dugme: araDugme + waDugme('Merhaba Koru Oto, aracım için randevu almak istiyorum.'),
  })}
    <section class="section">
      <div class="container">${baslik(T('Lastik & Jant', 'Tyres & Rims', 'Reifen & Felgen', 'Шины и диски'), `${T('Yola basan', 'Everything that', 'Alles, was', 'Всё, что')} <span class="red">${T('her şey.', 'meets the road.', 'die Straße berührt.', 'касается дороги.')}</span>`)}
        <div class="services">${[
    kart('lastik', A('Lastik Satışı ve Montaj'), A('Yaz, kış ve dört mevsim lastik seçenekleri; hızlı ve hassas montaj.'), '/blog/antalya-lastikci/'),
    kart('rot', A('Rot – Balans'), A('Direksiyon titremesi ve çekme sorunlarına karşı hassas ayar.'), '/blog/antalya-rot-balans/'),
    kart('tamir', A('Lastik Tamiri'), T('Sırt bölgesindeki patlak ve hava kaçaklarının onarımı.', 'Repair of punctures and air leaks in the tread area.', 'Reparatur von Löchern und Luftverlust im Laufflächenbereich.', 'Ремонт проколов и утечек воздуха в зоне протектора.'), '/blog/antalya-lastikci/'),
    kart('jant', A('Jant Doğrultma'), T('Çukur ve kaldırım darbesiyle eğilen jantların düzeltilmesi.', 'Straightening rims bent by potholes and kerbs.', 'Richten von Felgen, die durch Schlaglöcher oder Bordsteine verbogen sind.', 'Правка дисков, погнутых ямами и бордюрами.'), '/blog/antalya-jant-dogrultma/'),
  ].join('')}
        </div>
      </div>
    </section>

    <section class="section section--devam">
      <div class="container">${baslik(T('Motor & Aktarma', 'Engine & Transmission', 'Motor & Antrieb', 'Двигатель и трансмиссия'), `${T('Zamanında bakım,', 'Timely maintenance,', 'Rechtzeitige Wartung,', 'Вовремя сделанное ТО —')} <span class="red">${T('uzun ömür.', 'longer life.', 'langes Leben.', 'долгая жизнь.')}</span>`)}
        <div class="services">${[
    kart('bakim', T('Periyodik Bakım', 'Routine Maintenance', 'Inspektion', 'Плановое ТО'), T('Yağ, filtre ve genel kontroller; üreticinin önerdiği aralıklarla.', 'Oil, filters and general checks at the intervals the manufacturer recommends.', 'Öl, Filter und allgemeine Prüfungen in den vom Hersteller empfohlenen Intervallen.', 'Масло, фильтры и общая проверка с интервалами, рекомендованными производителем.'), '/blog/antalya-periyodik-bakim/'),
    kart('yag', A('Yağ Değişimi'), A('Shell, Castrol, Mobil 1, TotalEnergies, Liqui Moly gibi dünya markaları.'), '/blog/antalya-yag-degisimi/'),
    kart('triger', T('Triger Değişimi', 'Timing Belt', 'Zahnriemen', 'Замена ГРМ'), T('Kopması motora ağır hasar verebilen triger setinin zamanında yenilenmesi.', 'Timely replacement of the timing kit, whose failure can badly damage the engine.', 'Rechtzeitiger Wechsel des Zahnriemensatzes, dessen Riss den Motor schwer beschädigen kann.', 'Своевременная замена комплекта ГРМ, обрыв которого может серьёзно повредить двигатель.'), '/blog/antalya-triger-degisimi/'),
    kart('debriyaj', T('Baskı Balata', 'Clutch', 'Kupplung', 'Сцепление'), T('Kaçıran, sertleşen veya titreyen debriyajda set değişimi.', 'Clutch kit replacement when it slips, stiffens or judders.', 'Wechsel des Kupplungssatzes bei Rutschen, Schwergängigkeit oder Rupfen.', 'Замена комплекта сцепления при пробуксовке, тугом ходе или рывках.'), '/blog/antalya-baski-balata/'),
  ].join('')}
        </div>
      </div>
    </section>

    <section class="section section--devam">
      <div class="container">${baslik(T('Güvenlik & Konfor', 'Safety & Comfort', 'Sicherheit & Komfort', 'Безопасность и комфорт'), `${T('Dengeli yol,', 'A steady ride,', 'Stabil fahren,', 'Устойчивый ход,')} <span class="red">${T('güvenli duruş.', 'a safe stop.', 'sicher bremsen.', 'надёжная остановка.')}</span>`)}
        <div class="services">${[
    kart('fren', A('Fren Balata Değişimi'), A('Disk ve balata kontrolü, güvenli frenleme için kaliteli parça.'), '/blog/antalya-fren-balata/'),
    kart('ontakim', A('Ön Takım Değişimi'), T('Rotil, rot başı, salıncak ve z rot kontrolü ve değişimi.', 'Checking and replacing ball joints, tie-rod ends, control arms and stabiliser links.', 'Prüfung und Wechsel von Traggelenken, Spurstangenköpfen, Querlenkern und Koppelstangen.', 'Проверка и замена шаровых опор, рулевых наконечников, рычагов и стоек стабилизатора.'), '/blog/antalya-on-takim/'),
    kart('amortisor', T('Amortisör Değişimi', 'Shock Absorbers', 'Stoßdämpfer', 'Замена амортизаторов'), T('Yaylanan, yağ kaçıran veya ses yapan amortisörlerin yenilenmesi.', 'Replacing shock absorbers that bounce, leak or knock.', 'Austausch von Stoßdämpfern, die nachschwingen, lecken oder klopfen.', 'Замена амортизаторов, которые раскачиваются, текут или стучат.'), '/blog/antalya-amortisor/'),
    kart('klima', A('Klima Bakımı'), T('Gaz dolumu, polen filtresi ve ozon ile dezenfeksiyon.', 'Gas refill, cabin filter and ozone disinfection.', 'Befüllung, Innenraumfilter und Ozon-Desinfektion.', 'Заправка, салонный фильтр и озонирование.'), '/klima/', T('Klima sayfasına git →', 'Go to the A/C page →', 'Zur Klimaseite →', 'На страницу кондиционера →')),
  ].join('')}
        </div>
        <div class="extras reveal">
          <span class="extras__label">${A('Ayrıca:')}</span>
          <span class="chip">${A('Silecek Değişimi')}</span>
          <span class="chip">${A('Polen Filtresi')}</span>
          <span class="chip">${A('Ozon Dezenfeksiyon')}</span>
        </div>
      </div>
    </section>

    <section class="section section--devam">
      <div class="container duo">
        <article class="feature spotlight spotlight--light reveal">
          <div class="feature__media">${img('parca', 1254, 1254, A('Salıncak, rot başı ve fren balata yedek parçaları'))}</div>
          <div class="feature__body">
            <p class="kicker">${A('Mekanik Servis')}</p>
            <h2 class="title title--sm">${T('Önce teşhis,', 'Diagnosis first,', 'Erst die Diagnose,', 'Сначала диагностика,')} <span class="red">${T('sonra parça.', 'parts second.', 'dann das Teil.', 'потом запчасть.')}</span></h2>
            <p>${T('Ses, titreme veya performans kaybının nedenini bulmadan parça değiştirmek, hem zamanınızı hem bütçenizi yorar. Aracı kontrol eder, bulduğumuzu size anlatırız.', 'Replacing parts before finding the cause of a noise, vibration or loss of power wastes your time and money. We inspect the car and explain what we find.', 'Teile zu tauschen, bevor die Ursache von Geräusch, Vibration oder Leistungsverlust gefunden ist, kostet Zeit und Geld. Wir prüfen das Auto und erklären Ihnen den Befund.', 'Менять детали, не найдя причину шума, вибрации или потери мощности, — пустая трата времени и денег. Мы осматриваем автомобиль и объясняем, что обнаружили.')}</p>
            <a href="/blog/antalya-oto-tamir/" class="btn btn--red">${T('Oto tamir rehberi', 'Car repair guide', 'Reparatur-Ratgeber', 'Руководство по ремонту')}</a>
          </div>
        </article>
        <article class="feature spotlight spotlight--light reveal">
          <div class="feature__media">${img('muayene', 960, 719, T('Muayene öncesi kontrol edilen araçta direksiyon ve gösterge paneli', 'Steering wheel and dashboard of a car being checked before inspection', 'Lenkrad und Armaturenbrett eines Autos vor der Hauptuntersuchung', 'Руль и приборная панель автомобиля перед техосмотром'), false)}</div>
          <div class="feature__body">
            <p class="kicker">${A('Muayene (TÜV) Hazırlık')}</p>
            <h2 class="title title--sm">${T('Muayeneye', 'Go to your inspection', 'Zur Hauptuntersuchung', 'На техосмотр —')} <span class="red">${T('hazır gidin.', 'prepared.', 'gut vorbereitet.', 'подготовленными.')}</span></h2>
            <p>${T('Fren, lastik, ön takım ve aydınlatma gibi muayenede sık takılan noktaları randevudan önce kontrol ederiz. Eksik çıkarsa gidermek için zamanınız olur.', 'We check common failure points such as brakes, tyres, suspension and lights before your appointment, so you have time to fix anything that turns up.', 'Vor dem Termin prüfen wir häufige Mängel an Bremsen, Reifen, Fahrwerk und Beleuchtung. So bleibt Zeit, sie zu beheben.', 'До визита мы проверяем частые причины отказа: тормоза, шины, подвеску и освещение. Если что-то найдётся, останется время это исправить.')}</p>
            <a href="/blog/antalya-muayene-oncesi-kontrol/" class="btn btn--red">${T('Muayene kontrol listesi', 'Inspection checklist', 'Checkliste Hauptuntersuchung', 'Чек-лист техосмотра')}</a>
          </div>
        </article>
      </div>
    </section>

    <section class="section section--dark">
      <div class="container">${baslik(T('Nasıl Çalışıyoruz', 'How We Work', 'So arbeiten wir', 'Как мы работаем'), `${T('Dört adımda', 'Clear service', 'Klarer Service', 'Понятный сервис')} <span class="red">${T('net hizmet.', 'in four steps.', 'in vier Schritten.', 'за четыре шага.')}</span>`)}
        <ol class="steps steps--red">${[
    adim(1, T('Arayın veya yazın', 'Call or message', 'Anrufen oder schreiben', 'Позвоните или напишите'), T('Aracın modelini, yılını ve şikâyetinizi söyleyin.', 'Tell us the model, the year and the problem.', 'Nennen Sie Modell, Baujahr und das Problem.', 'Назовите модель, год и проблему.')),
    adim(2, T('Aracı görelim', 'Let us see the car', 'Wir sehen uns das Auto an', 'Мы осмотрим авто'), T('Şikâyetin kaynağını araç üzerinde kontrol edelim.', 'We check the source of the problem on the car.', 'Wir prüfen die Ursache direkt am Fahrzeug.', 'Проверим источник проблемы на самом автомобиле.')),
    adim(3, T('Önce bilgi alın', 'Get the facts first', 'Erst die Auskunft', 'Сначала информация'), A('Yapılacak işlemi önceden anlatırız.')),
    adim(4, T('Yola devam edin', 'Back on the road', 'Weiterfahren', 'Снова в путь'), T('Kaliteli parça ve doğru montajla işi tamamlayalım.', 'We finish the job with quality parts and correct fitting.', 'Wir erledigen die Arbeit mit Qualitätsteilen und fachgerechter Montage.', 'Выполним работу с качественными деталями и правильным монтажом.')),
  ].join('')}
        </ol>${emin()}
      </div>
    </section>
${sss(hizmetSss)}`,
};

// ================= KLİMA =================
const klimaSss = [
  S(['Klima gazı her yıl doldurulmalı mı?', 'Hayır. Klima kapalı devre çalışır, gaz yakıt gibi tüketilmez. Gaz kısa sürede tekrar azalıyorsa sistemde kaçak vardır; dolumdan önce kaçağın bulunup giderilmesi gerekir.'],
    ['Does the A/C gas need refilling every year?', 'No. The A/C is a closed system and does not use up gas like fuel. If the level drops again soon, there is a leak that must be found and fixed before refilling.'],
    ['Muss das Kältemittel jedes Jahr aufgefüllt werden?', 'Nein. Die Klimaanlage ist ein geschlossener Kreislauf und verbraucht kein Kältemittel wie Kraftstoff. Sinkt der Stand bald wieder, gibt es ein Leck, das vor dem Befüllen behoben werden muss.'],
    ['Нужно ли заправлять кондиционер каждый год?', 'Нет. Система замкнута, и газ не расходуется, как топливо. Если его уровень вскоре снова падает, есть утечка, которую нужно найти и устранить до заправки.']),
  S(['Gaz dolumu ne kadar sürer?', 'Kaçak yoksa işlem genellikle 30 dakika ile 1 saat arasında tamamlanır. Kaçak aranması veya parça değişmesi gerekirse süre uzar.'],
    ['How long does a refill take?', 'If there is no leak, it usually takes between 30 minutes and 1 hour. Finding a leak or replacing a part takes longer.'],
    ['Wie lange dauert die Befüllung?', 'Ohne Leck dauert es meist 30 Minuten bis 1 Stunde. Lecksuche oder Teiletausch dauern länger.'],
    ['Сколько длится заправка?', 'Если утечки нет, обычно от 30 минут до 1 часа. Поиск утечки или замена детали занимают больше времени.']),
  S(['Polen filtresi ne zaman değişir?', "Bosch, kabin (polen) filtresinin yılda bir veya her 15.000 km'de bir değiştirilmesini öneriyor. Tozlu yollarda kullanılan araçlarda daha erken değişim gerekebilir; aracınızın kılavuzundaki aralık önceliklidir."],
    ['When should the cabin filter be replaced?', "Bosch recommends replacing the cabin filter once a year or every 15,000 km. Cars used on dusty roads may need it sooner; the interval in your owner's manual takes priority."],
    ['Wann wird der Innenraumfilter gewechselt?', 'Bosch empfiehlt den Wechsel einmal im Jahr oder alle 15.000 km. Auf staubigen Straßen kann er früher nötig sein; das Intervall in Ihrer Betriebsanleitung hat Vorrang.'],
    ['Когда менять салонный фильтр?', 'Bosch рекомендует менять салонный фильтр раз в год или каждые 15 000 км. На пыльных дорогах это может понадобиться раньше; приоритет имеет интервал из руководства к вашему авто.']),
];
const klima = {
  slug: 'klima', ad: 'Klima', tur: 'WebPage', gorsel: '/assets/img/klima.jpg', sss: klimaSss,
  sema: [{ '@type': 'Service', name: 'Oto Klima Bakımı ve Gaz Dolumu', serviceType: 'Oto klima bakımı', description: 'Klima gaz dolumu, polen filtresi değişimi ve ozon ile dezenfeksiyon', provider: { '@id': BIZ_ID() }, areaServed: { '@type': 'City', name: 'Antalya' }, url: 'https://koruoto.com/klima/' }],
  meta: {
    tr: ['Oto Klima Bakımı ve Gaz Dolumu Kepez/Antalya | Koru Oto', "Kepez'de oto klima bakımı: basınç ve kaçak kontrolü, gaz dolumu, polen filtresi değişimi, ozon ile dezenfeksiyon. Klimanız soğutmuyorsa 0538 358 66 36."],
    en: ['Car A/C Service and Gas Refill in Kepez | Koru Oto', 'Car A/C service in Kepez, Antalya: pressure and leak check, gas refill, cabin filter replacement and ozone disinfection. Call 0538 358 66 36.'],
    de: ['Klimaservice und Befüllung in Kepez/Antalya | Koru Oto', 'Klimaservice in Kepez, Antalya: Druck- und Leckprüfung, Befüllung, Innenraumfilter und Ozon-Desinfektion. Telefon: 0538 358 66 36.'],
    ru: ['Заправка и обслуживание автокондиционера | Koru Oto', 'Автокондиционеры в Кепезе, Анталья: проверка давления и утечек, заправка, замена салонного фильтра и озонирование. Телефон: 0538 358 66 36.'],
  },
  govde: `${ust({
    buz: true, ad: A('Klima'), kicker: A('Klima Bakımı'),
    h1: `${A('Serin, temiz ve')} <span class="ice">${A('kokusuz')}</span> ${A('bir kabin.')}`,
    lead: T('Soğutmayan klimaya hemen gaz basmak çoğu zaman sorunu çözmez. Önce nedeni bulur, sonra gereken işlemi yaparız.', 'Topping up gas right away rarely fixes an A/C that does not cool. We find the cause first, then do what is needed.', 'Sofort Kältemittel nachzufüllen löst das Problem meist nicht. Wir finden zuerst die Ursache und erledigen dann das Nötige.', 'Просто долить газ чаще всего недостаточно. Сначала мы находим причину, затем делаем то, что нужно.'),
    dugme: `<a href="${TEL}" class="btn btn--red btn--lg">${kucuk.tel}${A('Servisi Ara')}</a><a href="${wa('Merhaba, klima bakımı için bilgi almak istiyorum.')}" ${dis} class="btn btn--glass btn--lg">${A('Klima Bakımı İçin Yazın')}</a>`,
  })}
    <section class="section section--ice">
      <div class="container split">
        <div class="split__media reveal">${img('klima', 1254, 1254, A('Koru Oto klima bakımı: gaz dolumu, filtre değişimi ve ozon dezenfeksiyon'))}</div>
        <div class="split__text">
          <p class="kicker kicker--ice reveal">${T('Üç Adımlı Bakım', 'Three-Step Service', 'Service in drei Schritten', 'Обслуживание в три шага')}</p>
          <h2 class="title title--sm reveal">${T('Klimanıza', 'What we do', 'Was wir für', 'Что мы делаем')} <span class="ice">${T('ne yapıyoruz?', 'for your A/C', 'Ihre Klima tun', 'с кондиционером')}</span></h2>
          <ol class="steps">${[
    adim(1, A('Klima Gaz Dolumu'), T('Basınç ölçülür, kaçak olup olmadığına bakılır. Dolum, aracın etiketinde yazan gaz tipi ve miktarına göre yapılır.', 'We measure the pressure and look for leaks. The refill follows the gas type and amount on the label in your car.', 'Wir messen den Druck und suchen nach Lecks. Befüllt wird nach Kältemitteltyp und Menge laut Fahrzeugetikett.', 'Измеряем давление и проверяем утечки. Заправляем по типу и количеству газа, указанным на табличке автомобиля.'), 'spotlight spotlight--ice'),
    adim(2, A('Klima Filtresi Değişimi'), T('Tıkalı polen filtresi hava akışını düşürür ve kokuyu artırır. Yenisi takıldığında üfleme gücü geri gelir.', 'A clogged cabin filter cuts airflow and adds to odours. A new one brings the airflow back.', 'Ein verstopfter Innenraumfilter mindert den Luftstrom und verstärkt Gerüche. Ein neuer bringt die Luftleistung zurück.', 'Забитый салонный фильтр снижает поток воздуха и усиливает запах. С новым обдув восстанавливается.'), 'spotlight spotlight--ice'),
    adim(3, A('Ozon ile Dezenfeksiyon'), T('Kabindeki ve hava kanallarındaki kokuya karşı uygulanır; ardından araç iyice havalandırılır.', 'Used against odours in the cabin and air ducts; the car is then aired thoroughly.', 'Gegen Gerüche im Innenraum und in den Luftkanälen; danach wird das Auto gründlich gelüftet.', 'Применяется против запахов в салоне и воздуховодах, после чего автомобиль тщательно проветривают.'), 'spotlight spotlight--ice'),
  ].join('')}
          </ol>
        </div>
      </div>
    </section>

    <section class="section section--dark">
      <div class="container">${baslik(T('Klimanız Ne Söylüyor?', 'What Is Your A/C Saying?', 'Was sagt Ihre Klima?', 'О чём говорит кондиционер?'), `${T('Her soğutmama', 'Poor cooling is not', 'Schwache Kühlung heißt', 'Плохо холодит —')} <span class="red">${T('gaz bitti demek değil.', 'always low gas.', 'nicht immer Gasmangel.', 'не всегда мало газа.')}</span>`)}
        <div class="symptoms">${[
    belirti(T('Soğutma yavaş yavaş zayıfladı…', 'Cooling faded slowly…', 'Die Kühlung ließ langsam nach…', 'Охлаждение постепенно слабеет…'), T('Sistemde yavaş bir kaçak olabilir. Basınç ölçümü yapılmadan gaz eklemek kaçağı gizler.', 'There may be a slow leak. Adding gas without measuring the pressure hides it.', 'Möglicherweise gibt es ein kleines Leck. Nachfüllen ohne Druckmessung verdeckt es.', 'Возможна медленная утечка. Доливка без измерения давления лишь скрывает её.'), T('Basınç · Kaçak kontrolü', 'Pressure · Leak check', 'Druck · Leckprüfung', 'Давление · Утечка')),
    belirti(T('Hava soğuk ama az geliyor…', 'The air is cold but weak…', 'Die Luft ist kalt, aber schwach…', 'Воздух холодный, но слабый…'), T('Çoğunlukla polen filtresi tıkanmıştır. Çözümü en kolay klima şikâyetidir.', 'Usually the cabin filter is clogged. This is the easiest A/C problem to solve.', 'Meist ist der Innenraumfilter verstopft. Das ist am einfachsten zu beheben.', 'Чаще всего забит салонный фильтр. Это самая простая проблема.'), A('Polen Filtresi')),
    belirti(T('Dururken soğutmuyor…', 'No cooling when stopped…', 'Im Stand kühlt sie nicht…', 'На месте не холодит…'), T('Hareket hâlinde düzeliyorsa fan veya kirli kondenser akla gelir.', 'If it improves while driving, suspect the fan or a dirty condenser.', 'Wird es beim Fahren besser, liegt es oft am Lüfter oder am verschmutzten Kondensator.', 'Если в движении становится лучше, возможны вентилятор или грязный конденсатор.'), T('Fan · Kondenser', 'Fan · Condenser', 'Lüfter · Kondensator', 'Вентилятор · Конденсатор')),
    belirti(T('İlk açılışta kötü koku…', 'A bad smell at start-up…', 'Schlechter Geruch beim Einschalten…', 'Неприятный запах при включении…'), T('Nemli kalan petekte bakteri ve küf oluşur. Filtre değişimi ve ozon birlikte düşünülmelidir.', 'Bacteria and mould grow on the damp evaporator. Consider a new filter and ozone together.', 'Am feuchten Verdampfer bilden sich Bakterien und Schimmel. Filterwechsel und Ozon gehören zusammen.', 'На влажном испарителе растут бактерии и плесень. Замену фильтра и озонирование лучше делать вместе.'), T('Filtre · Ozon', 'Filter · Ozone', 'Filter · Ozon', 'Фильтр · Озон')),
  ].join('')}
        </div>${bant(T('En doğru zaman: mart – mayıs', 'The best time: March – May', 'Die beste Zeit: März – Mai', 'Лучшее время: март – май'), T('Sıcaklar başlamadan yaptırılan kontrol, Antalya yazında yolda kalan bir klimadan korur.', 'A check before the heat arrives helps you avoid A/C trouble in the Antalya summer.', 'Eine Prüfung vor der Hitze beugt Klimaproblemen im Sommer in Antalya vor.', 'Проверка до наступления жары поможет избежать проблем с кондиционером летом в Анталье.'), TEL, A('Hemen Arayın'))}
        <div class="section__cta reveal"><a href="/blog/antalya-oto-klima/" class="btn btn--outline">${T('Ayrıntılı klima rehberini okuyun', 'Read the detailed A/C guide (Turkish)', 'Ausführlicher Klima-Ratgeber (Türkisch)', 'Подробное руководство (на турецком)')}</a></div>
      </div>
    </section>
${sss(klimaSss)}`,
};
function BIZ_ID() { return 'https://koruoto.com/#isletme'; }

// ================= ARIZA BELİRTİLERİ =================
const arizaSss = [
  S(['Arıza lambası yanarken yola devam edebilir miyim?', 'Kırmızı uyarılarda güvenli bir yerde durun ve motoru kapatın. Sarı uyarılarda genellikle dikkatli şekilde servise ulaşılabilir; ancak motor arıza lambası yanıp sönüyorsa yola devam etmeyin.'],
    ['Can I keep driving with a warning light on?', 'If the light is red, stop somewhere safe and switch off the engine. With a yellow light you can usually drive carefully to a workshop, but do not continue if the engine light is flashing.'],
    ['Darf ich mit leuchtender Warnlampe weiterfahren?', 'Bei Rot halten Sie an einer sicheren Stelle und stellen den Motor ab. Bei Gelb können Sie meist vorsichtig zur Werkstatt fahren; blinkt die Motorkontrollleuchte, fahren Sie nicht weiter.'],
    ['Можно ли ехать с горящей лампой неисправности?', 'При красной лампе остановитесь в безопасном месте и заглушите двигатель. При жёлтой обычно можно осторожно доехать до сервиса, но если лампа двигателя мигает, не продолжайте движение.']),
  S(['Direksiyon titremesi rottan mı balanstan mı olur?', 'Belirli bir hızda başlayan titreme çoğunlukla balanstan, aracın sürekli bir yana çekmesi ise rot ayarından kaynaklanır. Titreme yalnızca frende oluyorsa disklere bakılmalıdır.'],
    ['Is steering vibration caused by alignment or balancing?', 'Vibration that starts at a certain speed is usually a balancing issue, while constant pulling to one side points to alignment. If it only shakes under braking, check the discs.'],
    ['Kommt Lenkradzittern von der Spur oder der Unwucht?', 'Zittern ab einer bestimmten Geschwindigkeit deutet meist auf Unwucht hin, ständiges Ziehen zu einer Seite auf die Spur. Zittert es nur beim Bremsen, sollten die Scheiben geprüft werden.'],
    ['Вибрация руля — это развал или балансировка?', 'Вибрация на определённой скорости чаще связана с балансировкой, а постоянный увод в сторону — с развал-схождением. Если руль бьёт только при торможении, проверьте диски.']),
  S(['Servise gelmeden önce neye dikkat etmeliyim?', 'Belirtinin ne zaman ortaya çıktığını not edin: hangi hızda, soğukken mi sıcakken mi, frende mi dönüşte mi? Güvenliyse kısa bir ses veya video kaydı da teşhisi kolaylaştırır; kaydı sürüş sırasında siz çekmeyin.'],
    ['What should I note before coming in?', 'Note when the symptom appears: at what speed, cold or warm, when braking or turning? A short audio or video clip also helps, if it is safe; do not record while you are driving.'],
    ['Worauf sollte ich vor dem Besuch achten?', 'Notieren Sie, wann das Symptom auftritt: bei welcher Geschwindigkeit, kalt oder warm, beim Bremsen oder Lenken? Eine kurze Ton- oder Videoaufnahme hilft ebenfalls, wenn es sicher ist; filmen Sie nicht selbst während der Fahrt.'],
    ['Что отметить перед визитом в сервис?', 'Запомните, когда проявляется симптом: на какой скорости, на холодную или горячую, при торможении или в повороте. Поможет и короткая аудио- или видеозапись, если это безопасно; не снимайте сами за рулём.']),
];
const ariza = {
  slug: 'ariza-belirtileri', ad: 'Arıza Belirtileri', tur: 'WebPage', gorsel: '/assets/img/belirtiler.jpg', sss: arizaSss,
  meta: {
    tr: ['Araç Arıza Belirtileri: Ses, Titreme, Uyarı | Koru Oto', 'Direksiyon titremesi, fren sesi, aracın çekmesi, debriyaj kaçırması ve uyarı lambaları ne anlatır? Belirtiye göre olası nedenler ve yapmanız gerekenler.'],
    en: ['Car Warning Signs: Noises, Vibration, Lights | Koru Oto', 'What do steering vibration, brake noise, pulling, a slipping clutch and warning lights mean? Likely causes by symptom and what to do next.'],
    de: ['Warnzeichen am Auto: Geräusche, Lampen | Koru Oto', 'Was bedeuten Lenkradzittern, Bremsgeräusche, Ziehen, rutschende Kupplung und Warnlampen? Mögliche Ursachen und was zu tun ist.'],
    ru: ['Признаки неисправности авто: шум, вибрация | Koru Oto', 'О чём говорят вибрация руля, шум тормозов, увод в сторону, пробуксовка сцепления и лампы на панели? Возможные причины и что делать.'],
  },
  govde: `${ust({
    ad: A('Arıza Belirtileri'), kicker: A('Arıza Belirtileri'),
    h1: `${A('Aracınız konuşamaz,')} <span class="red script">${A('ama size çok şey anlatır.')}</span>`,
    lead: T('Ses, titreme, koku ve uyarı lambaları aracın dilidir. Aşağıdaki işaretler ön fikir verir; kesin teşhis için aracın kontrol edilmesi gerekir.', 'Noises, vibrations, smells and warning lights are how a car speaks. The signs below give you a first idea; a firm diagnosis needs an inspection.', 'Geräusche, Vibrationen, Gerüche und Warnlampen sind die Sprache des Autos. Die folgenden Zeichen geben eine erste Orientierung; für eine sichere Diagnose muss das Auto geprüft werden.', 'Шумы, вибрации, запахи и лампы на панели — это язык автомобиля. Признаки ниже дают первое представление; для точного диагноза нужен осмотр.'),
    dugme: araDugme + waDugme('Merhaba Koru Oto, aracımda bir arıza belirtisi var. Bilgi almak istiyorum.'),
  })}
    <section class="section section--dark">
      <div class="container">${baslik(T('Direksiyon, Fren ve Lastik', 'Steering, Brakes and Tyres', 'Lenkung, Bremsen und Reifen', 'Руль, тормоза и шины'), `${T('Yolda', 'What you feel', 'Was Sie beim', 'Что вы чувствуете')} <span class="red">${T('hissettikleriniz.', 'on the road.', 'Fahren spüren.', 'на дороге.')}</span>`)}
        <div class="symptoms">${[
    belirti(A('Direksiyonda titreme…'), A('Genellikle balans bozukluğu veya ön takım sorununa işaret eder.'), A('Rot – Balans · Ön Takım')),
    belirti(A('Fren yaparken gelen ses…'), A('Balatalar bitmiş ya da diskler aşınmış olabilir. Güvenliğiniz için ertelemeyin.'), A('Fren Balata · Disk')),
    belirti(A('Lastikte düzensiz aşınma…'), A('Rot ayarı bozuk ya da lastik basıncı yanlış olabilir; lastik ömrünü kısaltır.'), A('Rot Ayarı · Lastik')),
    belirti(A('Aracın sağa veya sola çekmesi…'), A('Rot ayarı, lastik ya da süspansiyon kaynaklı olabilir. Kısa bir kontrol yeterli.'), A('Rot Ayarı · Süspansiyon')),
    belirti(T('Çukurda tak tak sesi…', 'Knocking over potholes…', 'Klopfen bei Schlaglöchern…', 'Стук на ямах…'), T('Rotil, rot başı, salıncak burcu veya amortisörde boşluk olabilir.', 'There may be play in a ball joint, tie-rod end, control arm bush or shock absorber.', 'Möglich ist Spiel an Traggelenk, Spurstangenkopf, Querlenkerbuchse oder Stoßdämpfer.', 'Возможен люфт шаровой, рулевого наконечника, сайлентблока рычага или амортизатора.'), T('Ön Takım · Amortisör', 'Suspension · Shocks', 'Fahrwerk · Dämpfer', 'Подвеска · Амортизатор')),
    belirti(T('Kasisten sonra yaylanma…', 'Bouncing after bumps…', 'Nachschwingen nach Bodenwellen…', 'Раскачка после неровностей…'), T('Zayıflamış amortisör, lastiğin yola tutunmasını azaltır ve fren mesafesini uzatır.', 'Weak shock absorbers reduce tyre grip and lengthen the braking distance.', 'Schwache Stoßdämpfer mindern die Haftung und verlängern den Bremsweg.', 'Слабый амортизатор ухудшает сцепление шины с дорогой и удлиняет тормозной путь.'), A('Amortisör')),
    belirti(T('Devir artıyor, araç hızlanmıyor…', 'Revs rise, speed does not…', 'Drehzahl steigt, Tempo nicht…', 'Обороты растут, а скорость нет…'), T('Manuel vitesli araçta debriyajın kaçırdığını düşündürür.', 'On a manual car this suggests a slipping clutch.', 'Beim Schaltwagen deutet das auf eine rutschende Kupplung hin.', 'На механике это указывает на пробуксовку сцепления.'), T('Baskı Balata', 'Clutch', 'Kupplung', 'Сцепление')),
    belirti(T('Klima soğutmuyor…', 'The A/C does not cool…', 'Die Klima kühlt nicht…', 'Кондиционер не холодит…'), T('Gaz kaçağı, tıkalı polen filtresi veya fan arızası olabilir.', 'It could be a gas leak, a clogged cabin filter or a faulty fan.', 'Möglich sind ein Leck, ein verstopfter Innenraumfilter oder ein defekter Lüfter.', 'Возможны утечка газа, забитый салонный фильтр или неисправность вентилятора.'), A('Klima Bakımı')),
  ].join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">${baslik(T('Uyarı Lambaları', 'Warning Lights', 'Warnlampen', 'Контрольные лампы'), `${T('Lambanın', 'The colour', 'Die Farbe', 'Цвет лампы')} <span class="red">${T('rengine bakın.', 'tells you a lot.', 'sagt viel aus.', 'говорит о многом.')}</span>`)}
        <div class="lamps">
          <article class="lamp reveal">
            <h3>${T('Kırmızı: güvenli yerde durun', 'Red: stop somewhere safe', 'Rot: sicher anhalten', 'Красный: остановитесь в безопасном месте')}</h3>
            <p>${T('Yola devam etmek ağır hasara veya kazaya yol açabilir.', 'Driving on can cause serious damage or an accident.', 'Weiterfahren kann schwere Schäden oder einen Unfall verursachen.', 'Продолжение движения может привести к серьёзной поломке или аварии.')}</p>
            <ul class="ticks">
              <li>${T('Yağ basıncı: motoru hemen kapatın', 'Oil pressure: switch off the engine at once', 'Öldruck: Motor sofort abstellen', 'Давление масла: сразу заглушите двигатель')}</li>
              <li>${T('Hararet: motor soğumadan kapağı açmayın', 'Overheating: do not open the cap until the engine cools', 'Überhitzung: Deckel erst nach dem Abkühlen öffnen', 'Перегрев: не открывайте крышку, пока двигатель не остынет')}</li>
              <li>${T('Fren: el freni kapalıysa kontrol ettirin', 'Brakes: if the handbrake is off, have them checked', 'Bremse: bei gelöster Handbremse prüfen lassen', 'Тормоза: если ручник отпущен, проверьте систему')}</li>
            </ul>
          </article>
          <article class="lamp lamp--sari reveal">
            <h3>${T('Sarı: kısa sürede kontrol', 'Yellow: check it soon', 'Gelb: bald prüfen lassen', 'Жёлтый: проверьте в ближайшее время')}</h3>
            <p>${T('Genellikle dikkatli sürüşle servise ulaşabilirsiniz, ama ertelemeyin.', 'You can usually drive carefully to a workshop, but do not put it off.', 'Meist können Sie vorsichtig zur Werkstatt fahren, aber schieben Sie es nicht auf.', 'Обычно можно осторожно доехать до сервиса, но не откладывайте.')}</p>
            <ul class="ticks">
              <li>${T('Motor arıza lambası: yanıp sönüyorsa durun', 'Engine light: stop if it is flashing', 'Motorkontrollleuchte: bei Blinken anhalten', 'Лампа двигателя: если мигает, остановитесь')}</li>
              <li>${T('Lastik basıncı: dört lastiği de ölçün', 'Tyre pressure: check all four tyres', 'Reifendruck: alle vier Reifen messen', 'Давление в шинах: проверьте все четыре')}</li>
              <li>${T('Balata aşınması: değişim için randevu alın', 'Pad wear: book a replacement', 'Belagverschleiß: Termin zum Wechsel vereinbaren', 'Износ колодок: запишитесь на замену')}</li>
            </ul>
          </article>
        </div>${emin()}
        <div class="section__cta reveal"><a href="/blog/antalya-oto-tamir/" class="btn btn--outline">${T('Belirti ve aciliyet tablosuna bakın', 'See the symptom and urgency table (Turkish)', 'Tabelle: Symptome und Dringlichkeit (Türkisch)', 'Таблица симптомов и срочности (на турецком)')}</a></div>
      </div>
    </section>
${sss(arizaSss)}`,
};

// ================= KAMPANYALAR =================
const foto = (ad, w, h, alt, uzun) => `
          <button class="gallery__item${uzun ? ' gallery__item--tall' : ''} reveal" data-full="/assets/img/${ad}.webp" style="--img:url('/assets/img/${ad}-640.webp')">${img(ad, w, h, alt)}</button>`;
const kampanyalar = {
  slug: 'kampanyalar', ad: 'Kampanyalar', tur: 'WebPage', gorsel: '/assets/img/yag.jpg',
  meta: {
    tr: ['Kampanyalar ve Duyurular: Lastik, Bakım | Koru Oto Kepez', "Koru Oto kampanya ve duyuruları Instagram'da. Güncel lastik, yağ değişimi ve klima bakımı fırsatlarını sormak için WhatsApp'tan yazın. Kepez / Antalya."],
    en: ['Offers and News: Tyres, Maintenance | Koru Oto', 'Koru Oto shares offers and news on Instagram. Message us on WhatsApp to ask about current tyre, oil change and A/C offers. Kepez / Antalya.'],
    de: ['Angebote und Neuigkeiten: Reifen, Service | Koru Oto', 'Angebote und Neuigkeiten von Koru Oto gibt es auf Instagram. Aktuelle Angebote zu Reifen, Ölwechsel und Klima erfragen Sie per WhatsApp. Kepez / Antalya.'],
    ru: ['Акции и новости: шины, обслуживание | Koru Oto', 'Акции и новости Koru Oto публикуются в Instagram. О текущих предложениях по шинам, маслу и кондиционеру спросите в WhatsApp. Кепез / Анталья.'],
  },
  govde: `${ust({
    ad: A('Kampanyalar'), kicker: A('Kampanyalar & Duyurular'),
    h1: `${T('Fırsatları', 'Catch the', 'Angebote', 'Не пропустите')} <span class="red">${T('kaçırmayın.', 'offers.', 'nicht verpassen.', 'акции.')}</span>`,
    lead: T("Güncel kampanya ve duyurularımızı Instagram hesabımızda paylaşıyoruz. Aracınıza uygun bir fırsat olup olmadığını WhatsApp'tan sorabilirsiniz.", 'We share our current offers and news on Instagram. You can ask on WhatsApp whether there is an offer that suits your car.', 'Aktuelle Angebote und Neuigkeiten teilen wir auf Instagram. Ob es ein passendes Angebot für Ihr Auto gibt, erfahren Sie per WhatsApp.', 'Текущие акции и новости мы публикуем в Instagram. Узнать, есть ли предложение для вашего автомобиля, можно в WhatsApp.'),
    dugme: `<a href="${IG}" ${dis} class="btn btn--red btn--lg">${T("Instagram'da takip edin", 'Follow us on Instagram', 'Auf Instagram folgen', 'Подписаться в Instagram')}</a><a href="${wa('Merhaba Koru Oto, güncel kampanyalar hakkında bilgi almak istiyorum.')}" ${dis} class="btn btn--glass btn--lg">${T('Güncel kampanyayı sorun', 'Ask about current offers', 'Aktuelle Angebote erfragen', 'Узнать об акциях')}</a>`,
  })}
    <section class="section">
      <div class="container">${baslik(A('Kampanyalar & Duyurular'), `${A("Instagram'da")} <span class="red">Koru Oto</span>`)}
        <div class="gallery">${[
    foto('klima', 1254, 1254, A('Klima bakımı burada')),
    foto('yag', 1254, 1254, A('Kaliteli yağ, sağlıklı motor')),
    foto('parca', 1254, 1254, A('Doğru parça ile güvenliğini koru')),
    foto('belirtiler', 1402, 1753, A('Aracınız konuşamaz ama size çok şey anlatır'), 1),
    foto('hizmetler', 1086, 1448, A("Koru Oto'da yok yok hizmet listesi"), 1),
    foto('ulasim', 1086, 1448, A('Bize nasıl ulaşırsınız'), 1),
  ].join('')}
        </div>
      </div>
    </section>

    <section class="section section--dark">
      <div class="container">${baslik(T('Mevsim Takvimi', 'Seasonal Calendar', 'Saisonkalender', 'Сезонный календарь'), `${T('Hangi bakım', 'Which service,', 'Welcher Service', 'Какое обслуживание')} <span class="red">${T('ne zaman?', 'and when?', 'wann?', 'и когда?')}</span>`, T('Yoğunluk başlamadan gelmek, hem randevu hem parça bulmayı kolaylaştırır.', 'Coming in before the rush makes it easier to get an appointment and the right parts.', 'Wer vor dem Andrang kommt, bekommt leichter Termin und Teile.', 'До начала сезона проще записаться и найти нужные детали.'))}
        <ol class="steps steps--red">${[
    adim(1, T('Mart – Mayıs', 'March – May', 'März – Mai', 'Март – май'), T('Klima kontrolü, polen filtresi ve yaz lastiğine geçiş.', 'A/C check, cabin filter and the switch to summer tyres.', 'Klimaprüfung, Innenraumfilter und Wechsel auf Sommerreifen.', 'Проверка кондиционера, салонный фильтр и летние шины.')),
    adim(2, T('Haziran – Ağustos', 'June – August', 'Juni – August', 'Июнь – август'), T('Uzun yol öncesi yağ, fren ve lastik basıncı kontrolü.', 'Oil, brakes and tyre pressure check before long trips.', 'Öl, Bremsen und Reifendruck vor langen Fahrten prüfen.', 'Масло, тормоза и давление в шинах перед дальней дорогой.')),
    adim(3, T('Eylül – Kasım', 'September – November', 'September – November', 'Сентябрь – ноябрь'), T('İlk yağmurlardan önce lastik, silecek ve fren kontrolü.', 'Tyres, wipers and brakes before the first rains.', 'Reifen, Wischer und Bremsen vor dem ersten Regen.', 'Шины, дворники и тормоза до первых дождей.')),
    adim(4, T('Aralık – Şubat', 'December – February', 'Dezember – Februar', 'Декабрь – февраль'), T('Yayla ve şehir dışı yolculukları için kış lastiği.', 'Winter tyres for trips to the mountains and out of town.', 'Winterreifen für Fahrten in die Berge und aus der Stadt.', 'Зимние шины для поездок в горы и за город.')),
  ].join('')}
        </ol>${bant(A('Aracınız emin ellerde.'), A('Randevu ve bilgi için hemen ulaşın.'), LASTIK, A('Lastik Hattı: 0505 028 07 70'))}
      </div>
    </section>`,
};

// ================= HAKKIMIZDA =================
const hakkimizda = {
  slug: 'hakkimizda', ad: 'Hakkımızda', tur: 'AboutPage', gorsel: '/assets/img/ibrahim-koru.jpg',
  sema: [{ '@type': 'Person', '@id': 'https://koruoto.com/hakkimizda/#ibrahim-koru', name: 'İbrahim Koru', jobTitle: 'Otomotiv Teknikeri', image: 'https://koruoto.com/assets/img/ibrahim-koru.jpg', worksFor: { '@id': BIZ_ID() }, url: 'https://koruoto.com/hakkimizda/' }],
  meta: {
    tr: ['Hakkımızda: İbrahim Koru ve LastikPark Extra | Koru Oto', "Koru Oto, Kepez Yeşil Antalya Sanayi Sitesi'nde Otomotiv Teknikeri İbrahim Koru öncülüğünde lastik, mekanik ve bakım hizmeti veren LastikPark Extra noktasıdır."],
    en: ['About Us: İbrahim Koru and LastikPark | Koru Oto', 'Koru Oto is a LastikPark Extra workshop in Kepez, Antalya, led by automotive technician İbrahim Koru, for tyres, mechanical repairs and maintenance.'],
    de: ['Über uns: İbrahim Koru und LastikPark | Koru Oto', 'Koru Oto ist eine LastikPark-Extra-Werkstatt in Kepez, Antalya, unter Leitung von Kfz-Techniker İbrahim Koru: Reifen, Mechanik und Wartung.'],
    ru: ['О нас: Ибрагим Кору и LastikPark | Koru Oto', 'Koru Oto — сервис LastikPark Extra в Кепезе, Анталья, под руководством автотехника Ибрагима Кору: шины, ремонт и обслуживание.'],
  },
  govde: `${ust({
    ad: A('Hakkımızda'), kicker: A('Hakkımızda'),
    h1: `${A('Lastik ötesi hizmetin')} <span class="red">${A('yeni adı.')}</span>`,
    lead: A('Amacımız basit: aracınıza kendi aracımız gibi bakmak. Çünkü aracını korumak, hayatını korumaktır.'),
    dugme: `${araDugme}<a href="/iletisim/" class="btn btn--glass btn--lg">${T('Bize ulaşın', 'Contact us', 'Kontakt aufnehmen', 'Связаться с нами')}</a>`,
  })}
    <section class="section section--dark">
      <div class="container split split--reverse">
        <div class="split__media split__media--portrait reveal">${img('ibrahim-koru', 1086, 1448, A('İbrahim Koru, Otomotiv Teknikeri, Koru Oto önünde'))}</div>
        <div class="split__text">
          <p class="kicker reveal">${T('Otomotiv Teknikeri', 'Automotive Technician', 'Kfz-Techniker', 'Автотехник')}</p>
          <h2 class="title reveal">İbrahim <span class="red">Koru</span></h2>
          <p class="section__lead reveal">${A("Koru Oto, Antalya Kepez Yeşil Antalya Sanayi Sitesi'nde LastikPark Extra çatısı altında hizmet veren bir oto servis noktasıdır. Otomotiv teknikeri İbrahim Koru öncülüğünde; lastik, rot balans, mekanik onarım ve periyodik bakım işlemlerini şeffaf, hızlı ve güvenilir şekilde yapıyoruz.")}</p>
          <p class="section__lead reveal">${T('Sitedeki bakım ve tamir rehberlerini de İbrahim Koru imzasıyla yayınlıyoruz. Böylece servise gelmeden önce neyle karşılaşacağınızı bilirsiniz.', 'The maintenance and repair guides on this site are also published under İbrahim Koru\'s name, so you know what to expect before you visit.', 'Auch die Ratgeber auf dieser Website erscheinen unter dem Namen von İbrahim Koru. So wissen Sie vor dem Besuch, was Sie erwartet.', 'Руководства по обслуживанию и ремонту на сайте также выходят под именем Ибрагима Кору, чтобы вы заранее знали, чего ожидать.')}</p>
          <div class="section__cta reveal"><a href="/blog/" class="btn btn--red">${A('Bakım ve tamir rehberlerimiz')}</a></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">${baslik(T('Çalışma Anlayışımız', 'Our Approach', 'Unsere Arbeitsweise', 'Наш подход'), `${T('Güven,', 'Trust is built', 'Vertrauen entsteht', 'Доверие строится')} <span class="red">${T('açık konuşmakla başlar.', 'on plain talk.', 'durch klare Worte.', 'на честном разговоре.')}</span>`)}
        <div class="duo">
          <article class="feature spotlight spotlight--light reveal">
            <div class="feature__body">
              <h3 class="title title--sm">${T('Söz verdiğimiz', 'What you can', 'Worauf Sie', 'На что вы')} <span class="red">${T('şeyler', 'expect', 'zählen können', 'можете рассчитывать')}</span></h3>
              <ul class="ticks">
                <li>${A('Yapılacak işlemi önceden anlatırız.')}</li>
                <li>${A('Zamanınızın değerini biliriz.')}</li>
                <li>${A('Orijinal ve kaliteli parça kullanırız.')}</li>
              </ul>
            </div>
          </article>
          <article class="feature spotlight spotlight--light reveal">
            <div class="feature__body">
              <h3 class="title title--sm">${T('Lastik ve mekanik', 'Tyres and mechanics', 'Reifen und Mechanik', 'Шины и механика')} <span class="red">${T('tek yerde', 'in one place', 'an einem Ort', 'в одном месте')}</span></h3>
              <p>${T('Lastiğinizi değiştirirken fren, ön takım veya yağ gibi ihtiyaçlarınız için başka bir servise gitmeniz gerekmez. Hepsine aynı yerde bakarız.', 'When you change your tyres, you do not need another workshop for brakes, suspension or oil. We take care of it all in one place.', 'Beim Reifenwechsel brauchen Sie für Bremsen, Fahrwerk oder Öl keine andere Werkstatt. Wir kümmern uns an einem Ort um alles.', 'Меняя шины, не нужно ехать в другой сервис ради тормозов, подвески или масла. Мы сделаем всё в одном месте.')}</p>
              <a href="/hizmetler/" class="btn btn--red">${T('Tüm hizmetler', 'All services', 'Alle Leistungen', 'Все услуги')}</a>
            </div>
          </article>
        </div>${bant(T('Tanışalım.', 'Come and meet us.', 'Lernen wir uns kennen.', 'Давайте знакомиться.'), T("Kepez Yeşil Antalya Sanayi Sitesi'nde, Hazar Petrol'ün arkasındayız.", 'We are at the Yeşil Antalya Industrial Estate in Kepez, behind Hazar Petrol.', 'Sie finden uns im Industriegebiet Yeşil Antalya in Kepez, hinter Hazar Petrol.', 'Мы в промзоне Yeşil Antalya в Кепезе, за заправкой Hazar Petrol.'), MAP + `" target="_blank" rel="noopener`, A('Yol Tarifi Al'))}
      </div>
    </section>`,
};

// ================= İLETİŞİM =================
const ik = {
  adres: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z" fill="currentColor"/></svg>',
  saat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.600 4 2.300-.9 1.600L11 13.500V6h2z" fill="currentColor"/></svg>',
};
const ccard = (ikon, kucukYazi, b, em, href) => `
            <${href ? `a class="ccard spotlight spotlight--light reveal" href="${href}"${href.startsWith('http') ? ' ' + dis : ''}` : 'div class="ccard ccard--hours spotlight spotlight--light reveal"'}>
              <span class="ccard__icon">${ikon}</span>
              <span><small>${kucukYazi}</small><b>${b}</b><em>${em}</em></span>
            </${href ? 'a' : 'div'}>`;
const iletisimSss = [ANA_SSS.nerede, ANA_SSS.saat, ANA_SSS.randevu, mobil];
const iletisim = {
  slug: 'iletisim', ad: 'İletişim', tur: 'ContactPage', gorsel: '/assets/img/ulasim.jpg', sss: iletisimSss,
  meta: {
    tr: ['İletişim: Adres, Telefon ve Yol Tarifi | Koru Oto Kepez', "Koru Oto: Yeşil Antalya San. Sit. 3189 Sk. 1. Blok No:17, Kepez/Antalya. Servis 0538 358 66 36, lastik ve WhatsApp 0505 028 07 70. Pzt–Cmt 08:00–18:00."],
    en: ['Contact: Address, Phone and Directions | Koru Oto', 'Koru Oto, Yeşil Antalya Industrial Estate, Kepez/Antalya. Service 0538 358 66 36, tyres and WhatsApp 0505 028 07 70. Mon–Sat 08:00–18:00.'],
    de: ['Kontakt: Adresse, Telefon und Anfahrt | Koru Oto', 'Koru Oto, Industriegebiet Yeşil Antalya, Kepez/Antalya. Service 0538 358 66 36, Reifen und WhatsApp 0505 028 07 70. Mo–Sa 08:00–18:00.'],
    ru: ['Контакты: адрес, телефон и маршрут | Koru Oto', 'Koru Oto, промзона Yeşil Antalya, Кепез/Анталья. Сервис 0538 358 66 36, шины и WhatsApp 0505 028 07 70. Пн–Сб 08:00–18:00.'],
  },
  govde: `${ust({
    ad: A('İletişim'), kicker: A('İletişim'),
    h1: `${A('Bize nasıl')} <span class="red">${A('ulaşırsınız?')}</span>`,
    lead: T("Kepez Yeşil Antalya Sanayi Sitesi'nde, Hazar Petrol'ün arkasındayız. Pazartesiden cumartesiye 08:00–18:00 arası açığız.", 'We are at the Yeşil Antalya Industrial Estate in Kepez, behind Hazar Petrol. Open Monday to Saturday, 08:00–18:00.', 'Sie finden uns im Industriegebiet Yeşil Antalya in Kepez, hinter Hazar Petrol. Geöffnet Montag bis Samstag, 08:00–18:00.', 'Мы в промзоне Yeşil Antalya в Кепезе, за Hazar Petrol. Работаем с понедельника по субботу, 08:00–18:00.'),
    dugme: `${araDugme}<a href="${MAP}" ${dis} class="btn btn--glass btn--lg">${A('Yol Tarifi Al')}</a>`,
  })}
    <section class="section">
      <div class="container">
        <div class="contact">
          <div class="contact__cards">${[
    ccard(ik.adres, A('Adres'), A('Yeşil Antalya San. Sit. 3189 Sk. 1. Blok No:17'), A('Kepez / Antalya · Hazar Petrol Arkası'), MAP),
    ccard(kucuk.tel, A('Servis Hattı'), '0538 358 66 36', A('Mekanik, bakım, yağ, klima'), TEL),
    ccard(kucuk.tel, A('Lastik Hattı'), '0505 028 07 70', A('Lastik satış, montaj, rot balans'), LASTIK),
    ccard(ik.saat, A('Çalışma Saatleri'), A('Pzt – Cmt · 08:00 – 18:00'), A('Pazar kapalı')),
  ].join('')}
          </div>
          <div class="contact__map reveal">
            <iframe title="Koru Oto konum haritası" src="https://maps.google.com/maps?cid=11567875167734537735&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            <a href="${MAP}" ${dis} class="btn btn--red contact__route">${A('Yol Tarifi Al')}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--dark">
      <div class="container">${baslik(T('Aramadan Önce', 'Before You Call', 'Vor dem Anruf', 'Перед звонком'), `${T('Dört bilgi,', 'Four details,', 'Vier Angaben,', 'Четыре детали —')} <span class="red">${T('hızlı cevap.', 'a quick answer.', 'schnelle Antwort.', 'быстрый ответ.')}</span>`, T('Bunları hazır tutarsanız doğru parçayı ve süreyi ilk görüşmede konuşabiliriz.', 'With these at hand we can discuss the right part and the time needed on the first call.', 'Mit diesen Angaben klären wir Teil und Dauer schon beim ersten Gespräch.', 'С этими данными мы обсудим нужную деталь и сроки уже при первом разговоре.'))}
        <ol class="steps steps--red">${[
    adim(1, T('Araç bilgisi', 'Vehicle details', 'Fahrzeugdaten', 'Данные автомобиля'), T('Marka, model, yıl ve motor tipi. Ruhsatta yazar.', 'Make, model, year and engine type. They are on the registration document.', 'Marke, Modell, Baujahr und Motor. Sie stehen im Fahrzeugschein.', 'Марка, модель, год и двигатель. Указаны в техпаспорте.')),
    adim(2, T('Lastik ebadı', 'Tyre size', 'Reifengröße', 'Размер шин'), T('Lastiğin yanağında yazar; örneğin 205/55 R16.', 'It is on the tyre sidewall, for example 205/55 R16.', 'Steht auf der Reifenflanke, zum Beispiel 205/55 R16.', 'Указан на боковине шины, например 205/55 R16.')),
    adim(3, T('Kilometre', 'Mileage', 'Kilometerstand', 'Пробег'), T('Güncel kilometre ve biliyorsanız son bakım tarihi.', 'Current mileage and, if you know it, the last service date.', 'Aktueller Stand und, falls bekannt, das Datum der letzten Inspektion.', 'Текущий пробег и, если знаете, дата последнего ТО.')),
    adim(4, T('Şikâyetiniz', 'The problem', 'Das Problem', 'Проблема'), T('Ses, titreme veya lamba: ne zaman ve nasıl ortaya çıkıyor?', 'Noise, vibration or light: when and how does it appear?', 'Geräusch, Vibration oder Lampe: wann und wie tritt es auf?', 'Шум, вибрация или лампа: когда и как проявляется?')),
  ].join('')}
        </ol>${bant(T('Yazmak daha mı kolay?', 'Prefer to write?', 'Lieber schreiben?', 'Удобнее написать?'), T("WhatsApp'tan fotoğraf da gönderebilirsiniz.", 'You can also send photos on WhatsApp.', 'Per WhatsApp können Sie auch Fotos senden.', 'В WhatsApp можно отправить и фото.'), wa('Merhaba Koru Oto, bilgi almak istiyorum.') + `" target="_blank" rel="noopener`, 'WhatsApp')}
      </div>
    </section>
${sss(iletisimSss)}`,
};

export const SAYFALAR = [hizmetler, klima, ariza, kampanyalar, hakkimizda, iletisim];
