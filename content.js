/* =========================================================================
   ТЕКСТИ, КОНТАКТИ ТА ЦІНИ САЙТУ — МІНЯЙТЕ ТУТ
   -------------------------------------------------------------------------
   Як редагувати з телефона:
   1) GitHub → цей файл → значок олівця ✏️ (Edit).
   2) Міняйте ТІЛЬКИ текст усередині лапок "...". Самі лапки, коми,
      двокрапки та дужки не чіпайте.
   3) Якщо в тексті потрібні лапки — пишіть «ось такі», а не "такі".
   4) Внизу натисніть "Commit changes". Сайт оновиться за 1–2 хвилини.
   ========================================================================= */

/* ---------- КОНТАКТИ ---------- */
const SITE = {
  phone:    "+39 351 397 5476",            // телефон і WhatsApp (з +39)
  telegram: "https://t.me/VipTransferIt",  // посилання на Telegram
  email:    "",                            // пошта (порожньо = не показувати)

  /* ---------- ТЕКСТИ (4 мови) ---------- */
  texts: {

    /* ===== АНГЛІЙСЬКА (її бачить Google першою) ===== */
    en: {
      // назва сайту в Google і на вкладці браузера (до ~65 символів)
      seo_title: "Milan Airport Transfer — Private Transfers from Malpensa, Linate & Bergamo",
      // опис під назвою в Google (до ~160 символів)
      seo_description: "Private transfers from Malpensa, Linate and Bergamo airports to Milan, Lake Como, Lake Maggiore and all of Italy. Meet & greet with a name sign, fixed prices, book on WhatsApp 24/7.",
      // маленький золотий напис над заголовком
      hero_kicker: "Milan Airport Transfer",
      // головний заголовок на першому екрані
      hero_h1: "Private transfers from Milan airports",
      // 3 короткі пункти під заголовком
      hero_p1: "Driver meets you with a name sign",
      hero_p2: "Price agreed in advance",
      hero_p3: "Malpensa · Linate · Bergamo",
      // текст під пунктами
      hero_subtitle2: "Private transfers from Malpensa, Linate and Bergamo airports to any address in Milan, the lakes and all over Italy.",
      // кнопка
      hero_cta: "Book a ride",
      // блок «Ласкаво просимо»
      welcome_title: "Welcome",
      welcome_lead: "Milan Airport Transfer — private chauffeur transfers from Milan's airports and across Northern Italy.",
      welcome_text1: "Clean modern cars, punctual drivers and a fixed price you know before the ride. Your driver meets you in the arrivals hall with a name sign, helps with your luggage and takes you right to your hotel door.",
      welcome_text2: "We drive from Malpensa, Linate and Bergamo (Orio al Serio) to Milan, Lake Como, Lake Maggiore and Lake Garda, the Serravalle and FoxTown outlets, and on to Switzerland, France and Austria.",
      // великі цифри (24/7, 3, Фікс, 6...)
      hl1: "reachable on WhatsApp",
      hl2: "Milan airports",
      hl3_big: "Fixed",
      hl3: "price, no extras",
      hl4: "car classes — from sedan to minibus",
      hl5: "we speak your language",
      // послуги: заголовок і текст
      ms1_t: "Airport pickup",
      ms1_p: "Malpensa, Linate, Orio al Serio: your driver waits in arrivals with a name sign and takes you straight to your address.",
      ms2_t: "Rides to the lakes",
      ms2_p: "Como, Bellagio, Stresa, Garda — from the plane to your lakeside hotel with no trains or ferries to change.",
      ms3_t: "Outlet shopping",
      ms3_p: "Serravalle, FoxTown, Fidenza Village: we drop you off in the morning and pick you up with your bags whenever you say.",
      ms4_t: "Driver for the day",
      ms4_p: "Business meetings, weddings or a tour of Milan — a car with a driver at an hourly rate.",
      // блок «Швидке бронювання»
      qb_title: "Quick booking",
      qb_text: "Need a last-minute ride? Message us on WhatsApp — we'll confirm the car and price within minutes.",
      // примітка під таблицею цін
      prices_note: "Prices are per car, not per person, one way. For other destinations use the calculator or message us on WhatsApp.",
    },

    /* ===== УКРАЇНСЬКА ===== */
    uk: {
      // назва сайту в Google і на вкладці браузера (до ~65 символів)
      seo_title: "Трансфер з аеропортів Мілана — Мальпенса, Лінате, Бергамо | Milan Airport Transfer",
      // опис під назвою в Google (до ~160 символів)
      seo_description: "Приватний трансфер з аеропортів Мальпенса, Лінате та Бергамо до Мілана, на озера Комо й Маджоре та по всій Італії. Водій зустріне з табличкою, фіксована ціна, бронювання у WhatsApp 24/7.",
      // маленький золотий напис над заголовком
      hero_kicker: "Milan Airport Transfer",
      // головний заголовок на першому екрані
      hero_h1: "Трансфер з аеропортів Мілана",
      // 3 короткі пункти під заголовком
      hero_p1: "Водій зустріне з табличкою",
      hero_p2: "Ціна відома заздалегідь",
      hero_p3: "Мальпенса · Лінате · Бергамо",
      // текст під пунктами
      hero_subtitle2: "Приватні трансфери з аеропортів Мальпенса, Лінате й Бергамо до будь-якої адреси в Мілані, на озера та по всій Італії.",
      // кнопка
      hero_cta: "Забронювати поїздку",
      // блок «Ласкаво просимо»
      welcome_title: "Ласкаво просимо",
      welcome_lead: "Milan Airport Transfer — приватні трансфери з водієм з аеропортів Мілана та по всій Північній Італії.",
      welcome_text1: "Охайні сучасні авто, пунктуальні водії та фіксована ціна, яку ви знаєте ще до поїздки. Водій зустріне вас у залі прильоту з табличкою, допоможе з багажем і довезе просто до дверей готелю.",
      welcome_text2: "Возимо з Мальпенси, Лінате та Бергамо (Оріо-аль-Серіо) до Мілана, на озера Комо, Маджоре та Гарда, в аутлети Серравалле та FoxTown, а також у Швейцарію, Францію та Австрію.",
      // великі цифри (24/7, 3, Фікс, 6...)
      hl1: "на зв'язку у WhatsApp",
      hl2: "аеропорти Мілана",
      hl3_big: "Фікс",
      hl3: "ціна без доплат",
      hl4: "класів авто — від седана до мікроавтобуса",
      hl5: "спілкуємося вашою мовою",
      // послуги: заголовок і текст
      ms1_t: "Зустріч в аеропорту",
      ms1_p: "Мальпенса, Лінате, Оріо-аль-Серіо: водій чекає в залі прильоту з табличкою і везе просто до вашої адреси.",
      ms2_t: "Поїздки на озера",
      ms2_p: "Комо, Белладжо, Стреза, Гарда — прямо з літака до готелю на березі, без пересадок на потяги й пороми.",
      ms3_t: "Шопінг в аутлетах",
      ms3_p: "Серравалле, FoxTown, Fidenza Village: відвеземо зранку й заберемо з покупками, коли скажете.",
      ms4_t: "Водій на день",
      ms4_p: "Ділові зустрічі, весілля чи екскурсії по Мілану — авто з водієм за погодинним тарифом.",
      // блок «Швидке бронювання»
      qb_title: "Швидке бронювання",
      qb_text: "Потрібна поїздка в останню хвилину? Напишіть нам у WhatsApp — підтвердимо авто й ціну за кілька хвилин.",
      // примітка під таблицею цін
      prices_note: "Ціни за авто, а не за пасажира, в одну сторону. Для інших напрямків скористайтеся калькулятором або напишіть нам у WhatsApp.",
    },

    /* ===== ІТАЛІЙСЬКА ===== */
    it: {
      // назва сайту в Google і на вкладці браузера (до ~65 символів)
      seo_title: "Transfer Aeroporti Milano — Malpensa, Linate, Bergamo | Milan Airport Transfer",
      // опис під назвою в Google (до ~160 символів)
      seo_description: "Transfer privati dagli aeroporti di Malpensa, Linate e Bergamo verso Milano, il Lago di Como, il Lago Maggiore e tutta Italia. Autista con cartello, prezzo fisso, prenotazione su WhatsApp 24/7.",
      // маленький золотий напис над заголовком
      hero_kicker: "Milan Airport Transfer",
      // головний заголовок на першому екрані
      hero_h1: "Transfer dagli aeroporti di Milano",
      // 3 короткі пункти під заголовком
      hero_p1: "L'autista ti aspetta con un cartello",
      hero_p2: "Prezzo concordato in anticipo",
      hero_p3: "Malpensa · Linate · Bergamo",
      // текст під пунктами
      hero_subtitle2: "Transfer privati dagli aeroporti di Malpensa, Linate e Bergamo verso qualsiasi indirizzo a Milano, sui laghi e in tutta Italia.",
      // кнопка
      hero_cta: "Prenota il viaggio",
      // блок «Ласкаво просимо»
      welcome_title: "Benvenuti",
      welcome_lead: "Milan Airport Transfer — transfer privati con autista dagli aeroporti di Milano e in tutto il Nord Italia.",
      welcome_text1: "Auto moderne e curate, autisti puntuali e un prezzo fisso che conosci prima del viaggio. L'autista ti aspetta agli arrivi con un cartello, ti aiuta con i bagagli e ti porta fino alla porta dell'hotel.",
      welcome_text2: "Colleghiamo Malpensa, Linate e Bergamo (Orio al Serio) con Milano, il Lago di Como, il Lago Maggiore e il Lago di Garda, gli outlet di Serravalle e FoxTown, e anche Svizzera, Francia e Austria.",
      // великі цифри (24/7, 3, Фікс, 6...)
      hl1: "raggiungibili su WhatsApp",
      hl2: "aeroporti di Milano",
      hl3_big: "Fisso",
      hl3: "prezzo senza extra",
      hl4: "classi di auto — dalla berlina al minibus",
      hl5: "parliamo la tua lingua",
      // послуги: заголовок і текст
      ms1_t: "Accoglienza in aeroporto",
      ms1_p: "Malpensa, Linate, Orio al Serio: l'autista ti aspetta agli arrivi con un cartello e ti porta direttamente al tuo indirizzo.",
      ms2_t: "Viaggi ai laghi",
      ms2_p: "Como, Bellagio, Stresa, Garda — dall'aereo all'hotel sul lago, senza cambi di treni o traghetti.",
      ms3_t: "Shopping agli outlet",
      ms3_p: "Serravalle, FoxTown, Fidenza Village: ti accompagniamo al mattino e ti riprendiamo con gli acquisti quando vuoi.",
      ms4_t: "Autista per la giornata",
      ms4_p: "Riunioni di lavoro, matrimoni o un giro di Milano — auto con autista a tariffa oraria.",
      // блок «Швидке бронювання»
      qb_title: "Prenotazione rapida",
      qb_text: "Ti serve un transfer all'ultimo minuto? Scrivici su WhatsApp — confermiamo auto e prezzo in pochi minuti.",
      // примітка під таблицею цін
      prices_note: "Prezzi per auto, non a persona, solo andata. Per altre destinazioni usa il calcolatore o scrivici su WhatsApp.",
    },

    /* ===== РОСІЙСЬКА ===== */
    ru: {
      // назва сайту в Google і на вкладці браузера (до ~65 символів)
      seo_title: "Трансфер из аэропортов Милана — Мальпенса, Линате, Бергамо | Milan Airport Transfer",
      // опис під назвою в Google (до ~160 символів)
      seo_description: "Частный трансфер из аэропортов Мальпенса, Линате и Бергамо в Милан, на озёра Комо и Маджоре и по всей Италии. Водитель встретит с табличкой, фиксированная цена, бронирование в WhatsApp 24/7.",
      // маленький золотий напис над заголовком
      hero_kicker: "Milan Airport Transfer",
      // головний заголовок на першому екрані
      hero_h1: "Трансфер из аэропортов Милана",
      // 3 короткі пункти під заголовком
      hero_p1: "Водитель встретит с табличкой",
      hero_p2: "Цена известна заранее",
      hero_p3: "Мальпенса · Линате · Бергамо",
      // текст під пунктами
      hero_subtitle2: "Частные трансферы из аэропортов Мальпенса, Линате и Бергамо по любому адресу в Милане, на озёра и по всей Италии.",
      // кнопка
      hero_cta: "Забронировать поездку",
      // блок «Ласкаво просимо»
      welcome_title: "Добро пожаловать",
      welcome_lead: "Milan Airport Transfer — частные трансферы с водителем из аэропортов Милана и по всей Северной Италии.",
      welcome_text1: "Ухоженные современные авто, пунктуальные водители и фиксированная цена, которую вы знаете ещё до поездки. Водитель встретит вас в зале прилёта с табличкой, поможет с багажом и довезёт прямо до дверей отеля.",
      welcome_text2: "Возим из Мальпенсы, Линате и Бергамо (Орио-аль-Серио) в Милан, на озёра Комо, Маджоре и Гарда, в аутлеты Серравалле и FoxTown, а также в Швейцарию, Францию и Австрию.",
      // великі цифри (24/7, 3, Фікс, 6...)
      hl1: "на связи в WhatsApp",
      hl2: "аэропорта Милана",
      hl3_big: "Фикс",
      hl3: "цена без доплат",
      hl4: "классов авто — от седана до микроавтобуса",
      hl5: "говорим на вашем языке",
      // послуги: заголовок і текст
      ms1_t: "Встреча в аэропорту",
      ms1_p: "Мальпенса, Линате, Орио-аль-Серио: водитель ждёт в зале прилёта с табличкой и везёт прямо по вашему адресу.",
      ms2_t: "Поездки на озёра",
      ms2_p: "Комо, Белладжо, Стреза, Гарда — прямо из самолёта в отель на берегу, без пересадок на поезда и паромы.",
      ms3_t: "Шопинг в аутлетах",
      ms3_p: "Серравалле, FoxTown, Fidenza Village: отвезём утром и заберём с покупками, когда скажете.",
      ms4_t: "Водитель на день",
      ms4_p: "Деловые встречи, свадьбы или экскурсии по Милану — авто с водителем по почасовому тарифу.",
      // блок «Швидке бронювання»
      qb_title: "Быстрое бронирование",
      qb_text: "Нужна поездка в последнюю минуту? Напишите нам в WhatsApp — подтвердим авто и цену за несколько минут.",
      // примітка під таблицею цін
      prices_note: "Цены за автомобиль, а не за пассажира, в одну сторону. Для других направлений воспользуйтесь калькулятором или напишите нам в WhatsApp.",
    },
  }
};

/* ---------- ЦІНИ ----------
   price — ціна «від» за Економ, в євро, з Мілана. Інші класи в таблиці
   цін рахуються автоматично (Бізнес ×1.71, VIP мінівен ×2.57).
   Міняйте тільки числа після price: */
const POPULAR = [
  { name:"Milano Malpensa (MXP)", price:79, img:"images/destinations/malpensa.jpg" },
  { name:"Bergamo Orio al Serio (BGY)", price:79, img:"images/destinations/bergamo.jpg" },
  { name:"Milano Linate (LIN)", price:49, img:"images/destinations/linate.jpg" },
  { name:"Lago di Como", price:79, img:"images/destinations/como.jpg" },
  { name:"Stresa (Lago Maggiore)", price:139, img:"images/destinations/stresa.jpg" },
  { name:"Lecco", price:99, img:"images/destinations/lecco.jpg" },
  { name:"Torino", price:199, img:"images/destinations/torino.jpg" },
  { name:"Verona", price:189, img:"images/destinations/verona.jpg" },
  { name:"Genova", price:199, img:"images/destinations/genova.jpg" },
  { name:"Santa Margherita Ligure", price:249, img:"images/destinations/santa-margherita.jpg" },
  { name:"Rapallo", price:239, img:"images/destinations/rapallo.jpg" },
  { name:"Venezia", price:399, img:"images/destinations/venezia.jpg" },
  { name:"Firenze", price:439, img:"images/destinations/firenze.jpg" },
  { name:"Roma", price:699, img:"images/destinations/roma.jpg" },
  { name:"Serravalle Designer Outlet", price:149, img:"images/destinations/serravalle.jpg" }
];

/* =========================================================================
   DATA: full catalogue by country / category
   ========================================================================= */
const CATALOG = {
  italy: [
    { key:"cat_airports", items:[
      {name:"Milano Malpensa (MXP)",price:79},{name:"Milano Linate (LIN)",price:49},
      {name:"Bergamo Orio al Serio (BGY)",price:79},{name:"Venezia Marco Polo (VCE)",price:399},
      {name:"Roma Fiumicino (FCO)",price:699},{name:"Bologna (BLQ)",price:313},
      {name:"Treviso (TSF)",price:410},{name:"Bolzano (BZO)",price:330}
    ]},
    { key:"cat_cities", items:[
      {name:"Torino",price:199},{name:"Genova",price:199},{name:"Bologna",price:313},
      {name:"Venezia",price:399},{name:"Firenze",price:439},{name:"Verona",price:189},{name:"Parma",price:260}
    ]},
    { key:"cat_sea", items:[
      {name:"Portofino",price:258},{name:"Positano",price:980},{name:"Amalfi",price:1020},
      {name:"Alassio",price:240},{name:"Viareggio",price:360},{name:"Santa Margherita Ligure",price:249},
      {name:"Rapallo",price:239},{name:"Forte dei Marmi",price:355}
    ]},
    { key:"cat_lakes", items:[
      {name:"Lago di Como",price:79},{name:"Bellagio",price:128},{name:"Desenzano del Garda (Lago di Garda)",price:187},
      {name:"Stresa (Lago Maggiore)",price:139},{name:"Lago d'Iseo",price:110},{name:"Lecco",price:99}
    ]},
    { key:"cat_ski", items:[
      {name:"Bormio",price:365},{name:"Livigno",price:392},{name:"Cortina d'Ampezzo",price:718},
      {name:"Cervinia",price:356},{name:"Courmayeur",price:386},{name:"Madonna di Campiglio",price:541},
      {name:"Sestriere",price:418},{name:"Monte Rosa",price:252},{name:"Val Gardena",price:601}
    ]},
    { key:"cat_outlets", items:[
      {name:"Serravalle Designer Outlet",price:149},{name:"Fidenza Village",price:170},
      {name:"FoxTown Outlet (Svizzera)",price:93},{name:"The Mall Firenze",price:460}
    ]},
    { key:"cat_fairs", items:[
      {name:"Rho Fiera Milano",price:45},{name:"Fiera Milano City",price:35},{name:"Bologna Fiere",price:313}
    ]}
  ],
  france: [
    { key:"cat_fr_cities", items:[
      {name:"Nice",price:480},{name:"Cannes",price:500},{name:"Annecy",price:320},{name:"Paris",price:790}
    ]},
    { key:"cat_fr_ski", items:[
      {name:"Courchevel",price:551},{name:"Chamonix",price:483},{name:"Val d'Isère",price:494},{name:"Tignes",price:516},
      {name:"La Plagne",price:525},{name:"La Tania",price:543},{name:"Les Arcs",price:530},{name:"Les Houches",price:432},
      {name:"Megève",price:482},{name:"Méribel",price:541},{name:"Bourg-Saint-Maurice",price:475},{name:"Le Grand Bornand",price:543}
    ]}
  ],
  switzerland: [
    { key:"cat_ch_cities", items:[
      {name:"Lugano",price:122},{name:"St. Moritz",price:452},{name:"Ascona",price:170},{name:"Champéry",price:527}
    ]},
    { key:"cat_ch_ski", items:[
      {name:"Zermatt",price:416},{name:"Verbier",price:310},{name:"Davos",price:290},{name:"Crans-Montana",price:310}
    ]}
  ],
  austria: [
    { key:"cat_at_airports", items:[
      {name:"Innsbruck",price:300},{name:"Vienna",price:820},{name:"Salzburg",price:480}
    ]},
    { key:"cat_at_resorts", items:[
      {name:"Sölden",price:659},{name:"Saalbach",price:933},{name:"Ischgl",price:649},{name:"St. Anton",price:598},
      {name:"Alpbach",price:777},{name:"Kitzbühel",price:847},{name:"Obergurgl",price:640},{name:"Mayrhofen",price:805},{name:"Söll",price:814}
    ]}
  ]
};
