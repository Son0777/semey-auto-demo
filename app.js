(() => {
  'use strict';

  const DEV_WHATSAPP = '77088555421';

  const DICT = {
    ru: {
      banner: 'Персональный демо-сайт для {name} · Подставим ваши фото и прайс за 1 день',
      bannerContact: 'Связаться',
      bannerContactMsg: 'Здравствуйте! Интересует демо-сайт для {name}.',
      bannerClose: 'Закрыть баннер',
      nav: {
        spec: 'Направления',
        works: 'Работы',
        faq: 'Вопросы',
        order: 'Запись',
        calc: 'Рассчитать'
      },
      heroDescDefault: 'Профессиональный уход за автомобилем с подбором решений под состояние кузова и салона.',
      heroOrderBtn: 'Выбрать услуги',
      heroWhatsappBtn: 'WhatsApp',
      heroVisualLabel: 'Визуал студии',
      specTitle: 'Специализация и направления',
      specSubtitle: 'Подбираем технологии и составы под задачи вашего автомобиля без навязывания лишних работ.',
      bentoTag: 'Направление',
      priceFromPrefix: 'от ',
      processTitle: 'Этапы работы и галерея',
      processSubtitle: 'Понятный и прозрачный процесс от осмотра автомобиля до выдачи под студийным светом.',
      stages: [
        {
          title: 'Осмотр и диагностика',
          desc: 'Оценка состояния ЛКП, стёкол и салона с подбором оптимального комплекса.'
        },
        {
          title: 'Подготовка и маскировка',
          desc: 'Двухфазная мойка, глубокая очистка и защита уплотнителей, пластика и стыков.'
        },
        {
          title: 'Выполнение работ по технологии',
          desc: 'Выполнение работ профессиональным инструментом и проверенными составами.'
        },
        {
          title: 'Финальный контроль и выдача',
          desc: 'Проверка результата при направленном свете и рекомендации по уходу.'
        }
      ],
      galleryTitle: 'Галерея работ',
      gallerySubtitle: 'Реальные кейсы и визуальные примеры выполнения заказов',
      gallerySlotText: 'Слот под фото из Instagram студии',
      faqTitle: 'Частые вопросы',
      faqIntro: 'Отвечаем честно: без скрытых доплат и навязанных услуг. Если не нашли нужный ответ — напишите мастеру напрямую.',
      faqWhatsappBtn: 'Спросить в WhatsApp',
      defaultFaq: [
        {
          q: 'Как узнать точную стоимость работ?',
          a: 'Выберите кузов и нужные услуги в калькуляторе ниже. Мастер посмотрит модель авто и сориентирует по точной цене и срокам в WhatsApp.'
        },
        {
          q: 'Сколько времени занимает процедура?',
          a: 'Срок зависит от выбранного комплекса и состояния авто. Точное время сообщим сразу при подтверждении записи.'
        },
        {
          q: 'Нужно ли записываться заранее?',
          a: 'Да, рекомендуем бронировать удобный день и время заранее через кнопку WhatsApp, чтобы бокс и мастер были свободны именно под ваш автомобиль.'
        },
        {
          q: 'Можно ли приехать просто на осмотр и консультацию?',
          a: 'Конечно. Напишите нам в WhatsApp или приезжайте по адресу студии — осмотрим авто вживую и подберём оптимальный вариант без навязывания лишних услуг.'
        }
      ],
      orderTitle: 'Оформление заявки',
      orderSubtitle: 'Соберите интересующий комплекс за пару кликов — сформируем готовое сообщение для мастера в WhatsApp.',
      step1Title: '1. Выберите тип кузова',
      bodies: {
        sedan: 'Седан / Хэтчбек',
        crossover: 'Кроссовер',
        suv: 'Внедорожник',
        minivan: 'Минивэн'
      },
      step2Title: '2. Какие услуги интересуют?',
      step3Title: '3. Когда удобно приехать?',
      times: {
        today: 'Сегодня',
        tomorrow: 'Завтра',
        weekend: 'На выходных',
        priceOnly: 'Пока просто узнать цену'
      },
      carPlaceholder: 'Марка и модель авто (необязательно, напр. Camry 70)',
      summaryTitle: 'Итоговая заявка',
      summaryBodyLabel: 'Тип кузова',
      summaryCarLabel: 'Автомобиль',
      summaryTimeLabel: 'Срок',
      summaryServicesLabel: 'Выбранные услуги',
      summaryEmptyBody: 'Не выбран',
      summaryEmptyCar: 'Не указан',
      summaryEmptyTime: 'Не указано',
      summaryEmptyServices: 'Услуги пока не выбраны',
      summaryTotalPrefix: 'Итого ориентировочно: ',
      ctaBtnNoPrice: 'Узнать стоимость в WhatsApp',
      ctaBtnWithPrice: 'Отправить заявку в WhatsApp',
      selectServiceHint: 'Выберите хотя бы одну услугу',
      whatsappTemplate:
        'Здравствуйте! Тестовая заявка с демо-сайта {name}.\n' +
        'Авто: {body}{carModel}\n' +
        'Услуги: {services}\n' +
        'Срок: {time}\n' +
        'Подскажите, пожалуйста, ориентировочную стоимость?',
      whatsappTemplateLive:
        'Здравствуйте! Заявка с сайта {name}.\n' +
        'Авто: {body}{carModel}\n' +
        'Услуги: {services}\n' +
        'Срок: {time}',
      notSelectedBody: 'Не указан',
      notSelectedTime: 'Не указано',
      footerTitle: 'Контакты студии',
      open2Gis: 'Открыть в 2ГИС',
      footerWhatsappBtn: 'Написать в WhatsApp',
      directGreeting: 'Здравствуйте! Хочу проконсультироваться по услугам {name}.',
      lightboxClose: 'Закрыть'
    },
    kz: {
      banner: '{name} үшін арнайы демо-сайт · Фото мен прайсты 1 күнде баптап береміз',
      bannerContact: 'Байланысу',
      bannerContactMsg: 'Сәлеметсіз бе! {name} демо-сайты бойынша хабарласып тұрмын.',
      bannerClose: 'Баннерді жабу',
      nav: {
        spec: 'Бағыттар',
        works: 'Жұмыстар',
        faq: 'Сұрақтар',
        order: 'Жазылу',
        calc: 'Есептеу'
      },
      heroDescDefault: 'Көлік шанағы мен салонының жағдайына сай кәсіби күтім және қызмет таңдау.',
      heroOrderBtn: 'Қызметті таңдау',
      heroWhatsappBtn: 'WhatsApp',
      heroVisualLabel: 'Студия визуалы',
      specTitle: 'Мамандану және бағыттар',
      specSubtitle: 'Артық қызметсіз, көлігіңіздің жағдайына сай технология мен құрамдарды таңдаймыз.',
      bentoTag: 'Бағыт',
      priceFromSuffix: ' бастап',
      processTitle: 'Жұмыс кезеңдері және галерея',
      processSubtitle: 'Көлікті тексеруден бастап студия жарығында тапсыруға дейінгі ашық процесс.',
      stages: [
        {
          title: 'Тексеру және диагностика',
          desc: 'Бояу жабыны, әйнек және салон жағдайын бағалап, тиімді кешенді таңдау.'
        },
        {
          title: 'Дайындық және оқшаулау',
          desc: 'Екі фазалы жуу, терең тазалау және резеңке мен пластикті қорғау.'
        },
        {
          title: 'Технология бойынша орындау',
          desc: 'Кәсіби құралдармен және тексерілген құрамдармен мұқият орындау.'
        },
        {
          title: 'Соңғы бақылау және тапсыру',
          desc: 'Нәтижені жарық астында тексеру және әрі қарайғы күтім бойынша кеңес.'
        }
      ],
      galleryTitle: 'Жұмыстар галереясы',
      gallerySubtitle: 'Орындалған жобалар мен көрнекі мысалдар',
      gallerySlotText: 'Студияның Instagram фотосына арналған орын',
      faqTitle: 'Жиі қойылатын сұрақтар',
      faqIntro: 'Ашық жауап береміз: жасырын төлемсіз және артық қызметсіз. Сұрағыңыз қалса — шеберге тікелей жазыңыз.',
      faqWhatsappBtn: 'WhatsApp-та сұрау',
      defaultFaq: [
        {
          q: 'Нақты бағасын қалай білуге болады?',
          a: 'Төмендегі калькуляторда көлік түрі мен қызметтерді таңдаңыз. Шебер көлік моделіне қарап нақты бағасы мен уақытын WhatsApp-та айтып береді.'
        },
        {
          q: 'Жұмыс қанша уақыт алады?',
          a: 'Уақыты таңдалған қызметтерге және көліктің жағдайына байланысты. Нақты уақытын жазылу кезінде хабарлаймыз.'
        },
        {
          q: 'Алдын ала жазылу керек пе?',
          a: 'Иә, бокс пен шебер сіздің көлігіңізге дайын болуы үшін WhatsApp арқылы алдын ала жазылған дұрыс.'
        },
        {
          q: 'Тек тексеріс пен кеңес алуға келуге бола ма?',
          a: 'Әрине. WhatsApp-қа жазыңыз немесе студия мекенжайына келіңіз — көлікті қарап, артық қызметсіз тиімді нұсқаны ұсынамыз.'
        }
      ],
      orderTitle: 'Өтінімді рәсімдеу',
      orderSubtitle: 'Қажетті қызметтерді таңдаңыз — шеберге WhatsApp-қа жіберуге дайын хабарлама құрастырамыз.',
      step1Title: '1. Көлік түрін таңдаңыз',
      bodies: {
        sedan: 'Седан / Хэтчбек',
        crossover: 'Кроссовер',
        suv: 'Жол талғамайтын көлік',
        minivan: 'Минивэн'
      },
      step2Title: '2. Қандай қызметтер қызықтырады?',
      step3Title: '3. Қашан келуге ыңғайлы?',
      times: {
        today: 'Бүгін',
        tomorrow: 'Ертең',
        weekend: 'Демалыс күндері',
        priceOnly: 'Әзірге бағасын білу'
      },
      carPlaceholder: 'Көлік маркасы мен моделі (міндетті емес)',
      summaryTitle: 'Өтінім қорытындысы',
      summaryBodyLabel: 'Көлік түрі',
      summaryCarLabel: 'Көлік маркасы',
      summaryTimeLabel: 'Уақыты',
      summaryServicesLabel: 'Таңдалған қызметтер',
      summaryEmptyBody: 'Таңдалмаған',
      summaryEmptyCar: 'Көрсетілмеген',
      summaryEmptyTime: 'Көрсетілмеген',
      summaryEmptyServices: 'Қызметтер әзірге таңдалмады',
      summaryTotalPrefix: 'Шамамен барлығы: ',
      ctaBtnNoPrice: 'WhatsApp-та бағасын білу',
      ctaBtnWithPrice: 'WhatsApp-қа өтінім жіберу',
      selectServiceHint: 'Кем дегенде бір қызметті таңдаңыз',
      whatsappTemplate:
        'Сәлеметсіз бе! {name} демо-сайтынан тест өтінімі.\n' +
        'Көлік түрі: {body}{carModel}\n' +
        'Қызметтер: {services}\n' +
        'Уақыты: {time}\n' +
        'Шамамен бағасын айтып жібересіз бе?',
      whatsappTemplateLive:
        'Сәлеметсіз бе! {name} сайтынан өтінім.\n' +
        'Көлік түрі: {body}{carModel}\n' +
        'Қызметтер: {services}\n' +
        'Уақыты: {time}',
      notSelectedBody: 'Көрсетілмеген',
      notSelectedTime: 'Көрсетілмеген',
      footerTitle: 'Студия байланысы',
      open2Gis: '2ГИС-те ашу',
      footerWhatsappBtn: 'WhatsApp-қа жазу',
      directGreeting: 'Сәлеметсіз бе! {name} қызметтері бойынша кеңес алғым келеді.',
      lightboxClose: 'Жабу'
    }
  };

  const SERVICE_SPECS = [
    {
      match: 'полиров',
      ru: ['Замер толщины ЛКП перед началом', 'Многоэтапная коррекция под студийным светом', 'Маскировка резинок и пластиковых элементов'],
      kz: ['Жұмыс алдында бояу қалыңдығын өлшеу', 'Студия жарығында көп кезеңді өңдеу', 'Резеңке мен пластик бөлшектерді оқшаулау']
    },
    {
      match: 'химчист',
      ru: ['Деликатная химия под ткань, алькантару и кожу', 'Экстракторная промывка и бережная сушка', 'Очистка труднодоступных стыков и ниш'],
      kz: ['Мата, алькантара мен былғарыға сай химия', 'Экстрактормен жуу және ұқыпты кептіру', 'Қолжетімсіз қуыстар мен түйістерді тазалау']
    },
    {
      match: 'бронепл',
      ru: ['Защита зон риска от сколов и пескоструя', 'Точная укладка полиуретана с подворотом краёв', 'Сохранение заводского глянца без шагрени'],
      kz: ['Қауіпті аймақтарды тас пен сызаттан қорғау', 'Шеттерін бүгіп полиуретанды дәл жапсыру', 'Зауыттық жылтырлығын толық сақтау']
    },
    {
      match: 'керамик',
      ru: ['Выраженный гидрофобный эффект и лёгкая мойка', 'Глубокий насыщенный блеск лакокрасочного покрытия', 'Выдержка в сухом боксе по регламенту'],
      kz: ['Су мен кірді тебетін гидрофобты әсер', 'Бояу жабынына терең қанық жылтыр беру', 'Құрғақ бокста технология бойынша кептіру']
    },
    {
      match: 'тониров',
      ru: ['Подбор светопропускаемости под ваши задачи', 'Аккуратная формовка и подрезка кромки стекла', 'Снижение нагрева и выгорания салона'],
      kz: ['Қалауыңызға сай күңгірттеу деңгейін таңдау', 'Әйнек жиегін дәл кесіп, ұқыпты жапсыру', 'Салонның қызуы мен күннен оңуын азайту']
    },
    {
      match: 'антихром',
      ru: ['Оклейка молдингов и рамок в чёрный глянец/мат', 'Чистая работа без зазоров и отслоений', 'Сдержанный монохромный стиль кузова'],
      kz: ['Молдингтерді қара жылтыр/күңгірт үлдірмен қаптау', 'Саңылаусыз және мінсіз жиектеу', 'Шанаққа заманауи монохромды стиль беру']
    },
    {
      match: 'стёкл',
      ru: ['Остановка сколов и трещин фотополимером', 'Аккуратный демонтаж и вклейка автостёкол', 'Герметичность и контроль датчиков после замены'],
      kz: ['Сызаттар мен жарықтарды фотополимермен бітеу', 'Автоәйнекті ұқыпты шешіп, сапалы орнату', 'Ауыстырған соң герметика мен датчиктерді тексеру']
    },
    {
      match: 'предпродаж',
      ru: ['Освежение внешнего вида кузова и оптики', 'Наведение чистоты в салоне и багажном отсеке', 'Акцент на аккуратном ухоженном состоянии авто'],
      kz: ['Шанақ пен шамдардың сыртқы түрін жаңарту', 'Салон мен жүксалғышты толық тазарту', 'Көліктің таза әрі күтімді күйін көрсету']
    }
  ];

  const BODY_KEYS = ['sedan', 'crossover', 'suv', 'minivan'];
  const TIME_KEYS = ['today', 'tomorrow', 'weekend', 'priceOnly'];

  const BODY_ICONS = {
    sedan:
      '<svg class="choice-btn__icon" width="28" height="18" viewBox="0 0 40 22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 15.5h3.5m19 0h6m-25 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0zm19 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0z"/>' +
      '<path d="M3.5 15.5l1-4.5 5.5-1.2L14.5 5h10.5l4.8 4.8 5.2 1.2 1.5 4.5H35"/>' +
      '</svg>',
    crossover:
      '<svg class="choice-btn__icon" width="28" height="18" viewBox="0 0 40 22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 15.5h3.5m19 0h6m-25 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0zm19 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0z"/>' +
      '<path d="M3.5 15.5l1-5 5-1L13.5 4h13.5l4.2 5.2 4.3 1.3 1 5H35"/>' +
      '</svg>',
    suv:
      '<svg class="choice-btn__icon" width="28" height="18" viewBox="0 0 40 22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 15.5h3.5m19 0h6m-25 0a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0-6.4 0zm18.6 0a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0-6.4 0z"/>' +
      '<path d="M3.5 15.5V9.5l4.5-.8L11 3.5h18.5l2.2 5.2 4.3.8v6h-1.5"/>' +
      '</svg>',
    minivan:
      '<svg class="choice-btn__icon" width="28" height="18" viewBox="0 0 40 22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 15.5h3.5m19 0h6m-25 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0zm19 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0z"/>' +
      '<path d="M3.5 15.5V8.5L8.5 3.5h20.5l5.5 5.2 2 1.8v5H35"/>' +
      '</svg>'
  };

  const CHECK_ICON =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="20 6 9 17 4 12"/>' +
    '</svg>';

  const CAMERA_ICON =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="5" width="18" height="14" rx="3"/>' +
    '<circle cx="9" cy="10.5" r="1.5"/>' +
    '<path d="M21 15l-4.5-4.5L9 18"/>' +
    '</svg>';

  const CHEVRON_ICON =
    '<svg class="faq-item__chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="6 9 12 15 18 9"/>' +
    '</svg>';

  const state = {
    lang: 'ru',
    client: null,
    bannerDismissed: false,
    selectedBody: null,
    selectedServices: new Set(),
    selectedTime: null,
    carModel: '',
    openFaqIndex: 0
  };

  const els = {
    demoBar: document.getElementById('demoBar'),
    demoBannerText: document.getElementById('demoBannerText'),
    demoBarContact: document.getElementById('demoBarContact'),
    demoBarClose: document.getElementById('demoBarClose'),
    headerBrand: document.getElementById('headerBrand'),
    navSpec: document.getElementById('navSpec'),
    navWorks: document.getElementById('navWorks'),
    navFaq: document.getElementById('navFaq'),
    navOrder: document.getElementById('navOrder'),
    headerLangSwitch: document.getElementById('headerLangSwitch'),
    headerCalcBtn: document.getElementById('headerCalcBtn'),
    heroCategory: document.getElementById('heroCategory'),
    heroRating: document.getElementById('heroRating'),
    heroName: document.getElementById('heroName'),
    heroAddress: document.getElementById('heroAddress'),
    heroScheduleWrap: document.getElementById('heroScheduleWrap'),
    heroSchedule: document.getElementById('heroSchedule'),
    heroDesc: document.getElementById('heroDesc'),
    heroOrderBtn: document.getElementById('heroOrderBtn'),
    heroWhatsappBtn: document.getElementById('heroWhatsappBtn'),
    heroWhatsappText: document.getElementById('heroWhatsappText'),
    heroVisualCard: document.getElementById('heroVisualCard'),
    heroVisualImg: document.getElementById('heroVisualImg'),
    heroVisualLabel: document.getElementById('heroVisualLabel'),
    specTitle: document.getElementById('specTitle'),
    specSubtitle: document.getElementById('specSubtitle'),
    bentoGrid: document.getElementById('bentoGrid'),
    processTitle: document.getElementById('processTitle'),
    processSubtitle: document.getElementById('processSubtitle'),
    stagesGrid: document.getElementById('stagesGrid'),
    galleryWrap: document.getElementById('galleryWrap'),
    galleryTitle: document.getElementById('galleryTitle'),
    gallerySubtitle: document.getElementById('gallerySubtitle'),
    galleryGrid: document.getElementById('galleryGrid'),
    faqTitle: document.getElementById('faqTitle'),
    faqIntroText: document.getElementById('faqIntroText'),
    faqWhatsappBtn: document.getElementById('faqWhatsappBtn'),
    faqWhatsappText: document.getElementById('faqWhatsappText'),
    faqList: document.getElementById('faqList'),
    orderTitle: document.getElementById('orderTitle'),
    orderSubtitle: document.getElementById('orderSubtitle'),
    step1Title: document.getElementById('step1Title'),
    bodyGrid: document.getElementById('bodyGrid'),
    step2Section: document.getElementById('step2Section'),
    step2Title: document.getElementById('step2Title'),
    serviceHint: document.getElementById('serviceHint'),
    servicesList: document.getElementById('servicesList'),
    step3Title: document.getElementById('step3Title'),
    timeGrid: document.getElementById('timeGrid'),
    carModelLabel: document.getElementById('carModelLabel'),
    carModelInput: document.getElementById('carModelInput'),
    summaryTitle: document.getElementById('summaryTitle'),
    summaryStudio: document.getElementById('summaryStudio'),
    summaryBodyLabel: document.getElementById('summaryBodyLabel'),
    summaryBodyValue: document.getElementById('summaryBodyValue'),
    summaryCarLabel: document.getElementById('summaryCarLabel'),
    summaryCarValue: document.getElementById('summaryCarValue'),
    summaryTimeLabel: document.getElementById('summaryTimeLabel'),
    summaryTimeValue: document.getElementById('summaryTimeValue'),
    summaryServicesLabel: document.getElementById('summaryServicesLabel'),
    summaryServicesValue: document.getElementById('summaryServicesValue'),
    summaryTotalRow: document.getElementById('summaryTotalRow'),
    summaryTotalText: document.getElementById('summaryTotalText'),
    summaryHint: document.getElementById('summaryHint'),
    whatsappBtn: document.getElementById('whatsappBtn'),
    whatsappBtnText: document.getElementById('whatsappBtnText'),
    footerTitle: document.getElementById('footerTitle'),
    footerName: document.getElementById('footerName'),
    footerAddress: document.getElementById('footerAddress'),
    footerScheduleWrap: document.getElementById('footerScheduleWrap'),
    footerSchedule: document.getElementById('footerSchedule'),
    footer2gisLink: document.getElementById('footer2gisLink'),
    footer2gisLabel: document.getElementById('footer2gisLabel'),
    footerInstagramLink: document.getElementById('footerInstagramLink'),
    footerWhatsappBtn: document.getElementById('footerWhatsappBtn'),
    footerWhatsappText: document.getElementById('footerWhatsappText'),
    footerLangSwitch: document.getElementById('footerLangSwitch'),
    lightbox: document.getElementById('lightbox'),
    lightboxBackdrop: document.getElementById('lightboxBackdrop'),
    lightboxClose: document.getElementById('lightboxClose'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxCaption: document.getElementById('lightboxCaption')
  };

  function isDemoMode() {
    return state.client.isDemo !== false;
  }

  function isShowPrices() {
    return state.client.showPrices === true;
  }

  function hexToRgb(hex) {
    if (typeof hex !== 'string') return '245, 158, 11';
    const clean = hex.trim().replace('#', '');
    const full =
      clean.length === 3
        ? clean
            .split('')
            .map((ch) => ch + ch)
            .join('')
        : clean;

    if (!/^[0-9a-fA-F]{6}$/.test(full)) return '245, 158, 11';

    const r = parseInt(full.slice(0, 2), 16);
    const g = parseInt(full.slice(2, 4), 16);
    const b = parseInt(full.slice(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  }

  function applyAccentColor(color) {
    const accent = color || '#F59E0B';
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--accent-rgb', hexToRgb(accent));
  }

  function resolveClient(clientsMap) {
    const slugs = Object.keys(clientsMap);
    if (slugs.length === 0) return null;

    const params = new URLSearchParams(window.location.search);
    const requestedSlug = params.get('biz');

    if (requestedSlug && Object.prototype.hasOwnProperty.call(clientsMap, requestedSlug)) {
      return clientsMap[requestedSlug];
    }

    return clientsMap[slugs[0]];
  }

  function getMapUrl(client) {
    return client.twogisUrl || client.twoGisUrl || client.gisUrl || client['2gisUrl'] || client.mapUrl || '';
  }

  function getSchedule(client, lang) {
    if (lang === 'kz' && client.scheduleKz) return client.scheduleKz;
    if (lang === 'ru' && client.scheduleRu) return client.scheduleRu;
    return client.schedule || '';
  }

  function getCleanPhone(client) {
    if (isDemoMode() === true) {
      const devPhone = String(DEV_WHATSAPP || '').replace(/\D/g, '');
      if (!/x/i.test(DEV_WHATSAPP) && /^\d{11}$/.test(devPhone)) {
        return devPhone;
      }
    }
    return String((client && client.whatsapp) || '').replace(/\D/g, '');
  }

  function getDirectWhatsappUrl() {
    const t = DICT[state.lang];
    const phone = getCleanPhone(state.client);
    const greeting = t.directGreeting.replace('{name}', state.client.name);
    return `https://wa.me/${phone}?text=${encodeURIComponent(greeting)}`;
  }

  function formatTenge(amount) {
    const digits = Math.round(amount)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return `${digits} ₸`;
  }

  function formatPriceRange(amount, isExact, lang) {
    const formatted = formatTenge(amount);
    if (isExact) return formatted;
    return lang === 'kz' ? `${formatted}${DICT.kz.priceFromSuffix}` : `${DICT.ru.priceFromPrefix}${formatted}`;
  }

  function resolveServicePrice(service, bodyKey, lang) {
    if (!isShowPrices() || !service || service.price === undefined || service.price === null) {
      return null;
    }

    if (typeof service.price === 'number' && Number.isFinite(service.price)) {
      return {
        amount: service.price,
        isExact: false,
        label: formatPriceRange(service.price, false, lang)
      };
    }

    if (typeof service.price === 'object') {
      if (bodyKey && typeof service.price[bodyKey] === 'number' && Number.isFinite(service.price[bodyKey])) {
        const val = service.price[bodyKey];
        return {
          amount: val,
          isExact: true,
          label: formatPriceRange(val, true, lang)
        };
      }

      const values = Object.values(service.price).filter((v) => typeof v === 'number' && Number.isFinite(v));
      if (values.length > 0) {
        const minVal = Math.min(...values);
        return {
          amount: minVal,
          isExact: false,
          label: formatPriceRange(minVal, false, lang)
        };
      }
    }

    return null;
  }

  function calculateSelectedTotal() {
    if (!isShowPrices()) return null;

    const services = Array.isArray(state.client.services) ? state.client.services : [];
    const indices = Array.from(state.selectedServices).sort((a, b) => a - b);
    if (indices.length === 0) return null;

    let total = 0;
    let pricedCount = 0;
    let allExact = true;

    indices.forEach((idx) => {
      const info = resolveServicePrice(services[idx], state.selectedBody, state.lang);
      if (info) {
        total += info.amount;
        pricedCount += 1;
        if (!info.isExact) allExact = false;
      }
    });

    if (pricedCount === 0) return null;

    const isExactTotal = allExact && pricedCount === indices.length;
    const t = DICT[state.lang];
    return {
      amount: total,
      isExact: isExactTotal,
      text: `${t.summaryTotalPrefix}${formatPriceRange(total, isExactTotal, state.lang)}`
    };
  }

  function getServiceSpec(serviceRu) {
    const lower = (serviceRu || '').toLowerCase();
    const matched = SERVICE_SPECS.find((item) => lower.includes(item.match));
    if (matched) return matched;

    return {
      ru: ['Индивидуальный осмотр состояния', 'Профессиональные составы и оборудование', 'Контроль результата при выдаче'],
      kz: ['Жағдайын жеке тексеру', 'Кәсіби құрамдар мен жабдықтар', 'Тапсыру кезіндегі нәтижені бақылау']
    };
  }

  function syncLangSwitchers() {
    const hideSwitcher = state.client.enableKz === false;
    [els.headerLangSwitch, els.footerLangSwitch].forEach((switcher) => {
      if (!switcher) return;
      switcher.hidden = hideSwitcher;
      if (!hideSwitcher) {
        switcher.querySelectorAll('.lang-switch__btn').forEach((btn) => {
          const active = btn.dataset.lang === state.lang;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }
    });
  }

  function renderTopAndHero() {
    const client = state.client;
    const lang = state.lang;
    const t = DICT[lang];
    const category = lang === 'kz' ? client.categoryKz || client.categoryRu : client.categoryRu;

    document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru';
    document.title = `${client.name} — ${category}`;

    if (isDemoMode() && !state.bannerDismissed) {
      const devPhone = DEV_WHATSAPP.replace(/[^0-9X]/gi, '');
      const devText = t.bannerContactMsg.replace('{name}', client.name);
      els.demoBannerText.textContent = t.banner.replace('{name}', client.name);
      els.demoBarContact.textContent = t.bannerContact;
      els.demoBarContact.href = `https://wa.me/${devPhone}?text=${encodeURIComponent(devText)}`;
      els.demoBarClose.setAttribute('aria-label', t.bannerClose);
      els.demoBar.hidden = false;
    } else {
      els.demoBar.hidden = true;
    }

    els.headerBrand.textContent = client.name;
    els.navSpec.textContent = t.nav.spec;
    els.navWorks.textContent = t.nav.works;
    els.navFaq.textContent = t.nav.faq;
    els.navOrder.textContent = t.nav.order;
    els.headerCalcBtn.textContent = t.nav.calc;

    els.heroCategory.textContent = category;
    els.heroRating.textContent = client.rating || '';
    els.heroName.textContent = client.name;
    els.heroAddress.textContent = client.address || '';

    const schedule = getSchedule(client, lang);
    if (schedule) {
      els.heroSchedule.textContent = schedule;
      els.heroScheduleWrap.hidden = false;
    } else {
      els.heroScheduleWrap.hidden = true;
    }

    const customSubtitle = lang === 'kz' ? client.heroSubtitleKz || client.heroSubtitleRu : client.heroSubtitleRu;
    els.heroDesc.textContent = customSubtitle || t.heroDescDefault;

    els.heroOrderBtn.textContent = t.heroOrderBtn;
    els.heroWhatsappBtn.href = getDirectWhatsappUrl();
    els.heroWhatsappText.textContent = t.heroWhatsappBtn;
    els.heroVisualLabel.textContent = t.heroVisualLabel;

    syncLangSwitchers();
  }

  function initHeroImage() {
    const heroSrc = state.client.heroImage;
    if (!heroSrc) {
      els.heroVisualCard.classList.add('has-fallback');
      return;
    }

    els.heroVisualImg.alt = state.client.name;
    els.heroVisualImg.addEventListener('error', () => {
      els.heroVisualCard.classList.add('has-fallback');
    });
    els.heroVisualImg.addEventListener('load', () => {
      els.heroVisualCard.classList.remove('has-fallback');
    });
    els.heroVisualImg.src = heroSrc;
  }

  function renderBento() {
    const t = DICT[state.lang];
    const lang = state.lang;
    const services = Array.isArray(state.client.services) ? state.client.services : [];

    els.specTitle.textContent = t.specTitle;
    els.specSubtitle.textContent = t.specSubtitle;
    els.bentoGrid.innerHTML = '';

    const shouldSpanFirst = services.length % 3 === 2;

    services.forEach((service, index) => {
      const title = lang === 'kz' ? service.kz || service.ru : service.ru;
      const customDesc = lang === 'kz' ? service.descKz || service.descRu : service.descRu;
      const priceInfo = resolveServicePrice(service, state.selectedBody, lang);

      const card = document.createElement('article');
      card.className = 'bento-card glass-card';
      card.dataset.bentoIndex = String(index);
      if (shouldSpanFirst && index === 0) {
        card.classList.add('bento-card--wide');
      }

      if (service.image) {
        const bgImg = document.createElement('img');
        bgImg.className = 'bento-card__bg';
        bgImg.alt = '';
        bgImg.loading = 'lazy';
        bgImg.addEventListener('error', () => {
          card.classList.add('has-fallback');
        });
        bgImg.src = service.image;
        card.appendChild(bgImg);
      } else {
        card.classList.add('has-fallback');
      }

      const scrim = document.createElement('div');
      scrim.className = 'bento-card__scrim';

      const content = document.createElement('div');
      content.className = 'bento-card__content';

      const top = document.createElement('div');
      top.className = 'bento-card__top';

      const tag = document.createElement('span');
      tag.className = 'bento-card__tag';
      tag.textContent = `${t.bentoTag} · 0${index + 1}`;
      top.appendChild(tag);

      if (priceInfo) {
        const priceBadge = document.createElement('span');
        priceBadge.className = 'bento-card__price';
        priceBadge.textContent = priceInfo.label;
        top.appendChild(priceBadge);
      }

      const h3 = document.createElement('h3');
      h3.className = 'bento-card__title';
      h3.textContent = title;

      content.appendChild(top);
      content.appendChild(h3);

      if (customDesc) {
        const descEl = document.createElement('p');
        descEl.className = 'bento-card__desc';
        descEl.textContent = customDesc;
        content.appendChild(descEl);
      } else {
        const spec = getServiceSpec(service.ru);
        const features = lang === 'kz' ? spec.kz : spec.ru;
        const ul = document.createElement('ul');
        ul.className = 'bento-card__features';
        features.forEach((feat) => {
          const li = document.createElement('li');
          li.textContent = feat;
          ul.appendChild(li);
        });
        content.appendChild(ul);
      }

      card.appendChild(scrim);
      card.appendChild(content);
      els.bentoGrid.appendChild(card);
    });
  }

  function openLightbox(src, caption) {
    els.lightboxImg.src = src;
    els.lightboxImg.alt = caption || '';
    els.lightboxCaption.textContent = caption || '';
    els.lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    els.lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  function createGallerySlotElement(text) {
    const slot = document.createElement('div');
    slot.className = 'gallery-slot';

    const icon = document.createElement('div');
    icon.className = 'gallery-slot__icon';
    icon.innerHTML = CAMERA_ICON;

    const p = document.createElement('p');
    p.className = 'gallery-slot__text';
    p.textContent = text;

    slot.appendChild(icon);
    slot.appendChild(p);
    return slot;
  }

  function renderProcessAndGallery() {
    const t = DICT[state.lang];
    const lang = state.lang;

    els.processTitle.textContent = t.processTitle;
    els.processSubtitle.textContent = t.processSubtitle;
    els.stagesGrid.innerHTML = '';

    t.stages.forEach((stage, index) => {
      const li = document.createElement('li');
      li.className = 'stage-card glass-card';

      const num = document.createElement('span');
      num.className = 'stage-card__num';
      num.textContent = `0${index + 1}`;

      const h3 = document.createElement('h3');
      h3.className = 'stage-card__title';
      h3.textContent = `${index + 1}. ${stage.title}`;

      const p = document.createElement('p');
      p.className = 'stage-card__desc';
      p.textContent = stage.desc;

      li.appendChild(num);
      li.appendChild(h3);
      li.appendChild(p);
      els.stagesGrid.appendChild(li);
    });

    const gallery = Array.isArray(state.client.gallery) ? state.client.gallery : [];
    els.galleryGrid.innerHTML = '';

    if (gallery.length === 0 && !isDemoMode()) {
      els.galleryWrap.hidden = true;
      return;
    }

    els.galleryWrap.hidden = false;
    els.galleryTitle.textContent = t.galleryTitle;
    els.gallerySubtitle.textContent = t.gallerySubtitle;

    if (gallery.length > 0) {
      gallery.forEach((item) => {
        const src = typeof item === 'string' ? item : item.url || item.photoUrl || item.src || '';
        const caption =
          typeof item === 'string'
            ? ''
            : (lang === 'kz'
                ? item.captionKz || item.titleKz || item.captionRu || item.caption || item.title
                : item.captionRu || item.caption || item.title) || '';

        if (!src) {
          if (isDemoMode()) {
            els.galleryGrid.appendChild(createGallerySlotElement(t.gallerySlotText));
          }
          return;
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gallery-card';

        const img = document.createElement('img');
        img.className = 'gallery-card__img';
        img.alt = caption || t.galleryTitle;
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          if (isDemoMode()) {
            btn.replaceWith(createGallerySlotElement(t.gallerySlotText));
          } else {
            btn.remove();
          }
        });
        img.src = src;

        btn.appendChild(img);

        if (caption) {
          const overlay = document.createElement('div');
          overlay.className = 'gallery-card__overlay';
          const span = document.createElement('span');
          span.className = 'gallery-card__caption';
          span.textContent = caption;
          overlay.appendChild(span);
          btn.appendChild(overlay);
        }

        btn.addEventListener('click', () => openLightbox(src, caption));
        els.galleryGrid.appendChild(btn);
      });
    } else {
      for (let i = 0; i < 4; i += 1) {
        els.galleryGrid.appendChild(createGallerySlotElement(t.gallerySlotText));
      }
    }
  }

  function renderFaq() {
    const t = DICT[state.lang];
    const lang = state.lang;

    els.faqTitle.textContent = t.faqTitle;
    els.faqIntroText.textContent = t.faqIntro;
    els.faqWhatsappBtn.href = getDirectWhatsappUrl();
    els.faqWhatsappText.textContent = t.faqWhatsappBtn;
    els.faqList.innerHTML = '';

    const customFaq = Array.isArray(state.client.faq) && state.client.faq.length > 0 ? state.client.faq : null;
    const faqItems = customFaq
      ? customFaq.map((item) => {
          if (item[lang] && typeof item[lang] === 'object') {
            return { q: item[lang].q || '', a: item[lang].a || '' };
          }
          return {
            q: (lang === 'kz' ? item.qKz || item.qRu || item.q : item.qRu || item.q) || '',
            a: (lang === 'kz' ? item.aKz || item.aRu || item.a : item.aRu || item.a) || ''
          };
        })
      : t.defaultFaq;

    faqItems.forEach((item, index) => {
      const isOpen = state.openFaqIndex === index;
      const wrapper = document.createElement('div');
      wrapper.className = 'faq-item';
      wrapper.classList.toggle('is-open', isOpen);

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'faq-item__trigger';
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      const qText = document.createElement('span');
      qText.textContent = item.q;
      trigger.appendChild(qText);
      trigger.insertAdjacentHTML('beforeend', CHEVRON_ICON);

      const panel = document.createElement('div');
      panel.className = 'faq-item__panel';

      const inner = document.createElement('div');
      inner.className = 'faq-item__inner';

      const answer = document.createElement('p');
      answer.className = 'faq-item__answer';
      answer.textContent = item.a;

      inner.appendChild(answer);
      panel.appendChild(inner);
      wrapper.appendChild(trigger);
      wrapper.appendChild(panel);

      trigger.addEventListener('click', () => {
        state.openFaqIndex = state.openFaqIndex === index ? -1 : index;
        renderFaq();
      });

      els.faqList.appendChild(wrapper);
    });
  }

  function clearServiceError() {
    els.step2Section.classList.remove('is-highlight-error');
    els.serviceHint.hidden = true;
    els.summaryHint.hidden = true;
  }

  function showServiceError() {
    const t = DICT[state.lang];
    els.serviceHint.textContent = t.selectServiceHint;
    els.serviceHint.hidden = false;
    els.summaryHint.textContent = t.selectServiceHint;
    els.summaryHint.hidden = false;

    els.step2Section.classList.remove('is-highlight-error');
    void els.step2Section.offsetWidth;
    els.step2Section.classList.add('is-highlight-error');

    els.step2Section.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function getSelectedServiceNames() {
    const lang = state.lang;
    const services = Array.isArray(state.client.services) ? state.client.services : [];
    return Array.from(state.selectedServices)
      .sort((a, b) => a - b)
      .map((idx) => {
        const svc = services[idx];
        return svc ? (lang === 'kz' ? svc.kz || svc.ru : svc.ru) : '';
      })
      .filter(Boolean);
  }

  function renderOrderSummary() {
    const t = DICT[state.lang];

    els.summaryTitle.textContent = t.summaryTitle;
    els.summaryStudio.textContent = state.client.name;
    els.summaryBodyLabel.textContent = t.summaryBodyLabel;
    els.summaryCarLabel.textContent = t.summaryCarLabel;
    els.summaryTimeLabel.textContent = t.summaryTimeLabel;
    els.summaryServicesLabel.textContent = t.summaryServicesLabel;

    els.summaryBodyValue.textContent = state.selectedBody ? t.bodies[state.selectedBody] : t.summaryEmptyBody;
    els.summaryCarValue.textContent = state.carModel.trim() || t.summaryEmptyCar;
    els.summaryTimeValue.textContent = state.selectedTime ? t.times[state.selectedTime] : t.summaryEmptyTime;

    const selectedNames = getSelectedServiceNames();
    els.summaryServicesValue.innerHTML = '';

    if (selectedNames.length === 0) {
      const emptySpan = document.createElement('span');
      emptySpan.className = 'summary-empty';
      emptySpan.textContent = t.summaryEmptyServices;
      els.summaryServicesValue.appendChild(emptySpan);
    } else {
      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'summary-tags';
      selectedNames.forEach((name) => {
        const tag = document.createElement('span');
        tag.className = 'summary-tag';
        tag.textContent = name;
        tagsWrap.appendChild(tag);
      });
      els.summaryServicesValue.appendChild(tagsWrap);
    }

    const totalInfo = calculateSelectedTotal();
    if (totalInfo) {
      els.summaryTotalText.textContent = totalInfo.text;
      els.summaryTotalRow.hidden = false;
    } else {
      els.summaryTotalRow.hidden = true;
    }

    if (!els.summaryHint.hidden) {
      els.summaryHint.textContent = t.selectServiceHint;
    }

    els.whatsappBtnText.textContent = isShowPrices() ? t.ctaBtnWithPrice : t.ctaBtnNoPrice;
  }

  function updateBodySelection() {
    els.bodyGrid.querySelectorAll('.choice-btn').forEach((btn) => {
      const isSelected = btn.dataset.key === state.selectedBody;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    });
  }

  function updateServiceSelection() {
    els.servicesList.querySelectorAll('.service-btn').forEach((btn) => {
      const idx = Number(btn.dataset.index);
      const isSelected = state.selectedServices.has(idx);
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function updateTimeSelection() {
    els.timeGrid.querySelectorAll('.time-btn').forEach((btn) => {
      const isSelected = btn.dataset.key === state.selectedTime;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
  }

  function updateServicePricesInPlace() {
    if (!isShowPrices()) return;
    const services = Array.isArray(state.client.services) ? state.client.services : [];

    els.servicesList.querySelectorAll('.service-btn').forEach((btn) => {
      const idx = Number(btn.dataset.index);
      const priceEl = btn.querySelector('.service-btn__price');
      if (!priceEl) return;
      const priceInfo = resolveServicePrice(services[idx], state.selectedBody, state.lang);
      if (priceInfo) {
        priceEl.textContent = priceInfo.label;
      }
    });

    els.bentoGrid.querySelectorAll('.bento-card').forEach((card) => {
      const idx = Number(card.dataset.bentoIndex);
      const priceEl = card.querySelector('.bento-card__price');
      if (!priceEl) return;
      const priceInfo = resolveServicePrice(services[idx], state.selectedBody, state.lang);
      if (priceInfo) {
        priceEl.textContent = priceInfo.label;
      }
    });
  }

  function renderOrderForm() {
    const t = DICT[state.lang];
    const services = Array.isArray(state.client.services) ? state.client.services : [];

    els.orderTitle.textContent = t.orderTitle;
    els.orderSubtitle.textContent = t.orderSubtitle;
    els.step1Title.textContent = t.step1Title;
    els.bodyGrid.innerHTML = '';

    BODY_KEYS.forEach((key) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.dataset.key = key;
      btn.setAttribute('role', 'radio');
      const isSelected = state.selectedBody === key;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      btn.innerHTML = `${BODY_ICONS[key]}<span>${t.bodies[key]}</span>`;

      btn.addEventListener('click', () => {
        state.selectedBody = key;
        updateBodySelection();
        if (isShowPrices()) {
          updateServicePricesInPlace();
        }
        renderOrderSummary();
      });

      els.bodyGrid.appendChild(btn);
    });

    els.step2Title.textContent = t.step2Title;
    if (!els.serviceHint.hidden) {
      els.serviceHint.textContent = t.selectServiceHint;
    }

    els.servicesList.innerHTML = '';
    services.forEach((service, index) => {
      const label = state.lang === 'kz' ? service.kz || service.ru : service.ru;
      const priceInfo = resolveServicePrice(service, state.selectedBody, state.lang);
      const isSelected = state.selectedServices.has(index);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'service-btn';
      btn.dataset.index = String(index);
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

      const infoWrap = document.createElement('span');
      infoWrap.className = 'service-btn__info';

      const spanLabel = document.createElement('span');
      spanLabel.className = 'service-btn__label';
      spanLabel.textContent = label;
      infoWrap.appendChild(spanLabel);

      if (priceInfo) {
        const spanPrice = document.createElement('span');
        spanPrice.className = 'service-btn__price';
        spanPrice.textContent = priceInfo.label;
        infoWrap.appendChild(spanPrice);
      }

      const checkBox = document.createElement('span');
      checkBox.className = 'service-btn__check';
      checkBox.innerHTML = CHECK_ICON;

      btn.appendChild(infoWrap);
      btn.appendChild(checkBox);

      btn.addEventListener('click', () => {
        if (state.selectedServices.has(index)) {
          state.selectedServices.delete(index);
        } else {
          state.selectedServices.add(index);
        }

        if (state.selectedServices.size > 0) {
          clearServiceError();
        }
        updateServiceSelection();
        renderOrderSummary();
      });

      els.servicesList.appendChild(btn);
    });

    els.step3Title.textContent = t.step3Title;
    els.timeGrid.innerHTML = '';
    TIME_KEYS.forEach((key) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'time-btn';
      btn.dataset.key = key;
      const isSelected = state.selectedTime === key;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.textContent = t.times[key];

      btn.addEventListener('click', () => {
        state.selectedTime = state.selectedTime === key ? null : key;
        updateTimeSelection();
        renderOrderSummary();
      });

      els.timeGrid.appendChild(btn);
    });

    els.carModelInput.placeholder = t.carPlaceholder;
    els.carModelLabel.textContent = t.carPlaceholder;
    els.carModelInput.value = state.carModel;

    renderOrderSummary();
  }

  function renderFooter() {
    const t = DICT[state.lang];
    const client = state.client;

    els.footerTitle.textContent = t.footerTitle;
    els.footerName.textContent = client.name;
    els.footerAddress.textContent = client.address || '';

    const schedule = getSchedule(client, state.lang);
    if (schedule) {
      els.footerSchedule.textContent = schedule;
      els.footerScheduleWrap.hidden = false;
    } else {
      els.footerScheduleWrap.hidden = true;
    }

    const mapUrl = getMapUrl(client);
    if (mapUrl) {
      els.footer2gisLink.href = mapUrl;
      els.footer2gisLabel.textContent = t.open2Gis;
      els.footer2gisLink.hidden = false;
    } else {
      els.footer2gisLink.hidden = true;
    }

    if (client.instagramUrl) {
      els.footerInstagramLink.href = client.instagramUrl;
      els.footerInstagramLink.hidden = false;
    } else {
      els.footerInstagramLink.hidden = true;
    }

    els.footerWhatsappBtn.href = getDirectWhatsappUrl();
    els.footerWhatsappText.textContent = t.footerWhatsappBtn;
    els.lightboxClose.setAttribute('aria-label', t.lightboxClose);

    syncLangSwitchers();
  }

  function renderAll() {
    renderTopAndHero();
    renderBento();
    renderProcessAndGallery();
    renderFaq();
    renderOrderForm();
    renderFooter();
  }

  function buildWhatsAppUrl() {
    const lang = state.lang;
    const t = DICT[lang];
    const client = state.client;
    const selectedServiceNames = getSelectedServiceNames();

    const trimmedCar = state.carModel.trim();
    let bodyText = '';
    let carModelText = '';

    if (state.selectedBody) {
      bodyText = t.bodies[state.selectedBody];
      carModelText = trimmedCar ? ` (${trimmedCar})` : '';
    } else if (trimmedCar) {
      bodyText = trimmedCar;
      carModelText = '';
    } else {
      bodyText = t.notSelectedBody;
      carModelText = '';
    }

    const timeText = state.selectedTime ? t.times[state.selectedTime] : t.notSelectedTime;
    const baseTemplate = isDemoMode() ? t.whatsappTemplate : t.whatsappTemplateLive;

    let message = baseTemplate
      .replace('{name}', client.name)
      .replace('{body}', bodyText)
      .replace('{carModel}', carModelText)
      .replace('{services}', selectedServiceNames.join(', '))
      .replace('{time}', timeText);

    const totalInfo = calculateSelectedTotal();
    if (totalInfo) {
      message += `\n${totalInfo.text}`;
    }

    const phone = getCleanPhone(client);
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function bindLangSwitcher(switcher) {
    if (!switcher) return;
    switcher.addEventListener('click', (event) => {
      const btn = event.target.closest('.lang-switch__btn');
      if (!btn || state.client.enableKz === false) return;

      const nextLang = btn.dataset.lang === 'kz' ? 'kz' : 'ru';
      if (nextLang !== state.lang) {
        state.lang = nextLang;
        renderAll();
      }
    });
  }

  function bindEvents() {
    bindLangSwitcher(els.headerLangSwitch);
    bindLangSwitcher(els.footerLangSwitch);

    els.demoBarClose.addEventListener('click', () => {
      state.bannerDismissed = true;
      els.demoBar.hidden = true;
    });

    els.carModelInput.addEventListener('input', (event) => {
      state.carModel = event.target.value;
      renderOrderSummary();
    });

    els.whatsappBtn.addEventListener('click', () => {
      if (state.selectedServices.size === 0) {
        showServiceError();
        return;
      }

      const url = buildWhatsAppUrl();
      els.whatsappBtn.dataset.waUrl = url;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    els.lightboxClose.addEventListener('click', closeLightbox);
    els.lightboxBackdrop.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !els.lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  async function init() {
    try {
      const response = await fetch('./clients.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const clientsMap = await response.json();
      const client = resolveClient(clientsMap);
      if (!client) {
        throw new Error('Empty clients.json');
      }

      state.client = client;
      if (client.enableKz === false) {
        state.lang = 'ru';
      }

      state.selectedBody = 'crossover';
      if (Array.isArray(client.services) && client.services.length > 0) {
        state.selectedServices.add(0);
      }

      applyAccentColor(client.accentColor);
      initHeroImage();
      bindEvents();
      renderAll();
    } catch (error) {
      console.error('Failed to load client config:', error);
      els.demoBar.hidden = false;
      els.demoBannerText.textContent = 'Ошибка загрузки конфигурации ./clients.json';
    }
  }

  init();
})();
