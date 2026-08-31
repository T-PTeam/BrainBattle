export interface DonatePack {
  id: string;
  coins: number;
  priceLabel: string;
  accent: string;
}

export const donatePacks: DonatePack[] = [
  {
    id: 'pack_s',
    coins: 1000,
    priceLabel: '29 грн',
    accent: '#38bdf8',
  },
  {
    id: 'pack_m',
    coins: 5000,
    priceLabel: '99 грн',
    accent: '#a78bfa',
  },
  {
    id: 'pack_l',
    coins: 15000,
    priceLabel: '249 грн',
    accent: '#fbbf24',
  },
  {
    id: 'pack_xl',
    coins: 50000,
    priceLabel: '599 грн',
    accent: '#f472b6',
  },
];
