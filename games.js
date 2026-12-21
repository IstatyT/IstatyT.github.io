// ===== ДАННЫЕ ИГР =====
// cover    — ссылка на обложку (внешняя)
// screenshots — массив ссылок на скриншоты (внешние)
// emoji    — заглушка, если картинка не загрузилась
// link     — внешняя ссылка на скачивание
const GAMES = [
  {
    id: "Last Day On Earth Survival",
    title: "Last Day",
    emoji: "",
    genre: "Экшен",
    size: "1.141 ГБ",
    rating: "4.3",
    badge: { text: "Новинка", type: "new" },
    desc: "Чит-меню by BlackMod Team.",
    full: "Чит-меню by BlackMod Team.",
    cover: "https://freesoft.ru/storage/images/215/2149/214891/214891_normal.png",
    screenshots: [
      "https://i.ytimg.com/vi/5eUu2Xrae0U/maxresdefault.jpg",
      "https://vkplay.ru/hotbox/content_files/game/2025/04/23/9de3a5b29b7342628df68cdcdc3ac032.jpg",
      "https://i.ytimg.com/vi/PP6QQ8e8lCw/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGFogZSg3MA8=&amp;rs=AOn4CLAcUKEcMeeowFh9HqSIK38Z3UtHUw"
    ],
    link: "https://passgame.ru/last-day-on-earth-survival/?ysclid=mxwurbjuay372336712#"
  },
  {
    id: "shadow-realms",
    title: "Shadow Realms",
    emoji: "⚔️",
    genre: "RPG",
    size: "3.5 ГБ",
    rating: "4.9",
    badge: { text: "Хит", type: "hot" },
    desc: "Фэнтезийная RPG с открытым миром и глубоким сюжетом.",
    full: "Shadow Realms — масштабная фэнтезийная RPG с открытым миром. Исследуйте десятки локаций, сражайтесь с древними монстрами и развивайте дерево навыков.",
    cover: "https://picsum.photos/seed/shadowrealms/640/360",
    screenshots: [
      "https://picsum.photos/seed/shadowrealms1/640/360",
      "https://picsum.photos/seed/shadowrealms2/640/360",
      "https://picsum.photos/seed/shadowrealms3/640/360"
    ],
    link: "https://example.com/download/shadow-realms.zip"
  },
  {
    id: "pixel-builder",
    title: "Pixel Builder",
    emoji: "🧱",
    genre: "Песочница",
    size: "450 МБ",
    rating: "4.6",
    badge: null,
    desc: "Стройте свой мир из пикселей. Мультиплеер и моды.",
    full: "Pixel Builder — песочница, где вы строите всё что угодно из пикселей. Поддерживается мультиплеер до 8 игроков и система модов.",
    cover: "https://picsum.photos/seed/pixelbuilder/640/360",
    screenshots: [
      "https://picsum.photos/seed/pixelbuilder1/640/360",
      "https://picsum.photos/seed/pixelbuilder2/640/360",
      "https://picsum.photos/seed/pixelbuilder3/640/360"
    ],
    link: "https://example.com/download/pixel-builder.zip"
  },
  {
    id: "sky-warriors",
    title: "Sky Warriors",
    emoji: "✈️",
    genre: "Экшен",
    size: "2.1 ГБ",
    rating: "4.5",
    badge: null,
    desc: "Воздушные бои на реактивных истребителях.",
    full: "Sky Warriors — воздушный экшен, где вы управляете реактивными истребителями. Реалистичная физика полёта и 30 миссий.",
    cover: "https://picsum.photos/seed/skywarriors/640/360",
    screenshots: [
      "https://picsum.photos/seed/skywarriors1/640/360",
      "https://picsum.photos/seed/skywarriors2/640/360",
      "https://picsum.photos/seed/skywarriors3/640/360"
    ],
    link: "https://example.com/download/sky-warriors.zip"
  },
  {
    id: "zombie-siege",
    title: "Zombie Siege",
    emoji: "🧟",
    genre: "Шутер",
    size: "2.8 ГБ",
    rating: "4.7",
    badge: { text: "Хит", type: "hot" },
    desc: "Выживание в городе, захваченном зомби. Кооп на 4 игрока.",
    full: "Zombie Siege — кооперативный шутер о выживании в городе, захваченном зомби. Собирайте ресурсы, стройте укрытия и отбивайтесь от волн заражённых.",
    cover: "https://picsum.photos/seed/zombiesiege/640/360",
    screenshots: [
      "https://picsum.photos/seed/zombiesiege1/640/360",
      "https://picsum.photos/seed/zombiesiege2/640/360",
      "https://picsum.photos/seed/zombiesiege3/640/360"
    ],
    link: "https://example.com/download/zombie-siege.zip"
  },
  {
    id: "puzzle-kingdom",
    title: "Puzzle Kingdom",
    emoji: "🧩",
    genre: "Головоломка",
    size: "120 МБ",
    rating: "4.4",
    badge: null,
    desc: "200+ уровней логических головоломок для всей семьи.",
    full: "Puzzle Kingdom — коллекция из 200+ логических головоломок для всей семьи. Уровни разной сложности и ежедневные задания.",
    cover: "https://picsum.photos/seed/puzzlekingdom/640/360",
    screenshots: [
      "https://picsum.photos/seed/puzzlekingdom1/640/360",
      "https://picsum.photos/seed/puzzlekingdom2/640/360",
      "https://picsum.photos/seed/puzzlekingdom3/640/360"
    ],
    link: "https://example.com/download/puzzle-kingdom.zip"
  },
  {
    id: "space-odyssey",
    title: "Space Odyssey",
    emoji: "🚀",
    genre: "Симулятор",
    size: "4.0 ГБ",
    rating: "4.8",
    badge: { text: "Новинка", type: "new" },
    desc: "Исследуйте галактику, стройте корабли и колонии.",
    full: "Space Odyssey — космический симулятор. Исследуйте звёздные системы, проектируйте корабли и стройте колонии.",
    cover: "https://picsum.photos/seed/spaceodyssey/640/360",
    screenshots: [
      "https://picsum.photos/seed/spaceodyssey1/640/360",
      "https://picsum.photos/seed/spaceodyssey2/640/360",
      "https://picsum.photos/seed/spaceodyssey3/640/360"
    ],
    link: "https://example.com/download/space-odyssey.zip"
  },
  {
    id: "mystery-detective",
    title: "Mystery Detective",
    emoji: "🕵️",
    genre: "Квест",
    size: "800 МБ",
    rating: "4.6",
    badge: null,
    desc: "Раскройте 10 запутанных дел в детективном приключении.",
    full: "Mystery Detective — детективное приключение, в котором вам предстоит раскрыть 10 запутанных дел. Собирайте улики и допрашивайте свидетелей.",
    cover: "https://picsum.photos/seed/mysterydetective/640/360",
    screenshots: [
      "https://picsum.photos/seed/mysterydetective1/640/360",
      "https://picsum.photos/seed/mysterydetective2/640/360",
      "https://picsum.photos/seed/mysterydetective3/640/360"
    ],
    link: "https://example.com/download/mystery-detective.zip"
  }
];
