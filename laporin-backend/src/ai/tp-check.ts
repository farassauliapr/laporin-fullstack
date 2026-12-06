import { normalizePriority, parseAiPriority } from './ai.utils';

// Pengujian Soal 3
console.log(normalizePriority('high')); // high
console.log(normalizePriority(' High ')); // high
console.log(normalizePriority('URGENT!!!')); // medium
console.log(normalizePriority(null)); // medium
console.log(normalizePriority(5)); // medium

// Pengujian Soal 5
const wrap = (content: string) => ({ choices: [{ message: { content } }] });
console.log(
  parseAiPriority(wrap('{"priority":"high","reason":"Deadline besok."}')),
);
console.log(
  parseAiPriority(wrap('{"priority":"URGENT","reason":"   Penting   "}')),
);
console.log(parseAiPriority(wrap('{"priority":"low"}')));

for (const bad of [wrap('Ini bukan JSON'), {}]) {
  try {
    parseAiPriority(bad);
  } catch (e) {
    console.log('ERROR:', (e as Error).message);
  }
}