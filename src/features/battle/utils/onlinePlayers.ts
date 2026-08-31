export interface OnlineRival {
  name: string;
  emoji: string;
  skinId: string;
  level: number;
  city: string;
  rating: number;
}

const names = [
  'DimaUA',
  'MashaQuiz',
  'OlehBrain',
  'SashaLogic',
  'KatyaWin',
  'AndriyPro',
  'NazarFast',
  'IraMind',
  'VovaKing',
  'SofiaSmart',
  'MaxSpeed',
  'LizaGenius',
  'TarasIQ',
  'AnyaSpark',
  'BohdanAce',
  'YuliaFlash',
  'KirilNova',
  'PolinaRay',
  'ArtemCore',
  'NastiaBolt',
  'RomaEdge',
  'AlinaPulse',
  'YehorSharp',
  'DanaQuest',
  'MaksymX',
  'VikaStorm',
  'IhorPixel',
  'OlyaNova',
  'DenysAce',
  'TaniaBlitz',
];

const botSkins = [
  { id: 'fox', emoji: '🦊' },
  { id: 'cat', emoji: '🐱' },
  { id: 'panda', emoji: '🐼' },
  { id: 'robot', emoji: '🤖' },
  { id: 'wizard', emoji: '🧙' },
  { id: 'ninja', emoji: '🥷' },
  { id: 'dragon', emoji: '🐉' },
  { id: 'crown', emoji: '👑' },
];
const cities = [
  'Київ',
  'Львів',
  'Харків',
  'Одеса',
  'Дніпро',
  'Запоріжжя',
  'Вінниця',
  'Полтава',
  'Чернівці',
  'Рівне',
];

function rand(min: number, max: number) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

export function createOnlineRival(exclude: string[] = []): OnlineRival {
  const available = names.filter((n) => !exclude.includes(n));
  const name =
    available[Math.floor(Math.random() * available.length)] ??
    `Player${rand(100, 999)}`;
  const skin = botSkins[Math.floor(Math.random() * botSkins.length)];
  return {
    name,
    emoji: skin.emoji,
    skinId: skin.id,
    level: rand(3, 28),
    city: cities[Math.floor(Math.random() * cities.length)],
    rating: rand(920, 1480),
  };
}

export function createOnlineLobby(count: number): OnlineRival[] {
  const rivals: OnlineRival[] = [];
  for (let i = 0; i < count; i += 1) {
    rivals.push(createOnlineRival(rivals.map((r) => r.name)));
  }
  return rivals;
}
