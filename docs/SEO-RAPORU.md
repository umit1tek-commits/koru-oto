# Koru Oto – SEO Denetim Raporu ve Eylem Planı

**Site:** https://koruoto.com · **Tarih:** 14 Aralık 2026
**Ana teklif:** Lastik satış/montaj, rot balans, mekanik servis, periyodik bakım, yağ, fren, klima (Kepez / Antalya)
**Hedef kelimeler (Semrush, TR):**

| Kelime | Hacim | KD / Rekabet | Niyet | Hedef sayfa |
|---|---|---|---|---|
| antalya oto tamir | 480 | 0,48 | Bilgi + yerel ticari | `/blog/antalya-oto-tamir/` + ana sayfa |
| antalya oto servis | 140 | 0,48 | Yerel ticari | `/blog/antalya-oto-servis/` + ana sayfa |
| car servis | 110 | 0,60 | İşlemsel | `/blog/antalya-oto-servis/` |
| araç servis | 22 (720*) | 0,60 | İşlemsel | `/blog/antalya-oto-servis/` |
| antalya tamirci | 42 (70*) | 0,20 | Bilgi + yerel ticari | `/blog/antalya-oto-tamir/` |

\* Panoda görünen ikinci değer.

**Rakipler (Google'da ilk sıralar):** armut.com/antalya-oto-servis, armut.com/kepez-oto-servis, yandex.com.tr/maps kayıtları (dizin ve harita siteleri)
**Google İşletme Profili:** https://maps.google.com/?cid=11567875167734537735

> **Kelime grubu kararı:** 5 kelime için 5 ayrı sayfa açmak, aynı niyetteki sayfaların birbirinin sıralamasını yemesine (keyword cannibalization) yol açar. Bu yüzden kelimeler niyete göre **2 kümeye** ayrıldı:
> 1. **Servis kümesi:** antalya oto servis + araç servis + car servis
> 2. **Tamir kümesi:** antalya oto tamir + antalya tamirci
>
> Her küme için 1200+ kelimelik bir pillar yazı yazıldı.

---

## 1. Denetim Raporu (Bulgular ve Tespitler)

### Teknik SEO

| Kontrol | Durum | Not |
|---|---|---|
| HTTPS / SSL | ✅ | Vercel sertifikası aktif. www → apex 308 yönlendirmesi var. |
| Mobil uyumluluk | ✅ | 320–1280 px arasında yatay taşma yok. Mobil alt çubukta Ara / WhatsApp / Yol Tarifi / Instagram var. |
| robots.txt | ✅ | `Allow: /`, sitemap bildirili. |
| sitemap.xml | ✅ **Güncellendi** | 4 URL var: ana sayfa, blog, 2 yazı. lastmod eklendi. |
| Canonical | ✅ | Tüm sayfalarda mutlak canonical var. |
| Favicon (Google) | ✅ | 48'in katı boyutlarda ikon (48, 192, 512) ve SVG var. Google'da görünmesi yeniden taramaya bağlı. |
| Görsel ağırlığı (LCP) | ⚠️ → ✅ **İyileştirildi** | Görseller toplam 3,5 MB → 2,5 MB. Boyutlar aynı kaldı, JPEG kalite 78. |
| Görsel boyut nitelikleri (CLS) | ✅ | Tüm `<img>` etiketlerinde width/height var; düzen kayması riski düşük. |
| Kırık bağlantı | ✅ | İç bağlantılar `#bölüm` ve `/blog/...` biçiminde, hepsi mevcut. |
| Font yükleme | ⚠️ | Google Fonts 3 aile; `display=swap` var. İleride font sayısı azaltılabilir (P3). |
| JS / CSS | ✅ | Framework yok, tek CSS ve iki küçük JS dosyası. INP riski düşük. |

**Core Web Vitals tahmini** (laboratuvar ölçümü değil; Search Console → Core Web Vitals raporuyla doğrulanmalı):
- **LCP:** Mobilde yaklaşık 2–3 sn. Hero görselinin sıkıştırılması iyileştirir.
- **CLS:** 0,1'in altında, çünkü boyut nitelikleri tanımlı.
- **INP:** 200 ms'nin altında, çünkü JS hafif.

### Sayfa içi SEO

| Öğe | Önce | Sonra |
|---|---|---|
| Ana sayfa title | 64 krk, ana kelime yok | **57 krk:** "Antalya Oto Servis, Lastik ve Rot Balans \| Koru Oto Kepez" |
| Ana sayfa description | 217 krk (kesiliyordu) | **159 krk:** oto servis, oto tamir, saatler ve çağrı içeriyor |
| H1 | "Aracını Koru, Hayatını Koru" (slogan) | Değişmedi (marka); anahtar kelimeler H2'lerde ve title'da |
| H2/H3 hiyerarşisi | Düzgün | SSS bölümü eklendi |
| URL yapısı | Tek sayfa | `/blog/antalya-oto-servis/` ve `/blog/antalya-oto-tamir/`: kısa, kelime içeren URL'ler |
| Görsel alt metinleri | 1 boş alt (lightbox, olması gereken) | Diğer tüm görsellerde açıklayıcı alt metni var |

### İçerik kalitesi ve E-E-A-T
- **Niyet uyumu:** Ana sayfa işlemsel ve yerel niyete (ara, yol tarifi, hizmet listesi) uygun. Bilgi niyeti ("nasıl seçilir", "belirtiler") karşılanmıyordu; blog bu boşluğu kapatıyor.
- **Deneyim / uzmanlık:** Yazar olarak Otomotiv Teknikeri İbrahim Koru gösteriliyor, yazar kutusunda fotoğrafı var ve Person schema'sı (jobTitle) eklendi.
- **Güven:** Gerçek adres, iki telefon hattı, çalışma saatleri, harita ve Instagram var. Yazılarda kaynak listesi ve "son kontrol" tarihi bulunuyor.
- **Eksik:** Müşteri yorumları sitede gösterilmiyor. Gerçek Google yorumlarından alıntı eklenmesi önerilir (P2).

### Yapılandırılmış veri

| Schema | Durum |
|---|---|
| AutoRepair + TireShop (LocalBusiness) | ✅ Adres, geo, saatler, iki iletişim hattı, hizmet kataloğu, sameAs |
| WebSite, WebPage (primaryImageOfPage) | ✅ |
| FAQPage (ana sayfa ve iki yazı) | ✅ **Yeni** |
| BlogPosting + BreadcrumbList | ✅ **Yeni** |
| Blog (liste sayfası) | ✅ **Yeni** |
| Review / AggregateRating | ❌ Bilerek eklenmedi. Google, işletmenin kendi sitesindeki kendi yorum puanını (self-serving) yıldız olarak göstermiyor. |

> **Not:** Google, Ağustos 2023'ten beri FAQ zengin sonuçlarını yalnızca resmi devlet ve sağlık sitelerinde gösteriyor. FAQPage schema'sı yine de faydalıdır, çünkü AI Overviews, ChatGPT ve Perplexity gibi motorlar soru–cevap yapısını doğrudan alıntılıyor. Ancak arama sonucunda açılır SSS görünmesini beklemeyin.

---

## 2. Semantik Boşluk ve Rakip Özeti

**Arama sonucu yapısı:** Hedef kelimelerde ilk sıraları Armut gibi **dizin/pazar yeri** sayfaları ve **harita kayıtları** dolduruyor. Örneğin Armut Kepez sayfası bölgede "193 oto servis" listeliyor. Bu sayfalarda:
- Usta veya uzman bilgisi yok, içerik derinliği yok.
- Yerel deneyim (Antalya iklimi, sanayi sitesi) anlatılmıyor.
- Arıza belirtisi → neden eşleştirmesi yok.

Tek bir işletmenin uzman içeriğiyle bu boşluk doldurulabilir. Yerel paket (harita) için en güçlü sinyal ise Google İşletme Profili'dir.

**Eksik olan ve eklenen alt başlıklar ve varlıklar (entity):**
- Yetkili servis ve özel servis karşılaştırması → eklendi (tablo)
- Periyodik bakım aralığı (km ve yıl) ve kontrol listesi → eklendi
- Ağır bakım (triger, debriyaj) → eklendi
- Antalya iklimi: klima, hararet, lastik ısınması → eklendi
- Lastik diş derinliği yasal sınırı (1,6 mm) → eklendi
- TÜVTÜRK muayene periyodu (3 yıl, ardından 2 yılda bir) → eklendi
- Arıza belirtisi / olası neden / aciliyet tablosu (8 belirti) → eklendi
- Güvenilir tamirci işaretleri ve uyarı işaretleri → eklendi
- Tamir sürecinde dikkat edilecekler (fiyat, parça, test sürüşü) → eklendi
- Uzun yol öncesi kontrol listesi → eklendi
- Varlıklar: Kepez, Yeşil Antalya Sanayi Sitesi, Hazar Petrol, LastikPark Extra, TÜVTÜRK, rotil, rot başı, salıncak, balata, disk, polen filtresi, ozon dezenfeksiyon

**Gelecek içerik fikirleri (aynı kümeleri destekler):**
1. Kış lastiği ne zaman takılır? Antalya'da gerekli mi? → lastik kümesi
2. Rot balans ne zaman yapılır? 5 belirti → servis kümesi
3. Araç klima gazı ne zaman biter? Antalya yazına hazırlık → klima
4. Fren balatası ne zaman değişir? Ses ve titreşim rehberi → tamir kümesi
5. TÜVTÜRK muayenesinden ilk seferde geçmek için kontrol listesi → servis kümesi

---

## 3. Sayfa Revizyonları

### Ana sayfa (uygulandı)
- **Title:** `Antalya Oto Servis, Lastik ve Rot Balans | Koru Oto Kepez` (57 krk)
- **Description:** `Koru Oto – LastikPark Extra: Kepez/Antalya'da oto servis, oto tamir, lastik, rot balans, yağ değişimi, fren ve klima bakımı. Pzt–Cmt 08:00–18:00. Hemen arayın!` (159 krk)
- **Yapı:** H1 (slogan) → H2 Hizmetler → H2 Klima → H2 Belirtiler → H2 Yağ / Parça → H2 Lastik → H2 Kampanyalar → H2 Hakkımızda → **H2 Sık Sorulan Sorular (yeni)** → H2 İletişim

### Hizmet pillar yazısı: `/blog/antalya-oto-servis/` (uygulandı)
- **Title:** `Antalya Oto Servis Rehberi: Doğru Araç Servisi Seçimi | Koru Oto`
- **Description:** `Antalya'da oto servis seçerken nelere bakmalı? Periyodik bakım aralıkları, yetkili ve özel servis farkı, muayene öncesi kontrol listesi ve Kepez'den ipuçları.`
- **H1:** Antalya Oto Servis Rehberi: Kepez'de Doğru Araç Servisi Nasıl Seçilir?
  - H2 Oto servis ne yapar? Yetkili servis ile özel servis farkı (H3 × 2 + tablo)
  - H2 Antalya'da araç servisi seçerken 7 kriter
  - H2 Periyodik araç bakımı (H3 Kilometre mi zaman mı / H3 Kontrol listesi)
  - H2 Antalya iklimi aracınızı nasıl etkiler?
  - H2 Lastik ve rot balans
  - H2 Muayene (TÜVTÜRK) öncesi kontrol
  - H2 Koru Oto'da servis süreci
  - H2 Özet kontrol listesi
  - H2 Sık sorulan sorular (5)

### Tamir pillar yazısı: `/blog/antalya-oto-tamir/` (uygulandı)
- **Title:** `Antalya Oto Tamir ve Güvenilir Tamirci Seçimi Rehberi | Koru Oto`
- **H1:** Antalya Oto Tamir: Güvenilir Tamirci Nasıl Seçilir, Hangi Arıza Neyi Anlatır?
  - H2 Tamir ile bakım farkı
  - H2 8 belirti ve olası nedenleri (tablo + H3 × 3)
  - H2 Güvenilir tamirci nasıl anlaşılır? (H3 güven işaretleri / H3 uyarı işaretleri)
  - H2 Tamir sürecinde dikkat edilecekler
  - H2 Antalya'da en sık arızalar (H3 × 3)
  - H2 Uzun yol öncesi kontrol listesi
  - H2 Koru Oto'da yapılan işlemler (H3 × 5)
  - H2 Kepez sanayide adres
  - H2 Sık sorulan sorular (5)

### İç bağlantılar (uygulandı)

| Kaynak sayfa | Anchor metni | Hedef |
|---|---|---|
| Servis yazısı | "klima bakımı" | `/#klima` |
| Servis yazısı | "lastik satışı ve montajı, rot ayarı ve balans" | `/#hizmetler` |
| Servis yazısı | "muayene hazırlık" | `/#hizmetler` |
| Servis yazısı | "Antalya oto tamir ve güvenilir tamirci seçimi rehberimize" | `/blog/antalya-oto-tamir/` |
| Tamir yazısı | "Antalya oto servis rehberimize" | `/blog/antalya-oto-servis/` |
| Tamir yazısı | "jant doğrultma", "fren balata değişimi", "lastik satışı ve montajı" | `/#hizmetler` |
| Tamir yazısı | "Motor yağı ve filtre değişimi" | `/#yag` |
| Tamir yazısı | "klima gaz dolumu, polen filtresi…" | `/#klima` |
| Ana sayfa (SSS altı) | "Bakım ve tamir rehberlerimiz" | `/blog/` |
| Tüm sayfalar (menü ve footer) | "Blog" | `/blog/` |

---

## 4. GEO'ya Hazır SSS Bölümleri

Her yazı, AI motorlarının doğrudan alıntılayabilmesi için en üstte bir **"Kısa cevap"** kutusuyla başlar. Soru–cevaplar aşağıda; hepsi sitede yayında.

### Ana sayfa SSS
1. **Koru Oto nerede?** Kepez, Yeşil Antalya Sanayi Sitesi 3189 Sk. 1. Blok No:17, Hazar Petrol arkası.
2. **Çalışma saatleriniz nedir?** Pzt–Cmt 08:00–18:00, pazar kapalı.
3. **Hangi hizmetleri veriyorsunuz?** Lastik, rot balans, mekanik, periyodik bakım, yağ, fren, ön takım, lastik tamiri, jant doğrultma, klima, muayene hazırlık.
4. **Randevu almam gerekiyor mu?** Kısa işlemler beklemeden yapılıyor; bakım ve mekanik için önceden arayın (0538 358 66 36 / WhatsApp 0505 028 07 70).
5. **Periyodik bakım kaç km'de bir?** Çoğu araçta 10.000–15.000 km veya yılda bir; hangisi önce dolarsa. *Kaynak: Allianz Türkiye.*
6. **Lastik diş derinliği en az kaç mm?** Yasal alt sınır 1,6 mm (otomobil, kamyonet, minibüs). *Kaynak: Continental Türkiye servis bülteni.*

### Blog SSS
Her yazıda 5 soru var (fiyatı belirleyenler, garanti, randevu, güvenilir tamirci, fren balatası, direksiyon titremesi vb.). Tam metinler `tools/posts/*.mjs` dosyalarında.

**Kullanılan kaynaklar:**
[Allianz – Araç bakımı ne zaman yapılmalı](https://www.allianz.com.tr/tr_TR/seninle-guzel/arac-bakimi-ne-zaman-yapilmali.html) · [Hesapkurdu – Araç muayenesi](https://www.hesapkurdu.com/tasit-kredisi/rehber/arac-muayenesi) · [Continental – Kış lastiği kuralları](https://www.continental-tires.com/tr/tr/tire-knowledge/winter-tire-laws/)

---

## 5. JSON-LD Schema Kodları

Kodlar sayfalara gömülü ve yayında. Kontrol için:
- Zengin sonuç testi: https://search.google.com/test/rich-results?url=https%3A%2F%2Fkoruoto.com%2F
- Schema doğrulayıcı: https://validator.schema.org/

| Sayfa | Schema |
|---|---|
| `/` | `@graph`: AutoRepair+TireShop (saatler, contactPoint ×2, OfferCatalog ×11) · WebSite · WebPage · FAQPage (6) |
| `/blog/` | Blog (blogPost ×2) · BreadcrumbList |
| `/blog/antalya-oto-servis/` | BlogPosting (yazar: İbrahim Koru, publisher: işletme) · BreadcrumbList · FAQPage (5) · AutoRepair (referans) |
| `/blog/antalya-oto-tamir/` | Aynı yapı |

Yazı sayfası örneği (kısaltılmış):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "headline": "Antalya Oto Servis Rehberi: Kepez'de Doğru Araç Servisi Nasıl Seçilir?",
      "datePublished": "2026-12-14",
      "author": { "@type": "Person", "name": "İbrahim Koru", "jobTitle": "Otomotiv Teknikeri" },
      "publisher": { "@id": "https://koruoto.com/#isletme" },
      "mainEntityOfPage": "https://koruoto.com/blog/antalya-oto-servis/"
    },
    { "@type": "BreadcrumbList", "itemListElement": ["Ana Sayfa", "Blog", "Yazı"] },
    { "@type": "FAQPage", "mainEntity": ["… 5 soru …"] }
  ]
}
```

---

## 6. Öncelikli Eylem Planı (Roadmap)

| # | Öncelik | Görev | Sorumlu | Süre | Beklenen etki |
|---|---|---|---|---|---|
| 1 | **P1** | Search Console → Site Haritaları → `sitemap.xml` gönder | Siz | 5 dk | Yeni sayfaların günler içinde dizine girmesi |
| 2 | **P1** | URL Denetimi → `/`, `/blog/`, 2 yazı için "Dizine eklenmesini iste" | Siz | 10 dk | Favicon, görsel ve title güncellemesinin hızlanması |
| 3 | **P1** | Google İşletme Profili: web sitesini `https://koruoto.com` yap; kategoriler "Oto tamirhanesi" + "Lastikçi"; saatleri Pzt–Cmt 08–18 olarak eşitle | Siz | 20 dk | Harita sonuçlarında (yerel paket) en büyük sıralama sinyali |
| 4 | **P1** | GBP'ye 10+ gerçek fotoğraf (dükkan dışı ve içi, ekip, lift, lastik rafı) yükle | Siz | 30 dk | GBP etkileşimi ↑, CTR ↑ |
| 5 | **P1** | Memnun müşterilerden Google yorumu iste (WhatsApp'tan yorum linki gönder) | Siz | Sürekli | Yerel sıralama ve güven ↑ |
| 6 | P1 | ✅ Title/description, SSS, schema, blog, sitemap, görsel sıkıştırma | Yapıldı | — | — |
| 7 | **P2** | GBP'de haftada 1 gönderi (kampanya, kış lastiği, klima) | Siz | 15 dk/hafta | GBP görünürlüğü ↑ |
| 8 | **P2** | Ayda 2 blog yazısı (bölüm 2'deki 5 fikir) | Birlikte | 2 saat/yazı | Uzun kuyruk trafik ↑ (aylık +100–300 ziyaret, 3–6 ay) |
| 9 | **P2** | Yerel dizinlerde aynı NAP'la (ad, adres, telefon) kayıt: Yandex Haritalar, Apple Maps, Bing Places, Armut | Siz | 1 saat | Atıf tutarlılığı, yerel güven sinyali |
| 10 | **P2** | Sitede gerçek müşteri yorumlarından seçki bölümü (izinli) | Birlikte | 1 saat | Dönüşüm ↑, E-E-A-T ↑ |
| 11 | **P2** | Instagram biyografisine koruoto.com linki | Siz | 2 dk | Marka sinyali, trafik |
| 12 | **P3** | Görselleri WebP/AVIF'e çevirme ve `srcset` ile mobil boyut sunma | Birlikte | 1 saat | LCP −0,5–1 sn (mobil) |
| 13 | **P3** | Hizmet başına ayrı sayfalar (`/lastik/`, `/rot-balans/`, `/klima-bakimi/`) | Birlikte | 1 gün | "kepez lastikçi", "antalya rot balans" gibi kelimelerde sıralama |
| 14 | **P3** | Çerez izin bandı (GTM ile Analytics/reklam etiketleri için KVKK) | Birlikte | 1 saat | Yasal uyum |
| 15 | **P3** | Search Console'da 3 ayda bir sorgu raporu → yeni içerik planı | Birlikte | 1 saat/çeyrek | Sürekli büyüme |

**Ölçüm:** Search Console (gösterim, tıklama, ortalama sıra), GBP Performans (arama, yol tarifi, arama tıklaması), GTM/GA4 (tel: ve wa.me tıklamaları dönüşüm olarak).

---

### Yeni blog yazısı nasıl eklenir?
1. `tools/posts/` içine mevcut bir yazıyı örnek alarak yeni bir `.mjs` dosyası ekleyin.
2. `node tools/build-blog.mjs` komutunu çalıştırın. `/blog/` sayfaları ve `sitemap.xml` yeniden üretilir.
3. Commit ve push yapın; Vercel yaklaşık 1 dakikada yayına alır.
