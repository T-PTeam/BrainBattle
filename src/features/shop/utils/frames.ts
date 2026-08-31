export type FrameRarity =
  'common' | 'epic' | 'legendary' | 'mythical' | 'ultramythical' | 'divine';

export type FrameDecor =
  | 'ring'
  | 'dots'
  | 'leaf'
  | 'moon'
  | 'wave'
  | 'heart'
  | 'spark'
  | 'steel'
  | 'flame'
  | 'wing'
  | 'horn'
  | 'petal'
  | 'shield'
  | 'comet'
  | 'crown'
  | 'halo'
  | 'blade'
  | 'runes'
  | 'burst'
  | 'classic'
  | 'aurora'
  | 'void'
  | 'orbit'
  | 'divine';

export interface AvatarFrameItem {
  id: string;
  name: string;
  price: number;
  rarity: FrameRarity;
  decor: FrameDecor;
  border: string;
  glow: string;
  ring: string;
  accent: string;
}

export const FREE_FRAME_ID = 'basic';

export const frameRarityLabels: Record<FrameRarity, string> = {
  common: 'Звичайна',
  epic: 'Епічна',
  legendary: 'Легендарна',
  mythical: 'Міфічна',
  ultramythical: 'Ультраміфічна',
  divine: 'Божественна',
};

export const frameRarityColors: Record<FrameRarity, string> = {
  common: '#94a3b8',
  epic: '#c084fc',
  legendary: '#fbbf24',
  mythical: '#f472b6',
  ultramythical: '#fde68a',
  divine: '#fff7ed',
};

export const framesCatalog: AvatarFrameItem[] = [
  {
    id: 'basic',
    name: 'Базова',
    price: 0,
    rarity: 'common',
    decor: 'ring',
    border: 'rgba(148, 163, 184, 0.7)',
    glow: 'rgba(148, 163, 184, 0.22)',
    ring: 'linear-gradient(135deg, #64748b, #1e293b)',
    accent: '#94a3b8',
  },
  {
    id: 'cloud',
    name: 'Хмарка',
    price: 260,
    rarity: 'common',
    decor: 'dots',
    border: '#bae6fd',
    glow: 'rgba(186, 230, 253, 0.35)',
    ring: 'linear-gradient(135deg, #e0f2fe, #38bdf8)',
    accent: '#7dd3fc',
  },
  {
    id: 'leaf',
    name: 'Листок',
    price: 300,
    rarity: 'common',
    decor: 'leaf',
    border: '#86efac',
    glow: 'rgba(134, 239, 172, 0.35)',
    ring: 'linear-gradient(135deg, #bbf7d0, #16a34a)',
    accent: '#4ade80',
  },
  {
    id: 'moon',
    name: 'Місяць',
    price: 340,
    rarity: 'common',
    decor: 'moon',
    border: '#c7d2fe',
    glow: 'rgba(199, 210, 254, 0.35)',
    ring: 'linear-gradient(135deg, #e0e7ff, #6366f1)',
    accent: '#a5b4fc',
  },
  {
    id: 'wave',
    name: 'Хвиля',
    price: 380,
    rarity: 'common',
    decor: 'wave',
    border: '#67e8f9',
    glow: 'rgba(103, 232, 249, 0.35)',
    ring: 'linear-gradient(135deg, #a5f3fc, #0891b2)',
    accent: '#22d3ee',
  },
  {
    id: 'heart',
    name: 'Серце',
    price: 420,
    rarity: 'common',
    decor: 'heart',
    border: '#f9a8d4',
    glow: 'rgba(249, 168, 212, 0.35)',
    ring: 'linear-gradient(135deg, #fbcfe8, #db2777)',
    accent: '#f472b6',
  },
  {
    id: 'burst-soft',
    name: 'Іскра',
    price: 460,
    rarity: 'common',
    decor: 'spark',
    border: '#fdba74',
    glow: 'rgba(253, 186, 116, 0.35)',
    ring: 'linear-gradient(135deg, #fed7aa, #ea580c)',
    accent: '#fb923c',
  },
  {
    id: 'circle-steel',
    name: 'Кільце',
    price: 500,
    rarity: 'common',
    decor: 'steel',
    border: '#cbd5e1',
    glow: 'rgba(203, 213, 225, 0.3)',
    ring: 'linear-gradient(135deg, #e2e8f0, #475569)',
    accent: '#e2e8f0',
  },
  {
    id: 'flame',
    name: 'Полумʼя',
    price: 1050,
    rarity: 'epic',
    decor: 'flame',
    border: '#fb923c',
    glow: 'rgba(251, 146, 60, 0.55)',
    ring: 'linear-gradient(180deg, #fde68a, #f97316, #7f1d1d)',
    accent: '#fdba74',
  },
  {
    id: 'wing',
    name: 'Крила',
    price: 1200,
    rarity: 'epic',
    decor: 'wing',
    border: '#a5b4fc',
    glow: 'rgba(165, 180, 252, 0.55)',
    ring: 'linear-gradient(135deg, #c7d2fe, #6366f1, #312e81)',
    accent: '#818cf8',
  },
  {
    id: 'horn',
    name: 'Роги',
    price: 1350,
    rarity: 'epic',
    decor: 'horn',
    border: '#f87171',
    glow: 'rgba(248, 113, 113, 0.5)',
    ring: 'linear-gradient(135deg, #fecaca, #dc2626, #450a0a)',
    accent: '#fca5a5',
  },
  {
    id: 'petal-epic',
    name: 'Квітка',
    price: 1500,
    rarity: 'epic',
    decor: 'petal',
    border: '#e879f9',
    glow: 'rgba(232, 121, 249, 0.5)',
    ring: 'linear-gradient(135deg, #f5d0fe, #c026d3, #4a044e)',
    accent: '#e879f9',
  },
  {
    id: 'shield-epic',
    name: 'Щит бурі',
    price: 1650,
    rarity: 'epic',
    decor: 'shield',
    border: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.55)',
    ring: 'linear-gradient(135deg, #7dd3fc, #0284c7, #0f172a)',
    accent: '#38bdf8',
  },
  {
    id: 'star-epic',
    name: 'Комета',
    price: 1800,
    rarity: 'epic',
    decor: 'comet',
    border: '#fde68a',
    glow: 'rgba(253, 230, 138, 0.5)',
    ring: 'linear-gradient(135deg, #fef08a, #f59e0b, #7c2d12)',
    accent: '#fbbf24',
  },
  {
    id: 'crown',
    name: 'Корона',
    price: 2600,
    rarity: 'legendary',
    decor: 'crown',
    border: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.65)',
    ring: 'linear-gradient(135deg, #fef08a, #f59e0b, #92400e)',
    accent: '#fde68a',
  },
  {
    id: 'halo-gold',
    name: 'Німб',
    price: 3000,
    rarity: 'legendary',
    decor: 'halo',
    border: '#fde68a',
    glow: 'rgba(253, 230, 138, 0.6)',
    ring: 'linear-gradient(135deg, #fffbeb, #fbbf24, #b45309)',
    accent: '#fef08a',
  },
  {
    id: 'blade-legend',
    name: 'Клинок світла',
    price: 3400,
    rarity: 'legendary',
    decor: 'blade',
    border: '#67e8f9',
    glow: 'rgba(103, 232, 249, 0.6)',
    ring: 'linear-gradient(160deg, #ecfeff, #22d3ee, #1e3a8a)',
    accent: '#67e8f9',
  },
  {
    id: 'hex-legend',
    name: 'Руни',
    price: 3800,
    rarity: 'legendary',
    decor: 'runes',
    border: '#c4b5fd',
    glow: 'rgba(196, 181, 253, 0.55)',
    ring: 'linear-gradient(135deg, #ddd6fe, #7c3aed, #1e1b4b)',
    accent: '#a78bfa',
  },
  {
    id: 'burst-legend',
    name: 'Спалах',
    price: 4200,
    rarity: 'legendary',
    decor: 'burst',
    border: '#fb7185',
    glow: 'rgba(251, 113, 133, 0.55)',
    ring: 'linear-gradient(135deg, #fecdd3, #e11d48, #4c0519)',
    accent: '#fb7185',
  },
  {
    id: 'plain',
    name: 'Пульсар',
    price: 7000,
    rarity: 'mythical',
    decor: 'classic',
    border: 'rgba(196, 181, 253, 0.95)',
    glow: 'rgba(167, 139, 250, 0.75)',
    ring: 'linear-gradient(135deg, #c4b5fd, #7c3aed, #22d3ee, #1e1b4b)',
    accent: '#c4b5fd',
  },
  {
    id: 'aurora-wing',
    name: 'Бореліс',
    price: 8500,
    rarity: 'mythical',
    decor: 'aurora',
    border: '#6ee7b7',
    glow: 'rgba(110, 231, 183, 0.7)',
    ring: 'linear-gradient(135deg, #34d399, #38bdf8, #a78bfa, #f472b6)',
    accent: '#6ee7b7',
  },
  {
    id: 'void-flame',
    name: 'Безодня',
    price: 9800,
    rarity: 'mythical',
    decor: 'void',
    border: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.75)',
    ring: 'linear-gradient(180deg, #a78bfa, #4c1d95, #000)',
    accent: '#c084fc',
  },
  {
    id: 'absolut',
    name: 'Абсолют',
    price: 25000,
    rarity: 'ultramythical',
    decor: 'orbit',
    border: '#fef08a',
    glow: 'rgba(253, 224, 71, 0.9)',
    ring: 'linear-gradient(135deg, #fef08a, #f472b6, #22d3ee, #a78bfa, #fbbf24)',
    accent: '#fef08a',
  },
  {
    id: 'sanctum',
    name: 'Святилище',
    price: 75000,
    rarity: 'divine',
    decor: 'divine',
    border: '#fffbeb',
    glow: 'rgba(255, 251, 235, 0.95)',
    ring: 'linear-gradient(135deg, #fffbeb, #fde68a, #fff, #fef3c7, #fbbf24)',
    accent: '#fef9c3',
  },
];

const frameOrder: Record<FrameRarity, number> = {
  common: 0,
  epic: 1,
  legendary: 2,
  mythical: 3,
  ultramythical: 4,
  divine: 5,
};

export function getFrameById(id: string): AvatarFrameItem {
  return (
    framesCatalog.find((frame) => frame.id === id) ??
    framesCatalog.find((frame) => frame.id === FREE_FRAME_ID) ??
    framesCatalog[0]
  );
}

export function isKnownFrameId(id: string): boolean {
  return framesCatalog.some((frame) => frame.id === id);
}

export function sortFramesByRarity(
  frames: AvatarFrameItem[],
): AvatarFrameItem[] {
  return [...frames].sort((a, b) => {
    const byRarity = frameOrder[a.rarity] - frameOrder[b.rarity];
    if (byRarity !== 0) return byRarity;
    return a.price - b.price;
  });
}
