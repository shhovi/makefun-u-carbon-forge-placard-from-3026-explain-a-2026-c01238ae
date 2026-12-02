import { mkdirSync, writeFileSync } from 'node:fs';

const text: string =
  'Alarm clock with snooze function, 2026: a bedside device set each evening to end sleep at a chosen hour, then repeatedly postponed in nine-minute increments by the person who had chosen it.';

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const characterCount: number = [...text].length;

if (characterCount < 1 || characterCount + 1 > 280) {
  fail('Entry text must be 1-280 characters including the trailing newline.');
}

if (text.trim().length === 0) {
  fail('Entry text must not be only whitespace.');
}

if (text.includes('\n') || text.includes('\r')) {
  fail('Entry text must be a single line.');
}

if (text !== text.trim()) {
  fail('Entry text must not have leading or trailing spaces.');
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/entry.txt', text + '\n', 'utf8');

console.log(text);
process.exit(0);
