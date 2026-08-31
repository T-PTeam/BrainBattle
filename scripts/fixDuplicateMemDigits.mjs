import { readFileSync, writeFileSync } from 'node:fs';

const path = new URL(
  '../src/features/battle/utils/questionsData.ts',
  import.meta.url,
);
const raw = readFileSync(path, 'utf8');
const marker = 'export const questionsBank: Question[] = ';
const start = raw.indexOf(marker);
if (start < 0) throw new Error('questionsBank not found');
const code = raw.slice(start + marker.length).replace(/;?\s*$/, '');
const data = Function(`return (${code})`)();

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let fixed = 0;

const next = data.map((q) => {
  if (!q.id.startsWith('mem-digit-')) return q;
  if (new Set(q.options.map(String)).size === 4) return q;

  const match = q.text.match(
    /^Число (\d{3})\. Яка (перша|друга|третя) цифра\?$/,
  );
  if (!match) return q;

  const num = match[1];
  const which = { перша: 0, друга: 1, третя: 2 }[match[2]];
  const correct = num[which];
  const wrongs = shuffle(
    ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].filter(
      (d) => d !== correct,
    ),
  ).slice(0, 3);
  const options = shuffle([correct, ...wrongs]);
  fixed += 1;
  return {
    ...q,
    options,
    correctIndex: options.indexOf(correct),
  };
});

const file = `import type { Question } from '../../../types/game';

export const questionsBank: Question[] = ${JSON.stringify(next, null, 2)};
`;

writeFileSync(path, file);
console.log(`Fixed mem-digit questions with duplicate options: ${fixed}`);
const stillBad = next.filter((q) => new Set(q.options.map(String)).size < 4);
console.log(`Remaining duplicates: ${stillBad.length}`);
console.log(
  'mem-digit-266:',
  JSON.stringify(next.find((q) => q.id === 'mem-digit-266')),
);
