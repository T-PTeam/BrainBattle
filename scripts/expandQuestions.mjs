import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(
  __dirname,
  '..',
  'src',
  'features',
  'battle',
  'utils',
  'questionsData.ts',
);

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueOptions(correct, wrongs) {
  const set = new Set([String(correct), ...wrongs.map(String)]);
  const opts = [...set].slice(0, 4);
  while (opts.length < 4) {
    opts.push(String(Number(correct) + opts.length * 3 + 11));
  }
  const shuffled = shuffle(opts);
  return {
    options: shuffled,
    correctIndex: shuffled.indexOf(String(correct)),
  };
}

function estimateDifficulty(q) {
  if (q.category === 'reaction') return q.timeLimit <= 5 ? 3 : 2;
  if (q.category === 'math') {
    if (q.text.includes('%') || q.text.includes('²')) return 2;
    const mul = q.text.match(/(\d+)\s*[×x]\s*(\d+)/);
    if (mul && (Number(mul[1]) >= 13 || Number(mul[2]) >= 13)) return 3;
    const add = q.text.match(/(\d+)\s*\+\s*(\d+)\s*\+\s*(\d+)/);
    if (add) return 3;
    return 1;
  }
  if (q.category === 'logic') return q.timeLimit >= 14 ? 3 : 2;
  if (q.category === 'memory') return q.text.includes('4') ? 3 : 2;
  return 1;
}

function validateQuestion(q, index) {
  const errors = [];
  if (!q.id) errors.push(`#${index}: missing id`);
  if (!q.text || typeof q.text !== 'string') errors.push(`#${index}: bad text`);
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`${q.id}: options must be 4`);
  } else {
    const uniq = new Set(q.options.map(String));
    if (uniq.size !== 4) errors.push(`${q.id}: duplicate options`);
  }
  if (
    typeof q.correctIndex !== 'number' ||
    q.correctIndex < 0 ||
    q.correctIndex > 3
  ) {
    errors.push(`${q.id}: bad correctIndex`);
  }
  if (
    !['math', 'logic', 'memory', 'reaction', 'general'].includes(q.category)
  ) {
    errors.push(`${q.id}: bad category`);
  }
  if (typeof q.timeLimit !== 'number' || q.timeLimit < 3 || q.timeLimit > 40) {
    errors.push(`${q.id}: bad timeLimit`);
  }
  if (![1, 2, 3].includes(q.difficulty)) {
    errors.push(`${q.id}: bad difficulty`);
  }
  return errors;
}

const rawFile = readFileSync(dataPath, 'utf8');
const body = rawFile
  .replace(/^[\s\S]*?export const questionsBank: Question\[\] = /, '')
  .replace(/;\s*$/, '');
const existing = Function(`"use strict"; return (${body});`)();

const seenText = new Set(existing.map((q) => `${q.category}|${q.text}`));
const seenId = new Set(existing.map((q) => q.id));
const created = [];

function add(q) {
  const key = `${q.category}|${q.text}`;
  if (seenText.has(key) || seenId.has(q.id)) return false;
  const difficulty = q.difficulty ?? estimateDifficulty(q);
  const next = { ...q, difficulty };
  const errors = validateQuestion(next, created.length);
  if (errors.length) return false;
  seenText.add(key);
  seenId.add(q.id);
  created.push(next);
  return true;
}

for (let a = 13; a <= 24; a += 1) {
  for (let b = 13; b <= 19; b += 1) {
    const correct = a * b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + a,
      correct - b,
      a + b,
      correct + 10,
    ]);
    add({
      id: `x2-mul-${a}-${b}`,
      text: `Скільки буде ${a} × ${b}?`,
      options,
      correctIndex,
      category: 'math',
      timeLimit: 14,
      difficulty: 3,
    });
  }
}

for (let a = 100; a <= 250; a += 5) {
  for (const b of [17, 19, 23, 27, 33]) {
    const correct = a + b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + 1,
      correct - 1,
      a - b,
      correct + 10,
    ]);
    add({
      id: `x2-add-${a}-${b}`,
      text: `Скільки буде ${a} + ${b}?`,
      options,
      correctIndex,
      category: 'math',
      timeLimit: 12,
      difficulty: 2,
    });
  }
}

for (let a = 12; a <= 40; a += 1) {
  for (let b = 8; b <= 25; b += 1) {
    for (const c of [3, 5, 7]) {
      if (created.length > 220) break;
      const correct = a + b + c;
      const { options, correctIndex } = uniqueOptions(correct, [
        a + b,
        correct + 1,
        correct - 2,
        a + c,
      ]);
      add({
        id: `x2-sum3-${a}-${b}-${c}`,
        text: `Скільки буде ${a} + ${b} + ${c}?`,
        options,
        correctIndex,
        category: 'math',
        timeLimit: 14,
        difficulty: 3,
      });
    }
  }
}

for (const pct of [12, 18, 35, 45, 55, 65]) {
  for (const base of [80, 120, 160, 200, 240, 320, 400, 500]) {
    const correct = (pct * base) / 100;
    if (!Number.isInteger(correct)) continue;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + 8,
      correct - 8,
      pct,
      base / 2,
    ]);
    add({
      id: `x2-pct-${pct}-${base}`,
      text: `${pct}% від ${base} = ?`,
      options,
      correctIndex,
      category: 'math',
      timeLimit: 14,
      difficulty: 3,
    });
  }
}

for (let start = 3; start <= 30; start += 1) {
  for (const step of [8, 9, 11, 12, 13]) {
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const correct = start + step * 4;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + step,
      correct - 1,
      correct + 1,
      start + step * 5,
    ]);
    add({
      id: `x2-seq-${start}-${step}`,
      text: `Яке число наступне: ${seq.join(', ')}, …?`,
      options,
      correctIndex,
      category: 'logic',
      timeLimit: 14,
      difficulty: 3,
    });
  }
}

for (let n = 2; n <= 20; n += 1) {
  const correct = n * (n + 1);
  const { options, correctIndex } = uniqueOptions(correct, [
    n * n,
    correct + n,
    correct - 1,
    (n + 1) * (n + 1),
  ]);
  add({
    id: `x2-nnp1-${n}`,
    text: `Скільки буде ${n} × (${n} + 1)?`,
    options,
    correctIndex,
    category: 'math',
    timeLimit: 13,
    difficulty: 2,
  });
}

const moreFacts = [
  ['Скільки сторін у шестикутника?', '6', ['5', '7', '8'], 1],
  ['Скільки сторін у пʼятикутника?', '5', ['4', '6', '8'], 1],
  ['Хімічний символ води?', 'H2O', ['CO2', 'O2', 'NaCl'], 2],
  ['Хімічний символ кисню?', 'O', ['H', 'C', 'N'], 2],
  ['Яка планета відома кільцями?', 'Сатурн', ['Марс', 'Венера', 'Меркурій'], 1],
  ['Скільки днів у невисокосному році?', '365', ['360', '366', '364'], 1],
  ['Скільки днів у високосному році?', '366', ['365', '364', '360'], 2],
  ['Столиця Болгарії?', 'Софія', ['Варна', 'Бургас', 'Пловдив'], 2],
  ['Столиця Хорватії?', 'Загреб', ['Спліт', 'Дубровник', 'Рієка'], 2],
  ['Столиця Сербії?', 'Белград', ['Новий Сад', 'Ніш', 'Крагуєваць'], 2],
  ['Столиця Словаччини?', 'Братислава', ['Кошице', 'Прага', 'Відень'], 2],
  ['Столиця Словенії?', 'Любляна', ['Марибор', 'Загреб', 'Трієст'], 2],
  ['Столиця Ірландії?', 'Дублін', ['Корк', 'Белфаст', 'Голуей'], 2],
  ['Столиця Данії?', 'Копенгаген', ['Орхус', 'Оденсе', 'Осло'], 2],
  ['Столиця Бельгії?', 'Брюссель', ['Антверпен', 'Гент', 'Брюгге'], 2],
  ['Столиця Нідерландів?', 'Амстердам', ['Роттердам', 'Гаага', 'Утрехт'], 2],
  ['Найдовша річка світу?', 'Ніл', ['Амазонка', 'Янцзи', 'Дніпро'], 3],
  ['Найвища гора світу?', 'Еверест', ['Кіліманджаро', 'Ельбрус', 'Говерла'], 1],
  ['Скільки хромосом у людини?', '46', ['44', '48', '23'], 3],
  ['Швидкість світла ≈ … км/с?', '300000', ['300', '3000', '30000'], 3],
  ['Автор теорії відносності?', 'Ейнштейн', ['Ньютон', 'Тесла', 'Галілей'], 2],
  [
    'Хто відкрив Америку 1492?',
    'Колумб',
    ['Магеллан', 'Кук', 'Васко да Гама'],
    2,
  ],
  ['Перша людина в космосі?', 'Гагарін', ['Армстронг', 'Титов', 'Леонов'], 2],
  ['Перша людина на Місяці?', 'Армстронг', ['Гагарін', 'Олдрін', 'Коллінз'], 2],
  [
    'Скільки гравців у баскетболі на майданчику від команди?',
    '5',
    ['6', '7', '4'],
    1,
  ],
  ['Скільки періодів у хокеї?', '3', ['2', '4', '5'], 2],
  [
    'Який газ у повітряних кульках часто робить їх «легшими»?',
    'Гелій',
    ['Кисень', 'Азот', 'CO2'],
    2,
  ],
  ['Основна валюта Японії?', 'Єна', ['Юань', 'Вон', 'Долар'], 1],
  ['Основна валюта Великої Британії?', 'Фунт', ['Євро', 'Долар', 'Франк'], 1],
  [
    'Який материк найменший?',
    'Австралія',
    ['Європа', 'Антарктида', 'Пд. Америка'],
    2,
  ],
  ['Де розташована Сахара?', 'Африка', ['Азія', 'Австралія', 'Європа'], 1],
  [
    'Яка мова офіційна в Бразилії?',
    'Португальська',
    ['Іспанська', 'Англійська', 'Французька'],
    2,
  ],
  ['Скільки хвилин у півтора годині?', '90', ['60', '80', '120'], 1],
  ['Скільки секунд у 2 хвилинах?', '120', ['60', '100', '90'], 1],
  ['2³ = ?', '8', ['6', '9', '4'], 2],
  ['3³ = ?', '27', ['9', '18', '24'], 2],
  ['4³ = ?', '64', ['16', '32', '48'], 2],
  ['5³ = ?', '125', ['25', '100', '150'], 2],
  ['Корінь з 81?', '9', ['8', '7', '11'], 2],
  ['Корінь з 144?', '12', ['11', '14', '10'], 2],
  ['Корінь з 169?', '13', ['12', '14', '15'], 3],
  ['Скільки байт у кілобайті (класично)?', '1024', ['1000', '512', '2048'], 3],
  ['HTML — це мова…', 'Розмітки', ['Програмування', 'Запитів', 'Стилів'], 2],
  ['CSS відповідає за…', 'Стилі', ['Бази даних', 'Сервери', 'Шифрування'], 2],
  ['Який орган фільтрує кров?', 'Нирки', ['Легені', 'Селезінка', 'Шлунок'], 2],
  ['Який вітамін дає сонце?', 'D', ['C', 'A', 'B12'], 2],
  ['Скільки камер у серці людини?', '4', ['2', '3', '5'], 2],
  [
    'Найтвердіший природний мінерал?',
    'Діамант',
    ['Кварц', 'Граніт', 'Золото'],
    2,
  ],
  [
    'Який метал найкраще проводить струм?',
    'Срібло',
    ['Мідь', 'Золото', 'Алюміній'],
    3,
  ],
  [
    'pH кислоти зазвичай…',
    'Менше 7',
    ['Більше 7', 'Дорівнює 7', 'Дорівнює 14'],
    3,
  ],
];

moreFacts.forEach(([text, correct, wrongs, difficulty], i) => {
  for (let v = 0; v < 2; v += 1) {
    const options = shuffle([correct, ...wrongs]);
    add({
      id: `x2-fact-${i}-${v}`,
      text,
      options,
      correctIndex: options.indexOf(correct),
      category: 'general',
      timeLimit: 10 + difficulty,
      difficulty,
    });
  }
});

const oddMore = [
  [['море', 'озеро', 'річка', 'гора'], 'гора'],
  [['скрипка', 'гітара', 'барабан', 'олівець'], 'олівець'],
  [['Київ', 'Львів', 'Одеса', 'Варшава'], 'Варшава'],
  [['метрів', 'кілометрів', 'сантиметрів', 'кілограмів'], 'кілограмів'],
  [['літо', 'осінь', 'зима', 'вечір'], 'вечір'],
  [['квадрат', 'круг', 'трикутник', 'книга'], 'книга'],
  [['хліб', 'молоко', 'сир', 'молоток'], 'молоток'],
  [['орел', 'сокіл', 'голуб', 'акула'], 'акула'],
];

oddMore.forEach((entry, gi) => {
  const [items, correct] = entry;
  for (let i = 0; i < 8; i += 1) {
    const options = shuffle(items);
    add({
      id: `x2-odd-${gi}-${i}`,
      text: `Що зайве: ${options.join(', ')}?`,
      options,
      correctIndex: options.indexOf(correct),
      category: 'logic',
      timeLimit: 12,
      difficulty: 2,
    });
  }
});

for (let n = 1000; n <= 1999; n += 1) {
  if (created.length >= 500) break;
  const digits = String(n).split('');
  const which = n % 4;
  const labels = ['перша', 'друга', 'третя', 'четверта'];
  const correct = digits[which];
  const wrongPool = shuffle(
    ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].filter(
      (d) => d !== correct,
    ),
  ).slice(0, 3);
  const options = shuffle([correct, ...wrongPool]);
  add({
    id: `x2-mem4-${n}`,
    text: `Число ${n}. Яка ${labels[which]} цифра?`,
    options,
    correctIndex: options.indexOf(correct),
    category: 'memory',
    timeLimit: 11,
    difficulty: 3,
  });
}

for (let a = 30; a <= 60; a += 1) {
  for (let b = 11; b <= 29; b += 1) {
    if (created.length >= 500) break;
    const correct = a - b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + 2,
      correct - 2,
      a + b,
      Math.abs(b - a) + 1,
    ]);
    add({
      id: `x2-react-sub-${a}-${b}`,
      text: `Швидко: ${a} − ${b}?`,
      options,
      correctIndex,
      category: 'reaction',
      timeLimit: 6,
      difficulty: 2,
    });
  }
}

for (let a = 7; a <= 19; a += 1) {
  for (let b = 7; b <= 15; b += 1) {
    if (created.length >= 500) break;
    const correct = a * b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + a,
      correct - b,
      a + b,
      correct + 5,
    ]);
    add({
      id: `x2-react-mul-${a}-${b}`,
      text: `Реакція: ${a} × ${b}?`,
      options,
      correctIndex,
      category: 'reaction',
      timeLimit: 7,
      difficulty: 3,
    });
  }
}

const batch = created.slice(0, 500);
if (batch.length < 500) {
  console.error(`Only generated ${batch.length}/500 unique questions`);
  process.exit(1);
}

const merged = [
  ...existing.map((q) => ({
    ...q,
    difficulty: q.difficulty ?? estimateDifficulty(q),
  })),
  ...batch,
];

const allErrors = [];
const idSet = new Set();
const textSet = new Set();
merged.forEach((q, index) => {
  allErrors.push(...validateQuestion(q, index));
  if (idSet.has(q.id)) allErrors.push(`duplicate id ${q.id}`);
  idSet.add(q.id);
  const textKey = `${q.category}|${q.text}`;
  if (textSet.has(textKey)) allErrors.push(`duplicate text ${q.id}`);
  textSet.add(textKey);
  const correct = q.options[q.correctIndex];
  if (correct === undefined || correct === '') {
    allErrors.push(`${q.id}: empty correct answer`);
  }
});

if (allErrors.length) {
  console.error('Validation failed:');
  console.error(allErrors.slice(0, 40).join('\n'));
  process.exit(1);
}

const file = `import type { Question } from '../../../types/game';

export const questionsBank: Question[] = ${JSON.stringify(merged, null, 2)};
`;

writeFileSync(dataPath, file, 'utf8');

const stats = merged.reduce((acc, q) => {
  acc[q.category] = (acc[q.category] || 0) + 1;
  return acc;
}, {});
const diffStats = merged.reduce((acc, q) => {
  acc[q.difficulty] = (acc[q.difficulty] || 0) + 1;
  return acc;
}, {});

console.log(`Total questions: ${merged.length} (+${batch.length})`);
console.log('By category:', stats);
console.log('By difficulty:', diffStats);
console.log('Validation: OK');
