// Strings & Regex

const lang = 'JavaScript';
console.log(`Hello, ${lang}! ${2 + 2}`);
console.log(lang.at(0), lang.at(-1));

// search & slice
const text = 'DSA in JavaScript 2026';
console.log(text.includes('JavaScript'));
console.log(text.startsWith('DSA'), text.endsWith('2026'));
console.log(text.slice(7, 17));

// format
console.log('   hello world   '.trim());
console.log('a-b-c'.replaceAll('-', '_'));
console.log('42'.padStart(5, '0'));
console.log('1,2,3'.split(',').join(' | '));

// unicode
const emoji = '🚀';
console.log(emoji.length);
console.log(Array.from(emoji).length);
console.log('hello'.isWellFormed());

// tagged template
function highlight(strings, ...values) {
  return strings.reduce((acc, str, i) => `${acc}${str}[${values[i] ?? ''}]`, '');
}
console.log(highlight`User ${'Neha'} solved ${5} problems`);

// regex & RegExp.escape
const raw = 'price is $10.00 (USD)';
const regex = new RegExp(RegExp.escape('$10.00'), 'g');
console.log(raw.match(regex));

const log = 'id=101, id=202';
console.log([...log.matchAll(/id=(?<num>\d+)/g)].map((m) => m.groups.num));

// practice below
