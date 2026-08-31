export type SkinRarity =
  | 'common'
  | 'rare'
  | 'epic'
  | 'legendary'
  | 'mythical'
  | 'ultramythical'
  | 'divine'
  | 'cosmic';

export interface Skin {
  id: string;
  name: string;
  emoji: string;
  price: number;
  rarity: SkinRarity;
}

export const rarityLabels: Record<SkinRarity, string> = {
  common: 'Звичайний',
  rare: 'Рідкісний',
  epic: 'Епічний',
  legendary: 'Легендарний',
  mythical: 'Міфічний',
  ultramythical: 'Ультраміфічний',
  divine: 'Божественний',
  cosmic: 'Космічний',
};

export const rarityColors: Record<SkinRarity, string> = {
  common: '#94a3b8',
  rare: '#38bdf8',
  epic: '#c084fc',
  legendary: '#fbbf24',
  mythical: '#f472b6',
  ultramythical: '#fde68a',
  divine: '#fff7ed',
  cosmic: '#e9d5ff',
};

export const FREE_STARTER_SKIN_ID = 'novice';

export const skinsCatalog: Skin[] = [
  {
    id: 'novice',
    name: 'Новачок',
    emoji: '🎯',
    price: 0,
    rarity: 'common',
  },
  {
    id: 'fox',
    name: 'Лис',
    emoji: '🦊',
    price: 280,
    rarity: 'common',
  },
  {
    id: 'cat',
    name: 'Кіт',
    emoji: '🐱',
    price: 300,
    rarity: 'common',
  },
  {
    id: 'panda',
    name: 'Панда',
    emoji: '🐼',
    price: 320,
    rarity: 'common',
  },
  {
    id: 'owl',
    name: 'Сова',
    emoji: '🦉',
    price: 350,
    rarity: 'common',
  },
  {
    id: 'wolf',
    name: 'Вовк',
    emoji: '🐺',
    price: 380,
    rarity: 'common',
  },
  {
    id: 'bear',
    name: 'Ведмідь',
    emoji: '🐻',
    price: 400,
    rarity: 'common',
  },
  {
    id: 'robot',
    name: 'Робот',
    emoji: '🤖',
    price: 1200,
    rarity: 'epic',
  },
  {
    id: 'wizard',
    name: 'Маг',
    emoji: '🧙',
    price: 1350,
    rarity: 'epic',
  },
  {
    id: 'alien',
    name: 'Іншопланетянин',
    emoji: '👽',
    price: 1500,
    rarity: 'epic',
  },
  {
    id: 'dragon',
    name: 'Дракон',
    emoji: '🐉',
    price: 1650,
    rarity: 'epic',
  },
  {
    id: 'phoenix',
    name: 'Фенікс',
    emoji: '🔥',
    price: 1800,
    rarity: 'epic',
  },
  {
    id: 'cyber',
    name: 'Кібермозок',
    emoji: '🧠',
    price: 1950,
    rarity: 'epic',
  },
  {
    id: 'vampire',
    name: 'Вампір',
    emoji: '🧛',
    price: 2050,
    rarity: 'epic',
  },
  {
    id: 'samurai',
    name: 'Самурай',
    emoji: '⚔️',
    price: 2200,
    rarity: 'epic',
  },
  {
    id: 'ninja',
    name: 'Ніндзя',
    emoji: '🥷',
    price: 2600,
    rarity: 'legendary',
  },
  {
    id: 'crown',
    name: 'Король арени',
    emoji: '👑',
    price: 2800,
    rarity: 'legendary',
  },
  {
    id: 'legend',
    name: 'Легенда',
    emoji: '⚡',
    price: 3000,
    rarity: 'legendary',
  },
  {
    id: 'void',
    name: 'Порожнеча',
    emoji: '🌑',
    price: 3300,
    rarity: 'legendary',
  },
  {
    id: 'titan',
    name: 'Титан',
    emoji: '🗿',
    price: 3500,
    rarity: 'legendary',
  },
  {
    id: 'bunny',
    name: 'Кролик',
    emoji: '🐰',
    price: 290,
    rarity: 'common',
  },
  {
    id: 'frog',
    name: 'Жаба',
    emoji: '🐸',
    price: 310,
    rarity: 'common',
  },
  {
    id: 'dog',
    name: 'Пес',
    emoji: '🐶',
    price: 330,
    rarity: 'common',
  },
  {
    id: 'chick',
    name: 'Курча',
    emoji: '🐣',
    price: 345,
    rarity: 'common',
  },
  {
    id: 'mouse',
    name: 'Миша',
    emoji: '🐭',
    price: 360,
    rarity: 'common',
  },
  {
    id: 'koala',
    name: 'Коала',
    emoji: '🐨',
    price: 375,
    rarity: 'common',
  },
  {
    id: 'penguin',
    name: 'Пінгвін',
    emoji: '🐧',
    price: 390,
    rarity: 'common',
  },
  {
    id: 'ghost',
    name: 'Привид',
    emoji: '👻',
    price: 1250,
    rarity: 'epic',
  },
  {
    id: 'pirate',
    name: 'Пірат',
    emoji: '🏴‍☠️',
    price: 1400,
    rarity: 'epic',
  },
  {
    id: 'astronaut',
    name: 'Астронавт',
    emoji: '🧑‍🚀',
    price: 1550,
    rarity: 'epic',
  },
  {
    id: 'unicorn',
    name: 'Єдиноріг',
    emoji: '🦄',
    price: 1700,
    rarity: 'epic',
  },
  {
    id: 'genie',
    name: 'Джин',
    emoji: '🧞',
    price: 1850,
    rarity: 'epic',
  },
  {
    id: 'mermaid',
    name: 'Русалка',
    emoji: '🧜',
    price: 2000,
    rarity: 'epic',
  },
  {
    id: 'knight',
    name: 'Лицар',
    emoji: '🛡️',
    price: 2100,
    rarity: 'epic',
  },
  {
    id: 'mecha',
    name: 'Меха',
    emoji: '🦾',
    price: 2250,
    rarity: 'epic',
  },
  {
    id: 'nebula',
    name: 'Туманність',
    emoji: '💫',
    price: 2700,
    rarity: 'legendary',
  },
  {
    id: 'storm',
    name: 'Буря',
    emoji: '⛈️',
    price: 2900,
    rarity: 'legendary',
  },
  {
    id: 'oracle',
    name: 'Оракул',
    emoji: '🔮',
    price: 3100,
    rarity: 'legendary',
  },
  {
    id: 'shadow',
    name: 'Тінь',
    emoji: '🕶️',
    price: 3400,
    rarity: 'legendary',
  },
  {
    id: 'galaxy',
    name: 'Галактика',
    emoji: '🌌',
    price: 7500,
    rarity: 'mythical',
  },
  {
    id: 'blackhole',
    name: 'Безодня',
    emoji: '🕳️',
    price: 8500,
    rarity: 'mythical',
  },
  {
    id: 'chronos',
    name: 'Хронос',
    emoji: '⌛',
    price: 9200,
    rarity: 'mythical',
  },
  {
    id: 'absolute',
    name: 'Абсолют',
    emoji: '💎',
    price: 10000,
    rarity: 'mythical',
  },
  {
    id: 'hedgehog',
    name: 'Їжак',
    emoji: '🦔',
    price: 270,
    rarity: 'common',
  },
  {
    id: 'turtle',
    name: 'Черепаха',
    emoji: '🐢',
    price: 295,
    rarity: 'common',
  },
  {
    id: 'bee',
    name: 'Бджола',
    emoji: '🐝',
    price: 315,
    rarity: 'common',
  },
  {
    id: 'monkey',
    name: 'Мавпа',
    emoji: '🐵',
    price: 355,
    rarity: 'common',
  },
  {
    id: 'duck',
    name: 'Качка',
    emoji: '🦆',
    price: 370,
    rarity: 'common',
  },
  {
    id: 'ice',
    name: 'Крига',
    emoji: '🧊',
    price: 520,
    rarity: 'rare',
  },
  {
    id: 'flame',
    name: 'Полумʼя',
    emoji: '🧡',
    price: 580,
    rarity: 'rare',
  },
  {
    id: 'bolt',
    name: 'Блискавка',
    emoji: '⚡',
    price: 640,
    rarity: 'rare',
  },
  {
    id: 'crystal',
    name: 'Кристал',
    emoji: '💠',
    price: 720,
    rarity: 'rare',
  },
  {
    id: 'moon',
    name: 'Місяць',
    emoji: '🌙',
    price: 800,
    rarity: 'rare',
  },
  {
    id: 'neon',
    name: 'Неон',
    emoji: '💚',
    price: 1280,
    rarity: 'epic',
  },
  {
    id: 'reaper',
    name: 'Жнець',
    emoji: '☠️',
    price: 1420,
    rarity: 'epic',
  },
  {
    id: 'sphinx',
    name: 'Сфінкс',
    emoji: '🦁',
    price: 1580,
    rarity: 'epic',
  },
  {
    id: 'kraken',
    name: 'Кракен',
    emoji: '🦑',
    price: 1740,
    rarity: 'epic',
  },
  {
    id: 'arcade',
    name: 'Аркада',
    emoji: '🕹️',
    price: 1900,
    rarity: 'epic',
  },
  {
    id: 'aurora',
    name: 'Сяйво',
    emoji: '🌈',
    price: 2650,
    rarity: 'legendary',
  },
  {
    id: 'comet',
    name: 'Комета',
    emoji: '☄️',
    price: 2850,
    rarity: 'legendary',
  },
  {
    id: 'eden',
    name: 'Едем',
    emoji: '🌿',
    price: 3050,
    rarity: 'legendary',
  },
  {
    id: 'oblivion',
    name: 'Забуття',
    emoji: '🌫️',
    price: 3250,
    rarity: 'legendary',
  },
  {
    id: 'sovereign',
    name: 'Суверен',
    emoji: '🏰',
    price: 3550,
    rarity: 'legendary',
  },
  {
    id: 'singularity',
    name: 'Сингулярність',
    emoji: '🌀',
    price: 11000,
    rarity: 'mythical',
  },
  {
    id: 'eternity',
    name: 'Вічність',
    emoji: '⏳',
    price: 12000,
    rarity: 'mythical',
  },
  {
    id: 'prism',
    name: 'Призма',
    emoji: '🔷',
    price: 13000,
    rarity: 'mythical',
  },
  {
    id: 'nova',
    name: 'Нова',
    emoji: '🌟',
    price: 14000,
    rarity: 'mythical',
  },
  {
    id: 'omega',
    name: 'Омега',
    emoji: 'Ω',
    price: 15000,
    rarity: 'mythical',
  },
  {
    id: 'archon',
    name: 'Архонт',
    emoji: '👁️',
    price: 25000,
    rarity: 'ultramythical',
  },
  {
    id: 'nexus',
    name: 'Нексус',
    emoji: '⚛️',
    price: 35000,
    rarity: 'ultramythical',
  },
  {
    id: 'infinitum',
    name: 'Інфінітум',
    emoji: '🌠',
    price: 50000,
    rarity: 'ultramythical',
  },
  {
    id: 'morph',
    name: 'Морф',
    emoji: '🧬',
    price: 600,
    rarity: 'common',
  },
  {
    id: 'eclipse',
    name: 'Екліпс',
    emoji: '🌘',
    price: 1100,
    rarity: 'rare',
  },
  {
    id: 'leviathan',
    name: 'Левіафан',
    emoji: '🐙',
    price: 2400,
    rarity: 'epic',
  },
  {
    id: 'relic',
    name: 'Реліквія',
    emoji: '🗿',
    price: 5200,
    rarity: 'legendary',
  },
  {
    id: 'dreamweaver',
    name: 'Ткач снів',
    emoji: '🌀',
    price: 18000,
    rarity: 'mythical',
  },
  {
    id: 'seraph',
    name: 'Астральний Архонт',
    emoji: '👁️',
    price: 100000,
    rarity: 'divine',
  },
  {
    id: 'aetherion',
    name: 'Ефіріон',
    emoji: '🪽',
    price: 150000,
    rarity: 'divine',
  },
  {
    id: 'solaris',
    name: 'Зоряний Розлом',
    emoji: '🌌',
    price: 200000,
    rarity: 'divine',
  },
  {
    id: 'cosmic',
    name: 'Сонячна Система',
    emoji: '🪐',
    price: 500000,
    rarity: 'cosmic',
  },
];

export function getSkinById(id: string): Skin {
  return (
    skinsCatalog.find((skin) => skin.id === id) ??
    skinsCatalog.find((skin) => skin.id === FREE_STARTER_SKIN_ID) ??
    skinsCatalog[0]
  );
}

export function formatCoins(amount: number): string {
  const abs = Math.abs(amount);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  let word = 'монет';
  if (mod10 === 1 && mod100 !== 11) {
    word = 'монета';
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    word = 'монети';
  }
  return `${amount} ${word}`;
}

export function getEquippedEmoji(skinId: string): string {
  return getSkinById(skinId).emoji;
}

const rarityOrder: Record<SkinRarity, number> = {
  common: 0,
  rare: 1,
  epic: 2,
  legendary: 3,
  mythical: 4,
  ultramythical: 5,
  divine: 6,
  cosmic: 7,
};

export function sortSkinsByRarity(skins: Skin[]): Skin[] {
  return [...skins].sort((a, b) => {
    const byRarity = rarityOrder[a.rarity] - rarityOrder[b.rarity];
    if (byRarity !== 0) return byRarity;
    return a.price - b.price;
  });
}
