/* Alt sayfa çevirileri. tools/build-sayfalar.mjs üretir; elle düzenlemeyin (kaynak: tools/sayfalar.mjs). */
(function () {
  var K = window.KORU_I18N, t = {
 "Yerinde lastik değişimi yapıyor musunuz?": [
  "Do you change tyres on site?",
  "Wechseln Sie Reifen auch vor Ort?",
  "Есть ли у вас выездной шиномонтаж?"
 ],
 "Hayır, yerinde lastik hizmetimiz yok. Lastik satışı, montajı ve tamiri Kepez'deki servisimizde yapılır. Lastiğiniz yolda patladıysa güvenli bir yere çekin, stepneyi takarak veya yol yardımıyla servise ulaşabilirsiniz.": [
  "No, we do not offer a mobile tyre service. Tyre sales, fitting and repairs are done at our workshop in Kepez. If you get a flat on the road, pull over somewhere safe and reach us with your spare wheel or roadside assistance.",
  "Nein, einen mobilen Reifenservice bieten wir nicht an. Verkauf, Montage und Reparatur erfolgen in unserer Werkstatt in Kepez. Bei einer Panne halten Sie an einer sicheren Stelle und kommen mit dem Ersatzrad oder per Pannenhilfe zu uns.",
  "Нет, выездного шиномонтажа у нас нет. Продажа, монтаж и ремонт шин выполняются в нашем сервисе в Кепезе. Если колесо пробито в дороге, остановитесь в безопасном месте и доберитесь до нас на запаске или с помощью эвакуатора."
 ],
 "İşlemden önce fiyat öğrenebilir miyim?": [
  "Can I get a price before the work starts?",
  "Erfahre ich den Preis vor Beginn der Arbeit?",
  "Можно ли узнать цену до начала работ?"
 ],
 "Yağ, balata veya lastik değişimi gibi standart işlemlerde fiyat, aracın modeli bilindiğinde önceden söylenebilir. Mekanik arızalarda önce kontrol yapılır, ardından yapılacak işlem ve maliyeti anlatılır.": [
  "For standard jobs such as oil, brake pads or tyres we can tell you the price in advance once we know the car model. For mechanical faults we inspect the car first, then explain the work and its cost.",
  "Bei Standardarbeiten wie Öl-, Bremsbelag- oder Reifenwechsel können wir den Preis nennen, sobald wir das Fahrzeugmodell kennen. Bei mechanischen Defekten prüfen wir zuerst das Auto und erklären dann Arbeit und Kosten.",
  "Стоимость стандартных работ, таких как замена масла, колодок или шин, можно назвать заранее, если известна модель авто. При механических неисправностях мы сначала проводим осмотр, затем объясняем объём работ и их стоимость."
 ],
 "Lastikten klimaya, periyodik bakımdan debriyaja kadar yaptığımız işlerin tamamı bu sayfada. Her başlıkta, Otomotiv Teknikeri İbrahim Koru'nun hazırladığı ayrıntılı rehbere ulaşabilirsiniz.": [
  "Everything we do is on this page, from tyres to A/C and from routine maintenance to clutches. Each topic links to a detailed guide by automotive technician İbrahim Koru.",
  "Auf dieser Seite finden Sie alle unsere Arbeiten, von Reifen bis Klima und von der Inspektion bis zur Kupplung. Zu jedem Thema gibt es einen ausführlichen Ratgeber von Kfz-Techniker İbrahim Koru.",
  "На этой странице собраны все наши работы: от шин до кондиционера, от планового ТО до сцепления. По каждой теме есть подробное руководство автотехника Ибрагима Кору."
 ],
 "Sayfa yolu": [
  "Breadcrumb",
  "Brotkrumen",
  "Навигационная цепочка"
 ],
 "Ana Sayfa": [
  "Home",
  "Startseite",
  "Главная"
 ],
 "Lastik & Jant": [
  "Tyres & Rims",
  "Reifen & Felgen",
  "Шины и диски"
 ],
 "Yola basan": [
  "Everything that",
  "Alles, was",
  "Всё, что"
 ],
 "her şey.": [
  "meets the road.",
  "die Straße berührt.",
  "касается дороги."
 ],
 "Rehberi oku →": [
  "Read the guide (Turkish) →",
  "Ratgeber lesen (Türkisch) →",
  "Читать (на турецком) →"
 ],
 "Sırt bölgesindeki patlak ve hava kaçaklarının onarımı.": [
  "Repair of punctures and air leaks in the tread area.",
  "Reparatur von Löchern und Luftverlust im Laufflächenbereich.",
  "Ремонт проколов и утечек воздуха в зоне протектора."
 ],
 "Çukur ve kaldırım darbesiyle eğilen jantların düzeltilmesi.": [
  "Straightening rims bent by potholes and kerbs.",
  "Richten von Felgen, die durch Schlaglöcher oder Bordsteine verbogen sind.",
  "Правка дисков, погнутых ямами и бордюрами."
 ],
 "Motor & Aktarma": [
  "Engine & Transmission",
  "Motor & Antrieb",
  "Двигатель и трансмиссия"
 ],
 "Zamanında bakım,": [
  "Timely maintenance,",
  "Rechtzeitige Wartung,",
  "Вовремя сделанное ТО —"
 ],
 "uzun ömür.": [
  "longer life.",
  "langes Leben.",
  "долгая жизнь."
 ],
 "Periyodik Bakım": [
  "Routine Maintenance",
  "Inspektion",
  "Плановое ТО"
 ],
 "Yağ, filtre ve genel kontroller; üreticinin önerdiği aralıklarla.": [
  "Oil, filters and general checks at the intervals the manufacturer recommends.",
  "Öl, Filter und allgemeine Prüfungen in den vom Hersteller empfohlenen Intervallen.",
  "Масло, фильтры и общая проверка с интервалами, рекомендованными производителем."
 ],
 "Triger Değişimi": [
  "Timing Belt",
  "Zahnriemen",
  "Замена ГРМ"
 ],
 "Kopması motora ağır hasar verebilen triger setinin zamanında yenilenmesi.": [
  "Timely replacement of the timing kit, whose failure can badly damage the engine.",
  "Rechtzeitiger Wechsel des Zahnriemensatzes, dessen Riss den Motor schwer beschädigen kann.",
  "Своевременная замена комплекта ГРМ, обрыв которого может серьёзно повредить двигатель."
 ],
 "Baskı Balata": [
  "Clutch",
  "Kupplung",
  "Сцепление"
 ],
 "Kaçıran, sertleşen veya titreyen debriyajda set değişimi.": [
  "Clutch kit replacement when it slips, stiffens or judders.",
  "Wechsel des Kupplungssatzes bei Rutschen, Schwergängigkeit oder Rupfen.",
  "Замена комплекта сцепления при пробуксовке, тугом ходе или рывках."
 ],
 "Güvenlik & Konfor": [
  "Safety & Comfort",
  "Sicherheit & Komfort",
  "Безопасность и комфорт"
 ],
 "Dengeli yol,": [
  "A steady ride,",
  "Stabil fahren,",
  "Устойчивый ход,"
 ],
 "güvenli duruş.": [
  "a safe stop.",
  "sicher bremsen.",
  "надёжная остановка."
 ],
 "Rotil, rot başı, salıncak ve z rot kontrolü ve değişimi.": [
  "Checking and replacing ball joints, tie-rod ends, control arms and stabiliser links.",
  "Prüfung und Wechsel von Traggelenken, Spurstangenköpfen, Querlenkern und Koppelstangen.",
  "Проверка и замена шаровых опор, рулевых наконечников, рычагов и стоек стабилизатора."
 ],
 "Amortisör Değişimi": [
  "Shock Absorbers",
  "Stoßdämpfer",
  "Замена амортизаторов"
 ],
 "Yaylanan, yağ kaçıran veya ses yapan amortisörlerin yenilenmesi.": [
  "Replacing shock absorbers that bounce, leak or knock.",
  "Austausch von Stoßdämpfern, die nachschwingen, lecken oder klopfen.",
  "Замена амортизаторов, которые раскачиваются, текут или стучат."
 ],
 "Gaz dolumu, polen filtresi ve ozon ile dezenfeksiyon.": [
  "Gas refill, cabin filter and ozone disinfection.",
  "Befüllung, Innenraumfilter und Ozon-Desinfektion.",
  "Заправка, салонный фильтр и озонирование."
 ],
 "Klima sayfasına git →": [
  "Go to the A/C page →",
  "Zur Klimaseite →",
  "На страницу кондиционера →"
 ],
 "Önce teşhis,": [
  "Diagnosis first,",
  "Erst die Diagnose,",
  "Сначала диагностика,"
 ],
 "sonra parça.": [
  "parts second.",
  "dann das Teil.",
  "потом запчасть."
 ],
 "Ses, titreme veya performans kaybının nedenini bulmadan parça değiştirmek, hem zamanınızı hem bütçenizi yorar. Aracı kontrol eder, bulduğumuzu size anlatırız.": [
  "Replacing parts before finding the cause of a noise, vibration or loss of power wastes your time and money. We inspect the car and explain what we find.",
  "Teile zu tauschen, bevor die Ursache von Geräusch, Vibration oder Leistungsverlust gefunden ist, kostet Zeit und Geld. Wir prüfen das Auto und erklären Ihnen den Befund.",
  "Менять детали, не найдя причину шума, вибрации или потери мощности, — пустая трата времени и денег. Мы осматриваем автомобиль и объясняем, что обнаружили."
 ],
 "Oto tamir rehberi": [
  "Car repair guide",
  "Reparatur-Ratgeber",
  "Руководство по ремонту"
 ],
 "Muayene öncesi kontrol edilen araçta direksiyon ve gösterge paneli": [
  "Steering wheel and dashboard of a car being checked before inspection",
  "Lenkrad und Armaturenbrett eines Autos vor der Hauptuntersuchung",
  "Руль и приборная панель автомобиля перед техосмотром"
 ],
 "Muayeneye": [
  "Go to your inspection",
  "Zur Hauptuntersuchung",
  "На техосмотр —"
 ],
 "hazır gidin.": [
  "prepared.",
  "gut vorbereitet.",
  "подготовленными."
 ],
 "Fren, lastik, ön takım ve aydınlatma gibi muayenede sık takılan noktaları randevudan önce kontrol ederiz. Eksik çıkarsa gidermek için zamanınız olur.": [
  "We check common failure points such as brakes, tyres, suspension and lights before your appointment, so you have time to fix anything that turns up.",
  "Vor dem Termin prüfen wir häufige Mängel an Bremsen, Reifen, Fahrwerk und Beleuchtung. So bleibt Zeit, sie zu beheben.",
  "До визита мы проверяем частые причины отказа: тормоза, шины, подвеску и освещение. Если что-то найдётся, останется время это исправить."
 ],
 "Muayene kontrol listesi": [
  "Inspection checklist",
  "Checkliste Hauptuntersuchung",
  "Чек-лист техосмотра"
 ],
 "Nasıl Çalışıyoruz": [
  "How We Work",
  "So arbeiten wir",
  "Как мы работаем"
 ],
 "Dört adımda": [
  "Clear service",
  "Klarer Service",
  "Понятный сервис"
 ],
 "net hizmet.": [
  "in four steps.",
  "in vier Schritten.",
  "за четыре шага."
 ],
 "Arayın veya yazın": [
  "Call or message",
  "Anrufen oder schreiben",
  "Позвоните или напишите"
 ],
 "Aracın modelini, yılını ve şikâyetinizi söyleyin.": [
  "Tell us the model, the year and the problem.",
  "Nennen Sie Modell, Baujahr und das Problem.",
  "Назовите модель, год и проблему."
 ],
 "Aracı görelim": [
  "Let us see the car",
  "Wir sehen uns das Auto an",
  "Мы осмотрим авто"
 ],
 "Şikâyetin kaynağını araç üzerinde kontrol edelim.": [
  "We check the source of the problem on the car.",
  "Wir prüfen die Ursache direkt am Fahrzeug.",
  "Проверим источник проблемы на самом автомобиле."
 ],
 "Önce bilgi alın": [
  "Get the facts first",
  "Erst die Auskunft",
  "Сначала информация"
 ],
 "Yola devam edin": [
  "Back on the road",
  "Weiterfahren",
  "Снова в путь"
 ],
 "Kaliteli parça ve doğru montajla işi tamamlayalım.": [
  "We finish the job with quality parts and correct fitting.",
  "Wir erledigen die Arbeit mit Qualitätsteilen und fachgerechter Montage.",
  "Выполним работу с качественными деталями и правильным монтажом."
 ],
 "Klima gazı her yıl doldurulmalı mı?": [
  "Does the A/C gas need refilling every year?",
  "Muss das Kältemittel jedes Jahr aufgefüllt werden?",
  "Нужно ли заправлять кондиционер каждый год?"
 ],
 "Hayır. Klima kapalı devre çalışır, gaz yakıt gibi tüketilmez. Gaz kısa sürede tekrar azalıyorsa sistemde kaçak vardır; dolumdan önce kaçağın bulunup giderilmesi gerekir.": [
  "No. The A/C is a closed system and does not use up gas like fuel. If the level drops again soon, there is a leak that must be found and fixed before refilling.",
  "Nein. Die Klimaanlage ist ein geschlossener Kreislauf und verbraucht kein Kältemittel wie Kraftstoff. Sinkt der Stand bald wieder, gibt es ein Leck, das vor dem Befüllen behoben werden muss.",
  "Нет. Система замкнута, и газ не расходуется, как топливо. Если его уровень вскоре снова падает, есть утечка, которую нужно найти и устранить до заправки."
 ],
 "Gaz dolumu ne kadar sürer?": [
  "How long does a refill take?",
  "Wie lange dauert die Befüllung?",
  "Сколько длится заправка?"
 ],
 "Kaçak yoksa işlem genellikle 30 dakika ile 1 saat arasında tamamlanır. Kaçak aranması veya parça değişmesi gerekirse süre uzar.": [
  "If there is no leak, it usually takes between 30 minutes and 1 hour. Finding a leak or replacing a part takes longer.",
  "Ohne Leck dauert es meist 30 Minuten bis 1 Stunde. Lecksuche oder Teiletausch dauern länger.",
  "Если утечки нет, обычно от 30 минут до 1 часа. Поиск утечки или замена детали занимают больше времени."
 ],
 "Polen filtresi ne zaman değişir?": [
  "When should the cabin filter be replaced?",
  "Wann wird der Innenraumfilter gewechselt?",
  "Когда менять салонный фильтр?"
 ],
 "Bosch, kabin (polen) filtresinin yılda bir veya her 15.000 km'de bir değiştirilmesini öneriyor. Tozlu yollarda kullanılan araçlarda daha erken değişim gerekebilir; aracınızın kılavuzundaki aralık önceliklidir.": [
  "Bosch recommends replacing the cabin filter once a year or every 15,000 km. Cars used on dusty roads may need it sooner; the interval in your owner's manual takes priority.",
  "Bosch empfiehlt den Wechsel einmal im Jahr oder alle 15.000 km. Auf staubigen Straßen kann er früher nötig sein; das Intervall in Ihrer Betriebsanleitung hat Vorrang.",
  "Bosch рекомендует менять салонный фильтр раз в год или каждые 15 000 км. На пыльных дорогах это может понадобиться раньше; приоритет имеет интервал из руководства к вашему авто."
 ],
 "Soğutmayan klimaya hemen gaz basmak çoğu zaman sorunu çözmez. Önce nedeni bulur, sonra gereken işlemi yaparız.": [
  "Topping up gas right away rarely fixes an A/C that does not cool. We find the cause first, then do what is needed.",
  "Sofort Kältemittel nachzufüllen löst das Problem meist nicht. Wir finden zuerst die Ursache und erledigen dann das Nötige.",
  "Просто долить газ чаще всего недостаточно. Сначала мы находим причину, затем делаем то, что нужно."
 ],
 "Üç Adımlı Bakım": [
  "Three-Step Service",
  "Service in drei Schritten",
  "Обслуживание в три шага"
 ],
 "Klimanıza": [
  "What we do",
  "Was wir für",
  "Что мы делаем"
 ],
 "ne yapıyoruz?": [
  "for your A/C",
  "Ihre Klima tun",
  "с кондиционером"
 ],
 "Basınç ölçülür, kaçak olup olmadığına bakılır. Dolum, aracın etiketinde yazan gaz tipi ve miktarına göre yapılır.": [
  "We measure the pressure and look for leaks. The refill follows the gas type and amount on the label in your car.",
  "Wir messen den Druck und suchen nach Lecks. Befüllt wird nach Kältemitteltyp und Menge laut Fahrzeugetikett.",
  "Измеряем давление и проверяем утечки. Заправляем по типу и количеству газа, указанным на табличке автомобиля."
 ],
 "Tıkalı polen filtresi hava akışını düşürür ve kokuyu artırır. Yenisi takıldığında üfleme gücü geri gelir.": [
  "A clogged cabin filter cuts airflow and adds to odours. A new one brings the airflow back.",
  "Ein verstopfter Innenraumfilter mindert den Luftstrom und verstärkt Gerüche. Ein neuer bringt die Luftleistung zurück.",
  "Забитый салонный фильтр снижает поток воздуха и усиливает запах. С новым обдув восстанавливается."
 ],
 "Kabindeki ve hava kanallarındaki kokuya karşı uygulanır; ardından araç iyice havalandırılır.": [
  "Used against odours in the cabin and air ducts; the car is then aired thoroughly.",
  "Gegen Gerüche im Innenraum und in den Luftkanälen; danach wird das Auto gründlich gelüftet.",
  "Применяется против запахов в салоне и воздуховодах, после чего автомобиль тщательно проветривают."
 ],
 "Klimanız Ne Söylüyor?": [
  "What Is Your A/C Saying?",
  "Was sagt Ihre Klima?",
  "О чём говорит кондиционер?"
 ],
 "Her soğutmama": [
  "Poor cooling is not",
  "Schwache Kühlung heißt",
  "Плохо холодит —"
 ],
 "gaz bitti demek değil.": [
  "always low gas.",
  "nicht immer Gasmangel.",
  "не всегда мало газа."
 ],
 "Soğutma yavaş yavaş zayıfladı…": [
  "Cooling faded slowly…",
  "Die Kühlung ließ langsam nach…",
  "Охлаждение постепенно слабеет…"
 ],
 "Sistemde yavaş bir kaçak olabilir. Basınç ölçümü yapılmadan gaz eklemek kaçağı gizler.": [
  "There may be a slow leak. Adding gas without measuring the pressure hides it.",
  "Möglicherweise gibt es ein kleines Leck. Nachfüllen ohne Druckmessung verdeckt es.",
  "Возможна медленная утечка. Доливка без измерения давления лишь скрывает её."
 ],
 "Basınç · Kaçak kontrolü": [
  "Pressure · Leak check",
  "Druck · Leckprüfung",
  "Давление · Утечка"
 ],
 "Hava soğuk ama az geliyor…": [
  "The air is cold but weak…",
  "Die Luft ist kalt, aber schwach…",
  "Воздух холодный, но слабый…"
 ],
 "Çoğunlukla polen filtresi tıkanmıştır. Çözümü en kolay klima şikâyetidir.": [
  "Usually the cabin filter is clogged. This is the easiest A/C problem to solve.",
  "Meist ist der Innenraumfilter verstopft. Das ist am einfachsten zu beheben.",
  "Чаще всего забит салонный фильтр. Это самая простая проблема."
 ],
 "Dururken soğutmuyor…": [
  "No cooling when stopped…",
  "Im Stand kühlt sie nicht…",
  "На месте не холодит…"
 ],
 "Hareket hâlinde düzeliyorsa fan veya kirli kondenser akla gelir.": [
  "If it improves while driving, suspect the fan or a dirty condenser.",
  "Wird es beim Fahren besser, liegt es oft am Lüfter oder am verschmutzten Kondensator.",
  "Если в движении становится лучше, возможны вентилятор или грязный конденсатор."
 ],
 "Fan · Kondenser": [
  "Fan · Condenser",
  "Lüfter · Kondensator",
  "Вентилятор · Конденсатор"
 ],
 "İlk açılışta kötü koku…": [
  "A bad smell at start-up…",
  "Schlechter Geruch beim Einschalten…",
  "Неприятный запах при включении…"
 ],
 "Nemli kalan petekte bakteri ve küf oluşur. Filtre değişimi ve ozon birlikte düşünülmelidir.": [
  "Bacteria and mould grow on the damp evaporator. Consider a new filter and ozone together.",
  "Am feuchten Verdampfer bilden sich Bakterien und Schimmel. Filterwechsel und Ozon gehören zusammen.",
  "На влажном испарителе растут бактерии и плесень. Замену фильтра и озонирование лучше делать вместе."
 ],
 "Filtre · Ozon": [
  "Filter · Ozone",
  "Filter · Ozon",
  "Фильтр · Озон"
 ],
 "En doğru zaman: mart – mayıs": [
  "The best time: March – May",
  "Die beste Zeit: März – Mai",
  "Лучшее время: март – май"
 ],
 "Sıcaklar başlamadan yaptırılan kontrol, Antalya yazında yolda kalan bir klimadan korur.": [
  "A check before the heat arrives helps you avoid A/C trouble in the Antalya summer.",
  "Eine Prüfung vor der Hitze beugt Klimaproblemen im Sommer in Antalya vor.",
  "Проверка до наступления жары поможет избежать проблем с кондиционером летом в Анталье."
 ],
 "Ayrıntılı klima rehberini okuyun": [
  "Read the detailed A/C guide (Turkish)",
  "Ausführlicher Klima-Ratgeber (Türkisch)",
  "Подробное руководство (на турецком)"
 ],
 "Arıza lambası yanarken yola devam edebilir miyim?": [
  "Can I keep driving with a warning light on?",
  "Darf ich mit leuchtender Warnlampe weiterfahren?",
  "Можно ли ехать с горящей лампой неисправности?"
 ],
 "Kırmızı uyarılarda güvenli bir yerde durun ve motoru kapatın. Sarı uyarılarda genellikle dikkatli şekilde servise ulaşılabilir; ancak motor arıza lambası yanıp sönüyorsa yola devam etmeyin.": [
  "If the light is red, stop somewhere safe and switch off the engine. With a yellow light you can usually drive carefully to a workshop, but do not continue if the engine light is flashing.",
  "Bei Rot halten Sie an einer sicheren Stelle und stellen den Motor ab. Bei Gelb können Sie meist vorsichtig zur Werkstatt fahren; blinkt die Motorkontrollleuchte, fahren Sie nicht weiter.",
  "При красной лампе остановитесь в безопасном месте и заглушите двигатель. При жёлтой обычно можно осторожно доехать до сервиса, но если лампа двигателя мигает, не продолжайте движение."
 ],
 "Direksiyon titremesi rottan mı balanstan mı olur?": [
  "Is steering vibration caused by alignment or balancing?",
  "Kommt Lenkradzittern von der Spur oder der Unwucht?",
  "Вибрация руля — это развал или балансировка?"
 ],
 "Belirli bir hızda başlayan titreme çoğunlukla balanstan, aracın sürekli bir yana çekmesi ise rot ayarından kaynaklanır. Titreme yalnızca frende oluyorsa disklere bakılmalıdır.": [
  "Vibration that starts at a certain speed is usually a balancing issue, while constant pulling to one side points to alignment. If it only shakes under braking, check the discs.",
  "Zittern ab einer bestimmten Geschwindigkeit deutet meist auf Unwucht hin, ständiges Ziehen zu einer Seite auf die Spur. Zittert es nur beim Bremsen, sollten die Scheiben geprüft werden.",
  "Вибрация на определённой скорости чаще связана с балансировкой, а постоянный увод в сторону — с развал-схождением. Если руль бьёт только при торможении, проверьте диски."
 ],
 "Servise gelmeden önce neye dikkat etmeliyim?": [
  "What should I note before coming in?",
  "Worauf sollte ich vor dem Besuch achten?",
  "Что отметить перед визитом в сервис?"
 ],
 "Belirtinin ne zaman ortaya çıktığını not edin: hangi hızda, soğukken mi sıcakken mi, frende mi dönüşte mi? Güvenliyse kısa bir ses veya video kaydı da teşhisi kolaylaştırır; kaydı sürüş sırasında siz çekmeyin.": [
  "Note when the symptom appears: at what speed, cold or warm, when braking or turning? A short audio or video clip also helps, if it is safe; do not record while you are driving.",
  "Notieren Sie, wann das Symptom auftritt: bei welcher Geschwindigkeit, kalt oder warm, beim Bremsen oder Lenken? Eine kurze Ton- oder Videoaufnahme hilft ebenfalls, wenn es sicher ist; filmen Sie nicht selbst während der Fahrt.",
  "Запомните, когда проявляется симптом: на какой скорости, на холодную или горячую, при торможении или в повороте. Поможет и короткая аудио- или видеозапись, если это безопасно; не снимайте сами за рулём."
 ],
 "Ses, titreme, koku ve uyarı lambaları aracın dilidir. Aşağıdaki işaretler ön fikir verir; kesin teşhis için aracın kontrol edilmesi gerekir.": [
  "Noises, vibrations, smells and warning lights are how a car speaks. The signs below give you a first idea; a firm diagnosis needs an inspection.",
  "Geräusche, Vibrationen, Gerüche und Warnlampen sind die Sprache des Autos. Die folgenden Zeichen geben eine erste Orientierung; für eine sichere Diagnose muss das Auto geprüft werden.",
  "Шумы, вибрации, запахи и лампы на панели — это язык автомобиля. Признаки ниже дают первое представление; для точного диагноза нужен осмотр."
 ],
 "Direksiyon, Fren ve Lastik": [
  "Steering, Brakes and Tyres",
  "Lenkung, Bremsen und Reifen",
  "Руль, тормоза и шины"
 ],
 "Yolda": [
  "What you feel",
  "Was Sie beim",
  "Что вы чувствуете"
 ],
 "hissettikleriniz.": [
  "on the road.",
  "Fahren spüren.",
  "на дороге."
 ],
 "Çukurda tak tak sesi…": [
  "Knocking over potholes…",
  "Klopfen bei Schlaglöchern…",
  "Стук на ямах…"
 ],
 "Rotil, rot başı, salıncak burcu veya amortisörde boşluk olabilir.": [
  "There may be play in a ball joint, tie-rod end, control arm bush or shock absorber.",
  "Möglich ist Spiel an Traggelenk, Spurstangenkopf, Querlenkerbuchse oder Stoßdämpfer.",
  "Возможен люфт шаровой, рулевого наконечника, сайлентблока рычага или амортизатора."
 ],
 "Ön Takım · Amortisör": [
  "Suspension · Shocks",
  "Fahrwerk · Dämpfer",
  "Подвеска · Амортизатор"
 ],
 "Kasisten sonra yaylanma…": [
  "Bouncing after bumps…",
  "Nachschwingen nach Bodenwellen…",
  "Раскачка после неровностей…"
 ],
 "Zayıflamış amortisör, lastiğin yola tutunmasını azaltır ve fren mesafesini uzatır.": [
  "Weak shock absorbers reduce tyre grip and lengthen the braking distance.",
  "Schwache Stoßdämpfer mindern die Haftung und verlängern den Bremsweg.",
  "Слабый амортизатор ухудшает сцепление шины с дорогой и удлиняет тормозной путь."
 ],
 "Devir artıyor, araç hızlanmıyor…": [
  "Revs rise, speed does not…",
  "Drehzahl steigt, Tempo nicht…",
  "Обороты растут, а скорость нет…"
 ],
 "Manuel vitesli araçta debriyajın kaçırdığını düşündürür.": [
  "On a manual car this suggests a slipping clutch.",
  "Beim Schaltwagen deutet das auf eine rutschende Kupplung hin.",
  "На механике это указывает на пробуксовку сцепления."
 ],
 "Klima soğutmuyor…": [
  "The A/C does not cool…",
  "Die Klima kühlt nicht…",
  "Кондиционер не холодит…"
 ],
 "Gaz kaçağı, tıkalı polen filtresi veya fan arızası olabilir.": [
  "It could be a gas leak, a clogged cabin filter or a faulty fan.",
  "Möglich sind ein Leck, ein verstopfter Innenraumfilter oder ein defekter Lüfter.",
  "Возможны утечка газа, забитый салонный фильтр или неисправность вентилятора."
 ],
 "Uyarı Lambaları": [
  "Warning Lights",
  "Warnlampen",
  "Контрольные лампы"
 ],
 "Lambanın": [
  "The colour",
  "Die Farbe",
  "Цвет лампы"
 ],
 "rengine bakın.": [
  "tells you a lot.",
  "sagt viel aus.",
  "говорит о многом."
 ],
 "Kırmızı: güvenli yerde durun": [
  "Red: stop somewhere safe",
  "Rot: sicher anhalten",
  "Красный: остановитесь в безопасном месте"
 ],
 "Yola devam etmek ağır hasara veya kazaya yol açabilir.": [
  "Driving on can cause serious damage or an accident.",
  "Weiterfahren kann schwere Schäden oder einen Unfall verursachen.",
  "Продолжение движения может привести к серьёзной поломке или аварии."
 ],
 "Yağ basıncı: motoru hemen kapatın": [
  "Oil pressure: switch off the engine at once",
  "Öldruck: Motor sofort abstellen",
  "Давление масла: сразу заглушите двигатель"
 ],
 "Hararet: motor soğumadan kapağı açmayın": [
  "Overheating: do not open the cap until the engine cools",
  "Überhitzung: Deckel erst nach dem Abkühlen öffnen",
  "Перегрев: не открывайте крышку, пока двигатель не остынет"
 ],
 "Fren: el freni kapalıysa kontrol ettirin": [
  "Brakes: if the handbrake is off, have them checked",
  "Bremse: bei gelöster Handbremse prüfen lassen",
  "Тормоза: если ручник отпущен, проверьте систему"
 ],
 "Sarı: kısa sürede kontrol": [
  "Yellow: check it soon",
  "Gelb: bald prüfen lassen",
  "Жёлтый: проверьте в ближайшее время"
 ],
 "Genellikle dikkatli sürüşle servise ulaşabilirsiniz, ama ertelemeyin.": [
  "You can usually drive carefully to a workshop, but do not put it off.",
  "Meist können Sie vorsichtig zur Werkstatt fahren, aber schieben Sie es nicht auf.",
  "Обычно можно осторожно доехать до сервиса, но не откладывайте."
 ],
 "Motor arıza lambası: yanıp sönüyorsa durun": [
  "Engine light: stop if it is flashing",
  "Motorkontrollleuchte: bei Blinken anhalten",
  "Лампа двигателя: если мигает, остановитесь"
 ],
 "Lastik basıncı: dört lastiği de ölçün": [
  "Tyre pressure: check all four tyres",
  "Reifendruck: alle vier Reifen messen",
  "Давление в шинах: проверьте все четыре"
 ],
 "Balata aşınması: değişim için randevu alın": [
  "Pad wear: book a replacement",
  "Belagverschleiß: Termin zum Wechsel vereinbaren",
  "Износ колодок: запишитесь на замену"
 ],
 "Belirti ve aciliyet tablosuna bakın": [
  "See the symptom and urgency table (Turkish)",
  "Tabelle: Symptome und Dringlichkeit (Türkisch)",
  "Таблица симптомов и срочности (на турецком)"
 ],
 "Fırsatları": [
  "Catch the",
  "Angebote",
  "Не пропустите"
 ],
 "kaçırmayın.": [
  "offers.",
  "nicht verpassen.",
  "акции."
 ],
 "Güncel kampanya ve duyurularımızı Instagram hesabımızda paylaşıyoruz. Aracınıza uygun bir fırsat olup olmadığını WhatsApp'tan sorabilirsiniz.": [
  "We share our current offers and news on Instagram. You can ask on WhatsApp whether there is an offer that suits your car.",
  "Aktuelle Angebote und Neuigkeiten teilen wir auf Instagram. Ob es ein passendes Angebot für Ihr Auto gibt, erfahren Sie per WhatsApp.",
  "Текущие акции и новости мы публикуем в Instagram. Узнать, есть ли предложение для вашего автомобиля, можно в WhatsApp."
 ],
 "Instagram'da takip edin": [
  "Follow us on Instagram",
  "Auf Instagram folgen",
  "Подписаться в Instagram"
 ],
 "Güncel kampanyayı sorun": [
  "Ask about current offers",
  "Aktuelle Angebote erfragen",
  "Узнать об акциях"
 ],
 "Mevsim Takvimi": [
  "Seasonal Calendar",
  "Saisonkalender",
  "Сезонный календарь"
 ],
 "Hangi bakım": [
  "Which service,",
  "Welcher Service",
  "Какое обслуживание"
 ],
 "ne zaman?": [
  "and when?",
  "wann?",
  "и когда?"
 ],
 "Yoğunluk başlamadan gelmek, hem randevu hem parça bulmayı kolaylaştırır.": [
  "Coming in before the rush makes it easier to get an appointment and the right parts.",
  "Wer vor dem Andrang kommt, bekommt leichter Termin und Teile.",
  "До начала сезона проще записаться и найти нужные детали."
 ],
 "Mart – Mayıs": [
  "March – May",
  "März – Mai",
  "Март – май"
 ],
 "Klima kontrolü, polen filtresi ve yaz lastiğine geçiş.": [
  "A/C check, cabin filter and the switch to summer tyres.",
  "Klimaprüfung, Innenraumfilter und Wechsel auf Sommerreifen.",
  "Проверка кондиционера, салонный фильтр и летние шины."
 ],
 "Haziran – Ağustos": [
  "June – August",
  "Juni – August",
  "Июнь – август"
 ],
 "Uzun yol öncesi yağ, fren ve lastik basıncı kontrolü.": [
  "Oil, brakes and tyre pressure check before long trips.",
  "Öl, Bremsen und Reifendruck vor langen Fahrten prüfen.",
  "Масло, тормоза и давление в шинах перед дальней дорогой."
 ],
 "Eylül – Kasım": [
  "September – November",
  "September – November",
  "Сентябрь – ноябрь"
 ],
 "İlk yağmurlardan önce lastik, silecek ve fren kontrolü.": [
  "Tyres, wipers and brakes before the first rains.",
  "Reifen, Wischer und Bremsen vor dem ersten Regen.",
  "Шины, дворники и тормоза до первых дождей."
 ],
 "Aralık – Şubat": [
  "December – February",
  "Dezember – Februar",
  "Декабрь – февраль"
 ],
 "Yayla ve şehir dışı yolculukları için kış lastiği.": [
  "Winter tyres for trips to the mountains and out of town.",
  "Winterreifen für Fahrten in die Berge und aus der Stadt.",
  "Зимние шины для поездок в горы и за город."
 ],
 "Bize ulaşın": [
  "Contact us",
  "Kontakt aufnehmen",
  "Связаться с нами"
 ],
 "Otomotiv Teknikeri": [
  "Automotive Technician",
  "Kfz-Techniker",
  "Автотехник"
 ],
 "Sitedeki bakım ve tamir rehberlerini de İbrahim Koru imzasıyla yayınlıyoruz. Böylece servise gelmeden önce neyle karşılaşacağınızı bilirsiniz.": [
  "The maintenance and repair guides on this site are also published under İbrahim Koru's name, so you know what to expect before you visit.",
  "Auch die Ratgeber auf dieser Website erscheinen unter dem Namen von İbrahim Koru. So wissen Sie vor dem Besuch, was Sie erwartet.",
  "Руководства по обслуживанию и ремонту на сайте также выходят под именем Ибрагима Кору, чтобы вы заранее знали, чего ожидать."
 ],
 "Çalışma Anlayışımız": [
  "Our Approach",
  "Unsere Arbeitsweise",
  "Наш подход"
 ],
 "Güven,": [
  "Trust is built",
  "Vertrauen entsteht",
  "Доверие строится"
 ],
 "açık konuşmakla başlar.": [
  "on plain talk.",
  "durch klare Worte.",
  "на честном разговоре."
 ],
 "Söz verdiğimiz": [
  "What you can",
  "Worauf Sie",
  "На что вы"
 ],
 "şeyler": [
  "expect",
  "zählen können",
  "можете рассчитывать"
 ],
 "Lastik ve mekanik": [
  "Tyres and mechanics",
  "Reifen und Mechanik",
  "Шины и механика"
 ],
 "tek yerde": [
  "in one place",
  "an einem Ort",
  "в одном месте"
 ],
 "Lastiğinizi değiştirirken fren, ön takım veya yağ gibi ihtiyaçlarınız için başka bir servise gitmeniz gerekmez. Hepsine aynı yerde bakarız.": [
  "When you change your tyres, you do not need another workshop for brakes, suspension or oil. We take care of it all in one place.",
  "Beim Reifenwechsel brauchen Sie für Bremsen, Fahrwerk oder Öl keine andere Werkstatt. Wir kümmern uns an einem Ort um alles.",
  "Меняя шины, не нужно ехать в другой сервис ради тормозов, подвески или масла. Мы сделаем всё в одном месте."
 ],
 "Tüm hizmetler": [
  "All services",
  "Alle Leistungen",
  "Все услуги"
 ],
 "Tanışalım.": [
  "Come and meet us.",
  "Lernen wir uns kennen.",
  "Давайте знакомиться."
 ],
 "Kepez Yeşil Antalya Sanayi Sitesi'nde, Hazar Petrol'ün arkasındayız.": [
  "We are at the Yeşil Antalya Industrial Estate in Kepez, behind Hazar Petrol.",
  "Sie finden uns im Industriegebiet Yeşil Antalya in Kepez, hinter Hazar Petrol.",
  "Мы в промзоне Yeşil Antalya в Кепезе, за заправкой Hazar Petrol."
 ],
 "Kepez Yeşil Antalya Sanayi Sitesi'nde, Hazar Petrol'ün arkasındayız. Pazartesiden cumartesiye 08:00–18:00 arası açığız.": [
  "We are at the Yeşil Antalya Industrial Estate in Kepez, behind Hazar Petrol. Open Monday to Saturday, 08:00–18:00.",
  "Sie finden uns im Industriegebiet Yeşil Antalya in Kepez, hinter Hazar Petrol. Geöffnet Montag bis Samstag, 08:00–18:00.",
  "Мы в промзоне Yeşil Antalya в Кепезе, за Hazar Petrol. Работаем с понедельника по субботу, 08:00–18:00."
 ],
 "Aramadan Önce": [
  "Before You Call",
  "Vor dem Anruf",
  "Перед звонком"
 ],
 "Dört bilgi,": [
  "Four details,",
  "Vier Angaben,",
  "Четыре детали —"
 ],
 "hızlı cevap.": [
  "a quick answer.",
  "schnelle Antwort.",
  "быстрый ответ."
 ],
 "Bunları hazır tutarsanız doğru parçayı ve süreyi ilk görüşmede konuşabiliriz.": [
  "With these at hand we can discuss the right part and the time needed on the first call.",
  "Mit diesen Angaben klären wir Teil und Dauer schon beim ersten Gespräch.",
  "С этими данными мы обсудим нужную деталь и сроки уже при первом разговоре."
 ],
 "Araç bilgisi": [
  "Vehicle details",
  "Fahrzeugdaten",
  "Данные автомобиля"
 ],
 "Marka, model, yıl ve motor tipi. Ruhsatta yazar.": [
  "Make, model, year and engine type. They are on the registration document.",
  "Marke, Modell, Baujahr und Motor. Sie stehen im Fahrzeugschein.",
  "Марка, модель, год и двигатель. Указаны в техпаспорте."
 ],
 "Lastik ebadı": [
  "Tyre size",
  "Reifengröße",
  "Размер шин"
 ],
 "Lastiğin yanağında yazar; örneğin 205/55 R16.": [
  "It is on the tyre sidewall, for example 205/55 R16.",
  "Steht auf der Reifenflanke, zum Beispiel 205/55 R16.",
  "Указан на боковине шины, например 205/55 R16."
 ],
 "Kilometre": [
  "Mileage",
  "Kilometerstand",
  "Пробег"
 ],
 "Güncel kilometre ve biliyorsanız son bakım tarihi.": [
  "Current mileage and, if you know it, the last service date.",
  "Aktueller Stand und, falls bekannt, das Datum der letzten Inspektion.",
  "Текущий пробег и, если знаете, дата последнего ТО."
 ],
 "Şikâyetiniz": [
  "The problem",
  "Das Problem",
  "Проблема"
 ],
 "Ses, titreme veya lamba: ne zaman ve nasıl ortaya çıkıyor?": [
  "Noise, vibration or light: when and how does it appear?",
  "Geräusch, Vibration oder Lampe: wann und wie tritt es auf?",
  "Шум, вибрация или лампа: когда и как проявляется?"
 ],
 "Yazmak daha mı kolay?": [
  "Prefer to write?",
  "Lieber schreiben?",
  "Удобнее написать?"
 ],
 "WhatsApp'tan fotoğraf da gönderebilirsiniz.": [
  "You can also send photos on WhatsApp.",
  "Per WhatsApp können Sie auch Fotos senden.",
  "В WhatsApp можно отправить и фото."
 ]
}, m = {
 "/hizmetler/": {
  "tr": {
   "title": "Oto Servis Hizmetleri: Lastik, Bakım, Tamir | Koru Oto",
   "desc": "Koru Oto hizmetleri: lastik ve jant, rot balans, periyodik bakım, yağ, triger, debriyaj, fren, ön takım, amortisör ve klima. Kepez/Antalya'da tek çatı altında."
  },
  "en": {
   "title": "Car Services: Tyres, Maintenance, Repairs | Koru Oto",
   "desc": "Koru Oto services in Kepez, Antalya: tyres and rims, wheel alignment, maintenance, oil, timing belt, clutch, brakes, suspension, shock absorbers and A/C."
  },
  "de": {
   "title": "Kfz-Leistungen: Reifen, Wartung, Reparatur | Koru Oto",
   "desc": "Leistungen von Koru Oto in Kepez, Antalya: Reifen und Felgen, Achsvermessung, Inspektion, Öl, Zahnriemen, Kupplung, Bremsen, Fahrwerk, Stoßdämpfer und Klima."
  },
  "ru": {
   "title": "Услуги автосервиса: шины, ТО, ремонт | Koru Oto",
   "desc": "Услуги Koru Oto в Кепезе, Анталья: шины и диски, развал-схождение, ТО, масло, ГРМ, сцепление, тормоза, подвеска, амортизаторы и кондиционер."
  }
 },
 "/klima/": {
  "tr": {
   "title": "Oto Klima Bakımı ve Gaz Dolumu Kepez/Antalya | Koru Oto",
   "desc": "Kepez'de oto klima bakımı: basınç ve kaçak kontrolü, gaz dolumu, polen filtresi değişimi, ozon ile dezenfeksiyon. Klimanız soğutmuyorsa 0538 358 66 36."
  },
  "en": {
   "title": "Car A/C Service and Gas Refill in Kepez | Koru Oto",
   "desc": "Car A/C service in Kepez, Antalya: pressure and leak check, gas refill, cabin filter replacement and ozone disinfection. Call 0538 358 66 36."
  },
  "de": {
   "title": "Klimaservice und Befüllung in Kepez/Antalya | Koru Oto",
   "desc": "Klimaservice in Kepez, Antalya: Druck- und Leckprüfung, Befüllung, Innenraumfilter und Ozon-Desinfektion. Telefon: 0538 358 66 36."
  },
  "ru": {
   "title": "Заправка и обслуживание автокондиционера | Koru Oto",
   "desc": "Автокондиционеры в Кепезе, Анталья: проверка давления и утечек, заправка, замена салонного фильтра и озонирование. Телефон: 0538 358 66 36."
  }
 },
 "/ariza-belirtileri/": {
  "tr": {
   "title": "Araç Arıza Belirtileri: Ses, Titreme, Uyarı | Koru Oto",
   "desc": "Direksiyon titremesi, fren sesi, aracın çekmesi, debriyaj kaçırması ve uyarı lambaları ne anlatır? Belirtiye göre olası nedenler ve yapmanız gerekenler."
  },
  "en": {
   "title": "Car Warning Signs: Noises, Vibration, Lights | Koru Oto",
   "desc": "What do steering vibration, brake noise, pulling, a slipping clutch and warning lights mean? Likely causes by symptom and what to do next."
  },
  "de": {
   "title": "Warnzeichen am Auto: Geräusche, Lampen | Koru Oto",
   "desc": "Was bedeuten Lenkradzittern, Bremsgeräusche, Ziehen, rutschende Kupplung und Warnlampen? Mögliche Ursachen und was zu tun ist."
  },
  "ru": {
   "title": "Признаки неисправности авто: шум, вибрация | Koru Oto",
   "desc": "О чём говорят вибрация руля, шум тормозов, увод в сторону, пробуксовка сцепления и лампы на панели? Возможные причины и что делать."
  }
 },
 "/kampanyalar/": {
  "tr": {
   "title": "Kampanyalar ve Duyurular: Lastik, Bakım | Koru Oto Kepez",
   "desc": "Koru Oto kampanya ve duyuruları Instagram'da. Güncel lastik, yağ değişimi ve klima bakımı fırsatlarını sormak için WhatsApp'tan yazın. Kepez / Antalya."
  },
  "en": {
   "title": "Offers and News: Tyres, Maintenance | Koru Oto",
   "desc": "Koru Oto shares offers and news on Instagram. Message us on WhatsApp to ask about current tyre, oil change and A/C offers. Kepez / Antalya."
  },
  "de": {
   "title": "Angebote und Neuigkeiten: Reifen, Service | Koru Oto",
   "desc": "Angebote und Neuigkeiten von Koru Oto gibt es auf Instagram. Aktuelle Angebote zu Reifen, Ölwechsel und Klima erfragen Sie per WhatsApp. Kepez / Antalya."
  },
  "ru": {
   "title": "Акции и новости: шины, обслуживание | Koru Oto",
   "desc": "Акции и новости Koru Oto публикуются в Instagram. О текущих предложениях по шинам, маслу и кондиционеру спросите в WhatsApp. Кепез / Анталья."
  }
 },
 "/hakkimizda/": {
  "tr": {
   "title": "Hakkımızda: İbrahim Koru ve LastikPark Extra | Koru Oto",
   "desc": "Koru Oto, Kepez Yeşil Antalya Sanayi Sitesi'nde Otomotiv Teknikeri İbrahim Koru öncülüğünde lastik, mekanik ve bakım hizmeti veren LastikPark Extra noktasıdır."
  },
  "en": {
   "title": "About Us: İbrahim Koru and LastikPark | Koru Oto",
   "desc": "Koru Oto is a LastikPark Extra workshop in Kepez, Antalya, led by automotive technician İbrahim Koru, for tyres, mechanical repairs and maintenance."
  },
  "de": {
   "title": "Über uns: İbrahim Koru und LastikPark | Koru Oto",
   "desc": "Koru Oto ist eine LastikPark-Extra-Werkstatt in Kepez, Antalya, unter Leitung von Kfz-Techniker İbrahim Koru: Reifen, Mechanik und Wartung."
  },
  "ru": {
   "title": "О нас: Ибрагим Кору и LastikPark | Koru Oto",
   "desc": "Koru Oto — сервис LastikPark Extra в Кепезе, Анталья, под руководством автотехника Ибрагима Кору: шины, ремонт и обслуживание."
  }
 },
 "/iletisim/": {
  "tr": {
   "title": "İletişim: Adres, Telefon ve Yol Tarifi | Koru Oto Kepez",
   "desc": "Koru Oto: Yeşil Antalya San. Sit. 3189 Sk. 1. Blok No:17, Kepez/Antalya. Servis 0538 358 66 36, lastik ve WhatsApp 0505 028 07 70. Pzt–Cmt 08:00–18:00."
  },
  "en": {
   "title": "Contact: Address, Phone and Directions | Koru Oto",
   "desc": "Koru Oto, Yeşil Antalya Industrial Estate, Kepez/Antalya. Service 0538 358 66 36, tyres and WhatsApp 0505 028 07 70. Mon–Sat 08:00–18:00."
  },
  "de": {
   "title": "Kontakt: Adresse, Telefon und Anfahrt | Koru Oto",
   "desc": "Koru Oto, Industriegebiet Yeşil Antalya, Kepez/Antalya. Service 0538 358 66 36, Reifen und WhatsApp 0505 028 07 70. Mo–Sa 08:00–18:00."
  },
  "ru": {
   "title": "Контакты: адрес, телефон и маршрут | Koru Oto",
   "desc": "Koru Oto, промзона Yeşil Antalya, Кепез/Анталья. Сервис 0538 358 66 36, шины и WhatsApp 0505 028 07 70. Пн–Сб 08:00–18:00."
  }
 }
};
  for (var k in t) if (!K.t[k]) K.t[k] = t[k];
  K.meta = m[location.pathname.replace(/index\.html$/, '')] || {};
})();
