window.CLUB_CONFIG = {
  // Єдине місце для дати старту наступного потоку (YYYY-MM-DD).
  // Після місяця від цієї дати, якщо нову не задано, на сайті буде «Вже скоро!».
  // Щоб одразу показати «Вже скоро!» — поставте null або "".
  startDate: "2026-11-23",
  comingSoonLabel: "Вже скоро!",

  courses: [
    {
      id: "evening-club",
      title: "Вечірній клуб тейпування",
      description:
        "30 днів участі + 15 додаткових днів доступу до матеріалів та записів. Після оплати напишіть Яніні в Telegram — вона додасть вас до закритого клубу.",
      price: "550 грн",
      payUrl: "https://secure.wayforpay.com/button/be814dabdf12f",
      cta: "Оплатити участь",
      telegramUrl: "https://t.me/yanina_vov",
      telegramCta: "Написати Яніні в Telegram",
      featured: true,
      includes: [
        "онлайн-зустрічі о 20:00",
        "записи ефірів",
        "відеоінструкції",
        "тейпування обличчя та тіла",
        "перевірка техніки",
        "закритий Telegram-клуб",
        "супровід протягом місяця",
        "вигідна ціна на тейпи",
      ],
    },
  ],

  reviews: [
    { src: "assets/reviews/IMG_1392.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1393.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1394.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1395.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1396.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1397.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1398.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1399.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1400.jpg", alt: "Відгук учасниці клубу" },
    { src: "assets/reviews/IMG_1401.jpg", alt: "Відгук учасниці клубу" },
  ],

  // WayForPay для магазину (кошик + віджет оплати).
  // Дані з кабінету WayForPay → Налаштування магазину.
  wayforpay: {
    merchantAccount: "",
    merchantDomainName: "taping.in.ua",
    secretKey: "",
    currency: "UAH",
    language: "UA",
  },

  shop: {
    note: "Додайте тейпи в кошик і оплатіть через WayForPay прямо на сайті.",
    products: [
      {
        id: "ares-beauty-tape",
        title: "Ares Beauty 5см х 5м",
        fullTitle: "Кінезіо тейп для обличчя Ares Beauty 5см х 5м",
        tag: "Для обличчя",
        price: "357 грн",
        image: "assets/shop/ares-beauty-tape.jpg",
      },
      {
        id: "ares-beauty-gentle-tape",
        title: "Ares Beauty Gentle 5см х 5м",
        fullTitle: "Кінезіо тейп для обличчя Ares Beauty Gentle 5см х 5м",
        tag: "Для обличчя",
        price: "357 грн",
        image: "assets/shop/ares-beauty-gentle-tape.png",
      },
      {
        id: "kindmax-face-tape",
        title: "Kindmax Face Tape 5см х 5м",
        fullTitle: "Кінезіо тейп для обличчя Kindmax Face Tape 5см х 5м",
        tag: "Для обличчя",
        price: "225 грн",
        image: "assets/shop/kindmax-face-tape.jpg",
      },
      {
        id: "ares-beauty-gentle-half-tape",
        title: "Ares Beauty Gentle Half 2,5см х 10м",
        fullTitle: "Кінезіо тейп для обличчя Ares Beauty Gentle Half 2,5см х 10м",
        tag: "Для обличчя",
        price: "357 грн",
        image: "assets/shop/ares-beauty-gentle-half-tape.jpg",
      },
      {
        id: "rocktape-digit-gentle",
        title: "RockTape Beauty Half Gentle 2,5см х 10м",
        fullTitle: "Кінезіо тейп для обличчя RockTape Beauty Half Gentle 2,5см х 10м",
        tag: "Для обличчя",
        price: "656 грн",
        image: "assets/shop/rocktape-digit-gentle.png",
      },
      {
        id: "ares-kinesiology-tape",
        title: "Ares Uncut 5см х 5м Корея",
        fullTitle: "Кінезіо тейп Ares Uncut 5см х 5м Корея",
        tag: "Для тіла",
        price: "315 грн",
        image: "assets/shop/ares-kinesiology-tape.jpg",
      },
      {
        id: "ares-air-punch",
        title: "Ares Air Punch 5см х 5м з перфорацією",
        fullTitle: "Кінезіо тейп Ares Air Punch 5см х 5м з перфорацією",
        tag: "Для тіла",
        price: "387 грн",
        image: "assets/shop/ares-air-punch.jpg",
      },
      {
        id: "kindmax-kinesiology-tape",
        title: "Kindmax 5см х 5м",
        fullTitle: "Кінезіо тейп Kindmax 5см х 5м",
        tag: "Для тіла",
        price: "200 грн",
        image: "assets/shop/kindmax-kinesiology-tape.jpg",
      },
      {
        id: "rocktape-kinesiology-tape",
        title: "RockTape #2 Standard 5см х 5м",
        fullTitle: "Кінезіо тейп RockTape #2 Standard 5см х 5м",
        tag: "Для тіла",
        price: "616 грн",
        image: "assets/shop/rocktape-kinesiology-tape.jpg",
      },
      {
        id: "rocktape-tape-designer",
        title: "RockTape #2 Design 5см х 5м принти",
        fullTitle: "Кінезіо тейп RockTape #2 Design 5см х 5м принти",
        tag: "Для тіла",
        price: "656 грн",
        image: "assets/shop/rocktape-tape-designer.jpg",
      },
      {
        id: "ares-extreme-kinesiology-tape",
        title: "Ares Extreme 5см х 5м",
        fullTitle: "Кінезіо тейп Ares Extreme 5см х 5м",
        tag: "Для тіла",
        price: "357 грн",
        image: "assets/shop/ares-extreme-kinesiology-tape.jpg",
      },
      {
        id: "rocktape-h2o-kinesiology-tape",
        title: "RockTape #3 H2O 5см х 5м водостійкий",
        fullTitle: "Кінезіо тейп RockTape #3 H2O 5см х 5м водостійкий",
        tag: "Для тіла",
        price: "656 грн",
        image: "assets/shop/rocktape-h2o-kinesiology-tape.jpg",
      },
    ],
  },
};
