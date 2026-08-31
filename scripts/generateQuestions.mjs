import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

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
    opts.push(String(Number(correct) + opts.length + 7));
  }
  const shuffled = shuffle(opts);
  return {
    options: shuffled,
    correctIndex: shuffled.indexOf(String(correct)),
  };
}

const byCategory = {
  math: [],
  logic: [],
  general: [],
  memory: [],
  reaction: [],
};
const seen = new Set();

function add(q) {
  const key = `${q.category}|${q.text}`;
  if (seen.has(key)) return false;
  seen.add(key);
  byCategory[q.category].push(q);
  return true;
}

for (let a = 2; a <= 20; a += 1) {
  for (let b = 2; b <= 12; b += 1) {
    const correct = a * b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + a,
      correct - b,
      correct + 2,
      a + b,
    ]);
    add({
      id: `mul-${a}-${b}`,
      text: `Скільки буде ${a} × ${b}?`,
      options,
      correctIndex,
      category: 'math',
      timeLimit: 12,
    });
  }
}

for (let a = 10; a <= 90; a += 1) {
  for (let b = 5; b <= 25; b += 5) {
    const correct = a + b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + 1,
      correct - 1,
      a - b,
      correct + 10,
    ]);
    add({
      id: `add-${a}-${b}`,
      text: `Скільки буде ${a} + ${b}?`,
      options,
      correctIndex,
      category: 'math',
      timeLimit: 10,
    });
  }
}

for (let a = 20; a <= 100; a += 2) {
  for (const b of [3, 5, 7, 9, 11, 13]) {
    if (a <= b) continue;
    const correct = a - b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + 2,
      correct - 2,
      a + b,
      Math.abs(b - a),
    ]);
    add({
      id: `sub-${a}-${b}`,
      text: `Скільки буде ${a} − ${b}?`,
      options,
      correctIndex,
      category: 'math',
      timeLimit: 10,
    });
  }
}

for (let a = 2; a <= 15; a += 1) {
  for (let b = 2; b <= 10; b += 1) {
    const product = a * b;
    const { options, correctIndex } = uniqueOptions(a, [
      a + 1,
      a - 1,
      b,
      a + b,
    ]);
    add({
      id: `div-${product}-${b}`,
      text: `Скільки буде ${product} ÷ ${b}?`,
      options,
      correctIndex,
      category: 'math',
      timeLimit: 12,
    });
  }
}

for (let n = 2; n <= 25; n += 1) {
  const correct = n * n;
  const { options, correctIndex } = uniqueOptions(correct, [
    correct + n,
    correct - n,
    n * 2,
    correct + 1,
  ]);
  add({
    id: `sq-${n}`,
    text: `Скільки буде ${n}²?`,
    options,
    correctIndex,
    category: 'math',
    timeLimit: 10,
  });
}

for (const pct of [5, 10, 15, 20, 25, 50]) {
  for (const base of [40, 60, 80, 100, 120, 150, 200, 240, 300, 400]) {
    const correct = (pct * base) / 100;
    if (!Number.isInteger(correct)) continue;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + 5,
      correct - 5,
      pct,
      base / 2,
    ]);
    add({
      id: `pct-${pct}-${base}`,
      text: `${pct}% від ${base} = ?`,
      options,
      correctIndex,
      category: 'math',
      timeLimit: 12,
    });
  }
}

for (let start = 1; start <= 25; start += 1) {
  for (const step of [2, 3, 4, 5, 6, 7]) {
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const correct = start + step * 4;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + step,
      correct - 1,
      correct + 1,
      start + step * 5,
    ]);
    add({
      id: `seq-${start}-${step}`,
      text: `Яке число наступне: ${seq.join(', ')}, …?`,
      options,
      correctIndex,
      category: 'logic',
      timeLimit: 12,
    });
  }
}

for (let start = 2; start <= 12; start += 1) {
  const seq = [start, start * 2, start * 4, start * 8];
  const correct = start * 16;
  const { options, correctIndex } = uniqueOptions(correct, [
    correct + start,
    start * 10,
    correct - start,
    start * 12,
  ]);
  add({
    id: `pow2-${start}`,
    text: `Яке число наступне: ${seq.join(', ')}, …?`,
    options,
    correctIndex,
    category: 'logic',
    timeLimit: 12,
  });
}

const oddGroups = [
  [['яблуко', 'груша', 'банан', 'стілець'], 3],
  [['собака', 'кіт', 'вовк', 'машина'], 3],
  [['червоний', 'синій', 'зелений', 'швидкий'], 3],
  [['молоток', 'пила', 'цвях', 'хліб'], 3],
  [['футбол', 'баскетбол', 'теніс', 'книга'], 3],
  [['сонце', 'місяць', 'зірка', 'річка'], 3],
  [['квітка', 'дерево', 'трава', 'камінь'], 3],
  [['ручка', 'олівець', 'зошит', 'слон'], 3],
  [['зима', 'весна', 'літо', 'понеділок'], 3],
  [['авто', 'автобус', 'поїзд', 'яблуко'], 3],
];

oddGroups.forEach((entry, gi) => {
  const [items, oddIndex] = entry;
  for (let i = 0; i < 20; i += 1) {
    const shuffled = shuffle(items);
    const correct = items[oddIndex];
    add({
      id: `odd-${gi}-${i}`,
      text: `Що зайве: ${shuffled.join(', ')}?`,
      options: shuffled,
      correctIndex: shuffled.indexOf(correct),
      category: 'logic',
      timeLimit: 12,
    });
  }
});

const capitals = [
  ['Україна', 'Київ', ['Львів', 'Харків', 'Одеса']],
  ['Польща', 'Варшава', ['Краків', 'Гданськ', 'Вроцлав']],
  ['Франція', 'Париж', ['Ліон', 'Марсель', 'Ніцца']],
  ['Італія', 'Рим', ['Мілан', 'Неаполь', 'Венеція']],
  ['Німеччина', 'Берлін', ['Мюнхен', 'Гамбург', 'Кельн']],
  ['Іспанія', 'Мадрид', ['Барселона', 'Валенсія', 'Севілья']],
  ['Велика Британія', 'Лондон', ['Манчестер', 'Ліверпуль', 'Единбург']],
  ['США', 'Вашингтон', ['Нью-Йорк', 'Лос-Анджелес', 'Чикаго']],
  ['Канада', 'Оттава', ['Торонто', 'Ванкувер', 'Монреаль']],
  ['Японія', 'Токіо', ['Осака', 'Кіото', 'Нагоя']],
  ['Китай', 'Пекін', ['Шанхай', 'Гонконг', 'Шеньчжень']],
  ['Єгипет', 'Каїр', ['Александрія', 'Луксор', 'Гіза']],
  ['Туреччина', 'Анкара', ['Стамбул', 'Анталія', 'Ізмір']],
  ['Греція', 'Афіни', ['Салоніки', 'Крит', 'Родос']],
  ['Чехія', 'Прага', ['Брно', 'Острава', 'Пльзень']],
  ['Австрія', 'Відень', ['Зальцбург', 'Грац', 'Інсбрук']],
  ['Швеція', 'Стокгольм', ['Гетеборг', 'Мальме', 'Уппсала']],
  ['Норвегія', 'Осло', ['Берген', 'Тронгейм', 'Ставангер']],
  ['Фінляндія', 'Гельсінкі', ['Турку', 'Тампере', 'Оулу']],
  ['Португалія', 'Лісабон', ['Порту', 'Фару', 'Брага']],
  ['Бразилія', 'Бразиліа', ['Ріо-де-Жанейро', 'Сан-Паулу', 'Сальвадор']],
  ['Аргентина', 'Буенос-Айрес', ['Кордова', 'Мендоса', 'Росаріо']],
  ['Мексика', 'Мехіко', ['Гвадалахара', 'Канкун', 'Монтеррей']],
  ['Індія', 'Нью-Делі', ['Мумбаї', 'Бангалор', 'Калькутта']],
  ['Австралія', 'Канберра', ['Сідней', 'Мельбурн', 'Брисбен']],
  ['Литва', 'Вільнюс', ['Каунас', 'Клайпеда', 'Рига']],
  ['Латвія', 'Рига', ['Вільнюс', 'Таллінн', 'Даугавпілс']],
  ['Естонія', 'Таллінн', ['Рига', 'Вільнюс', 'Тарту']],
  ['Румунія', 'Бухарест', ['Клуж', 'Тімішоара', 'Ясси']],
  ['Угорщина', 'Будапешт', ['Дебрецен', 'Сегед', 'Печ']],
];

capitals.forEach(([country, capital, wrongs], i) => {
  for (let v = 0; v < 3; v += 1) {
    const options = shuffle([capital, ...wrongs]);
    add({
      id: `cap-${i}-${v}`,
      text: `Столиця країни ${country}?`,
      options,
      correctIndex: options.indexOf(capital),
      category: 'general',
      timeLimit: 10,
    });
  }
});

const generalFacts = [
  ['Скільки днів у тижні?', '7', ['5', '6', '8']],
  ['Скільки місяців у році?', '12', ['10', '11', '13']],
  ['Скільки годин у добі?', '24', ['12', '20', '48']],
  ['Скільки хвилин у годині?', '60', ['30', '100', '90']],
  ['Скільки секунд у хвилині?', '60', ['30', '100', '90']],
  ['Який газ потрібен для дихання?', 'Кисень', ['Азот', 'Гелій', 'Водень']],
  [
    'Яка найбільша планета Сонячної системи?',
    'Юпітер',
    ['Земля', 'Сатурн', 'Марс'],
  ],
  ['Яка планета найближча до Сонця?', 'Меркурій', ['Венера', 'Земля', 'Марс']],
  ['Скільки планет у Сонячній системі?', '8', ['7', '9', '10']],
  [
    'Який колір зі змішування синього і жовтого?',
    'Зелений',
    ['Червоний', 'Фіолетовий', 'Помаранчевий'],
  ],
  ['Скільки кольорів у веселці?', '7', ['5', '6', '8']],
  [
    'Хто написав «Кобзар»?',
    'Тарас Шевченко',
    ['Іван Франко', 'Леся Українка', 'Сковорода'],
  ],
  ['Столиця України?', 'Київ', ['Львів', 'Харків', 'Одеса']],
  ['Яка найбільша тварина на Землі?', 'Синій кит', ['Слон', 'Жирафа', 'Акула']],
  ['Скільки ніг у павука?', '8', ['6', '10', '4']],
  ['Скільки ніг у комахи зазвичай?', '6', ['4', '8', '10']],
  [
    'Який метал рідкий при кімнатній температурі?',
    'Ртуть',
    ['Золото', 'Залізо', 'Мідь'],
  ],
  [
    'Що важче: 1 кг вати чи 1 кг заліза?',
    'Однаково',
    ['Вата', 'Залізо', 'Залежить'],
  ],
  ['Скільки континентів на Землі?', '7', ['5', '6', '8']],
  [
    'Який океан найбільший?',
    'Тихий',
    ['Атлантичний', 'Індійський', 'Північний'],
  ],
  [
    'Де живуть пінгвіни у природі?',
    'Антарктида',
    ['Африка', 'Амазонка', 'Сахара'],
  ],
  ['Яка зірка найближча до Землі?', 'Сонце', ['Полярна', 'Сіріус', 'Місяць']],
  ['Місяць — це…', 'Супутник Землі', ['Планета', 'Зірка', 'Комета']],
  ['Вода кипить при…', '100°C', ['0°C', '50°C', '200°C']],
  ['Вода замерзає при…', '0°C', ['10°C', '100°C', '-50°C']],
  ['Скільки зубів у дорослої людини зазвичай?', '32', ['28', '30', '36']],
  ['Який орган качає кров?', 'Серце', ['Легені', 'Печінка', 'Мозок']],
  ['Який орган відповідає за мислення?', 'Мозок', ['Серце', 'Шлунок', 'Нирки']],
  ['Скільки пальців на одній руці?', '5', ['4', '6', '10']],
  ['Скільки пальців на двох руках?', '10', ['8', '12', '5']],
  [
    'Яка фігура має 3 сторони?',
    'Трикутник',
    ['Квадрат', 'Круг', 'Прямокутник'],
  ],
  ['Яка фігура має 4 рівні сторони?', 'Квадрат', ['Трикутник', 'Круг', 'Овал']],
  ['Скільки градусів у прямому куті?', '90', ['45', '180', '360']],
  ['Скільки градусів у повному колі?', '360', ['180', '90', '100']],
  [
    'Який спорт грають мʼячем і воротами?',
    'Футбол',
    ['Теніс', 'Гольф', 'Бокс'],
  ],
  ['Скільки гравців футбольної команди на полі?', '11', ['10', '12', '9']],
  [
    'Олімпійські ігри проводять кожні…',
    '4 роки',
    ['2 роки', '5 років', '10 років'],
  ],
  ['Який інструмент має клавіші?', 'Піаніно', ['Скрипка', 'Барабан', 'Флейта']],
  ['Скільки струн зазвичай у гітари?', '6', ['4', '5', '8']],
  [
    'Який колір українського прапора зверху?',
    'Блакитний',
    ['Жовтий', 'Червоний', 'Зелений'],
  ],
  [
    'Яке місто називають «Левом» України?',
    'Львів',
    ['Київ', 'Одеса', 'Харків'],
  ],
  ['Річка Дніпро тече через…', 'Україну', ['Францію', 'Японію', 'Бразилію']],
  ['Карпати — це…', 'Гори', ['Річка', 'Море', 'Пустеля']],
  ['Чорне море омиває…', 'Україну', ['Канаду', 'Японію', 'Бразилію']],
  [
    'Хто намалював «Мона Лізу»?',
    'Леонардо да Вінчі',
    ['Пікассо', 'Ван Гог', 'Мікеланджело'],
  ],
  ['Інтернет — це мережа…', 'Компʼютерів', ['Річок', 'Дорог', 'Літаків']],
  ['CPU у компʼютері — це…', 'Процесор', ['Монітор', 'Клавіатура', 'Миша']],
  ['HTML використовують для…', 'Сайтів', ['Малювання', 'Спорту', 'Кулінарії']],
  [
    'Смартфон — це…',
    'Телефон-компʼютер',
    ['Телевізор', 'Холодильник', 'Автомобіль'],
  ],
  [
    'Wi‑Fi потрібен для…',
    'Інтернету без кабелю',
    ['Варіння їжі', 'Польоту', 'Малювання'],
  ],
  ['Гривня — це…', 'Валюта України', ['Річка', 'Місто', 'Гора']],
  ['Тризуб — це…', 'Герб України', ['Прапор', 'Гімн', 'Мова']],
  ['Найвища гора України?', 'Говерла', ['Памір', 'Ельбрус', 'Еверест']],
  [
    'Хто написав «Лісову пісню»?',
    'Леся Українка',
    ['Шевченко', 'Франко', 'Коцюбинський'],
  ],
  [
    'Хто написав «Захар Беркут»?',
    'Іван Франко',
    ['Шевченко', 'Леся Українка', 'Коцюбинський'],
  ],
  ['Український борщ — це…', 'Страва', ['Танець', 'Інструмент', 'Місто']],
  ['Скільки букв в українській абетці?', '33', ['31', '32', '35']],
  [
    'Який пристрій показує час?',
    'Годинник',
    ['Лінійка', 'Термометр', 'Компас'],
  ],
  ['Компас показує…', 'Північ', ['Температуру', 'Вагу', 'Швидкість']],
  ['Термометр вимірює…', 'Температуру', ['Час', 'Відстань', 'Вагу']],
  ['Лінійка вимірює…', 'Довжину', ['Вагу', 'Час', 'Температуру']],
  ['Ваги вимірюють…', 'Масу', ['Час', 'Колір', 'Звук']],
];

generalFacts.forEach(([text, correct, wrongs], i) => {
  for (let v = 0; v < 3; v += 1) {
    const options = shuffle([correct, ...wrongs]);
    add({
      id: `gen-${i}-${v}`,
      text,
      options,
      correctIndex: options.indexOf(correct),
      category: 'general',
      timeLimit: 10,
    });
  }
});

const animals = [
  ['собака', 'гавкає', ['мукає', 'мявкає', 'кудкудакає']],
  ['кіт', 'мявкає', ['гавкає', 'мукає', 'ірже']],
  ['корова', 'мукає', ['гавкає', 'мявкає', 'кудкудакає']],
  ['кінь', 'ірже', ['гавкає', 'мукає', 'крякає']],
  ['качка', 'крякає', ['гавкає', 'ірже', 'мукає']],
  ['півень', 'кукарікає', ['гавкає', 'мукає', 'ірже']],
  ['вовк', 'виє', ['мявкає', 'кудкудакає', 'крякає']],
  ['лев', 'ричить', ['гавкає', 'мявкає', 'крякає']],
];

animals.forEach(([animal, sound, wrongs], i) => {
  for (let v = 0; v < 10; v += 1) {
    const options = shuffle([sound, ...wrongs]);
    add({
      id: `ani-${i}-${v}`,
      text: `Який звук видає ${animal}?`,
      options,
      correctIndex: options.indexOf(sound),
      category: 'general',
      timeLimit: 8,
    });
  }
});

for (let n = 100; n <= 999; n += 1) {
  const digits = String(n).split('');
  const which = n % 3;
  const labels = ['перша', 'друга', 'третя'];
  const correct = digits[which];
  const wrongPool = shuffle(
    ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].filter(
      (d) => d !== correct,
    ),
  ).slice(0, 3);
  const options = shuffle([correct, ...wrongPool]);
  add({
    id: `mem-digit-${n}`,
    text: `Число ${n}. Яка ${labels[which]} цифра?`,
    options,
    correctIndex: options.indexOf(correct),
    category: 'memory',
    timeLimit: 10,
  });
}

const colors = [
  'червоний',
  'синій',
  'зелений',
  'жовтий',
  'чорний',
  'білий',
  'помаранчевий',
  'фіолетовий',
];
for (let i = 0; i < 200; i += 1) {
  const trio = shuffle(colors).slice(0, 3);
  const ask = i % 3;
  const correct = trio[ask];
  const pos = ['перший', 'другий', 'третій'][ask];
  const options = shuffle([
    correct,
    ...shuffle(colors.filter((c) => c !== correct)).slice(0, 3),
  ]);
  add({
    id: `mem-col-${i}`,
    text: `Запамʼятай: ${trio.join(', ')}. Який був ${pos}?`,
    options,
    correctIndex: options.indexOf(correct),
    category: 'memory',
    timeLimit: 10,
  });
}

const words = [
  'МОЗОК',
  'БИТВА',
  'ГРА',
  'ПЕРЕМОГА',
  'ДУЕЛЬ',
  'ЛОГІКА',
  'ПАМʼЯТЬ',
  'РЕАКЦІЯ',
];
words.forEach((word, wi) => {
  for (let i = 0; i < word.length; i += 1) {
    const correct = word[i];
    const alphabet = 'АБВГДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ';
    const wrongs = shuffle(alphabet.replace(correct, '').split('')).slice(0, 3);
    const options = shuffle([correct, ...wrongs]);
    add({
      id: `mem-word-${wi}-${i}`,
      text: `Слово ${word}. Яка літера №${i + 1}?`,
      options,
      correctIndex: options.indexOf(correct),
      category: 'memory',
      timeLimit: 8,
    });
  }
});

const letters = 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЮЯ';
for (let i = 0; i < letters.length - 1; i += 1) {
  for (let v = 0; v < 4; v += 1) {
    const correct = letters[i + 1];
    const wrongs = [
      letters[(i + 2) % letters.length],
      letters[(i + 3) % letters.length],
      letters[i === 0 ? letters.length - 1 : i - 1],
    ];
    const options = shuffle([correct, ...wrongs]);
    add({
      id: `react-let-${i}-${v}`,
      text: `Швидко! Яка літера наступна після «${letters[i]}»?`,
      options,
      correctIndex: options.indexOf(correct),
      category: 'reaction',
      timeLimit: 5,
    });
  }
}

for (let a = 1; a <= 25; a += 1) {
  for (let b = 1; b <= 20; b += 1) {
    const correct = a + b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + 1,
      correct - 1,
      a * b > 0 ? a * b : correct + 3,
      Math.abs(a - b),
    ]);
    add({
      id: `react-sum-${a}-${b}`,
      text: `Реакція: ${a} + ${b} = ?`,
      options,
      correctIndex,
      category: 'reaction',
      timeLimit: 5,
    });
  }
}

for (let a = 2; a <= 15; a += 1) {
  for (let b = 2; b <= 12; b += 1) {
    const correct = a * b;
    const { options, correctIndex } = uniqueOptions(correct, [
      correct + a,
      correct - b,
      a + b,
      correct + 1,
    ]);
    add({
      id: `react-mul-${a}-${b}`,
      text: `Швидко: ${a} × ${b}?`,
      options,
      correctIndex,
      category: 'reaction',
      timeLimit: 6,
    });
  }
}

for (let h = 1; h <= 12; h += 1) {
  for (const m of [0, 15, 30, 45]) {
    const totalMin = h * 60 + m;
    const correct = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const wrongs = [
      `${String(h).padStart(2, '0')}:${String((m + 15) % 60).padStart(2, '0')}`,
      `${String((h % 12) + 1).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
      `${String(h).padStart(2, '0')}:${String((m + 30) % 60).padStart(2, '0')}`,
    ];
    const options = shuffle([correct, ...wrongs]);
    add({
      id: `time-${h}-${m}`,
      text: `Від початку доби минуло ${totalMin} хв. Котра година?`,
      options,
      correctIndex: options.indexOf(correct),
      category: 'logic',
      timeLimit: 14,
    });
  }
}

const targets = {
  math: 280,
  logic: 180,
  general: 220,
  memory: 160,
  reaction: 160,
};

const finalBank = [];
for (const [cat, count] of Object.entries(targets)) {
  finalBank.push(...shuffle(byCategory[cat]).slice(0, count));
}

while (finalBank.length < 1000) {
  const pool = shuffle([
    ...byCategory.math,
    ...byCategory.logic,
    ...byCategory.general,
    ...byCategory.memory,
    ...byCategory.reaction,
  ]);
  for (const q of pool) {
    if (finalBank.length >= 1000) break;
    if (!finalBank.find((x) => x.id === q.id)) finalBank.push(q);
  }
  break;
}

const ordered = shuffle(finalBank).slice(0, 1000);

const outPath = join(
  __dirname,
  '..',
  'src',
  'features',
  'battle',
  'utils',
  'questionsData.ts',
);

const file = `import type { Question } from '../../../types/game';

export const questionsBank: Question[] = ${JSON.stringify(ordered, null, 2)};
`;

writeFileSync(outPath, file, 'utf8');

const stats = ordered.reduce((acc, q) => {
  acc[q.category] = (acc[q.category] || 0) + 1;
  return acc;
}, {});

console.log(`Generated ${ordered.length} questions`);
console.log(stats);
console.log(
  'Available raw:',
  Object.fromEntries(Object.entries(byCategory).map(([k, v]) => [k, v.length])),
);
