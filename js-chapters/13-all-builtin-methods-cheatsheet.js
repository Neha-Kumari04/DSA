// Built-in Methods Cheat Sheet

// Math
console.log(Math.round(10.5));
console.log(Math.ceil(10.1));
console.log(Math.floor(10.8));
console.log(Math.trunc(18.98));
console.log(Math.pow(2, 5));
console.log(Math.sqrt(25));
console.log(Math.cbrt(27));
console.log(Math.abs(-15));
console.log(Math.sign(-42));
console.log(Math.max(78, 65, 12));
console.log(Math.min(78, 65, 12));
console.log(Math.random());
console.log(Math.floor(Math.random() * 10) + 1);
console.log(Math.log2(8));
console.log(Math.log10(1000));
console.log(Math.hypot(3, 4));
console.log(Math.clz32(1));

// Number
console.log(Number('42'));
console.log(Number.parseInt('42px'));
console.log(Number.parseFloat('3.14m'));
console.log(Number.isInteger(10));
console.log(Number.isNaN(NaN));
console.log(Number.isFinite(100));
console.log((3.14159).toFixed(2));
console.log((1234.5).toPrecision(3));
console.log((255).toString(16));
console.log((5).toString(2));

// String
const s = '  Hello JavaScript 2026  ';
console.log(s.length);
console.log(s.trim());
console.log(s.trimStart());
console.log(s.trimEnd());
console.log('abc'.toUpperCase());
console.log('ABC'.toLowerCase());
console.log('hello'.charAt(1));
console.log('hello'.at(-1));
console.log('ABC'.charCodeAt(0));
console.log(String.fromCharCode(65));
console.log('hello'.indexOf('l'));
console.log('hello'.lastIndexOf('l'));
console.log('hello'.includes('ell'));
console.log('hello'.startsWith('he'));
console.log('hello'.endsWith('lo'));
console.log('JavaScript'.slice(0, 4));
console.log('JavaScript'.slice(-6));
console.log('JavaScript'.substring(4, 10));
console.log('ha'.repeat(3));
console.log('a-b-c'.replace('-', '_'));
console.log('a-b-c'.replaceAll('-', '_'));
console.log('7'.padStart(3, '0'));
console.log('7'.padEnd(3, '0'));
console.log('a,b,c'.split(','));
console.log('hi'.concat(' ', 'there'));
console.log('a1b2'.match(/\d/g));
console.log('a1b2'.search(/\d/));
console.log('a'.localeCompare('b'));

// Array
const a = [1, 2, 3];
a.push(4);
a.pop();
a.unshift(0);
a.shift();
console.log([1, 2, 3].at(-1));
console.log([1, 2].concat([3, 4]));
console.log([1, 2, 3].join('-'));
console.log([1, 2, 3, 4].slice(1, 3));
const sp = [1, 2, 3, 4];
sp.splice(1, 2, 99);
console.log(sp);
console.log([1, 2, 3].includes(2));
console.log([1, 2, 3, 2].indexOf(2));
console.log([1, 2, 3, 2].lastIndexOf(2));
console.log([1, 2, 3].map((x) => x * 2));
console.log([1, 2, 3, 4].filter((x) => x % 2 === 0));
console.log([1, 2, 3, 4].reduce((acc, x) => acc + x, 0));
console.log([1, 2, 3, 4].find((x) => x > 2));
console.log([1, 2, 3, 4].findIndex((x) => x > 2));
console.log([1, 2, 3, 4].findLast((x) => x > 2));
console.log([1, 2, 3, 4].some((x) => x > 3));
console.log([1, 2, 3, 4].every((x) => x > 0));
console.log([1, [2, [3]]].flat(Infinity));
console.log(['a b', 'c'].flatMap((x) => x.split(' ')));
console.log([3, 1, 2].toSorted((x, y) => x - y));
console.log([1, 2, 3].toReversed());
console.log([1, 2, 3].with(1, 99));
console.log(Array.isArray([1, 2]));
console.log(Array.from('abc'));
console.log(Array(3).fill(0));

// Object
const obj = { x: 1, y: 2 };
console.log(Object.keys(obj));
console.log(Object.values(obj));
console.log(Object.entries(obj));
console.log(Object.fromEntries([['a', 1]]));
console.log(Object.assign({}, obj, { z: 3 }));
console.log(Object.hasOwn(obj, 'x'));
console.log(Object.is(NaN, NaN));
console.log(Object.freeze({ a: 1 }));
console.log(Object.groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'odd' : 'even')));

// Map & Set
const m = new Map([['a', 1]]);
m.set('b', 2);
console.log(m.get('a'), m.has('b'), m.size);
m.delete('a');
console.log([...m.keys()], [...m.values()], [...m.entries()]);

const set = new Set([1, 2, 3]);
set.add(4);
console.log(set.has(2), set.size);
set.delete(1);
console.log([...set.union(new Set([5]))]);
console.log([...set.intersection(new Set([2, 9]))]);

// Date & JSON
const now = new Date();
console.log(Date.now());
console.log(now.getFullYear(), now.getMonth(), now.getDate());
console.log(now.toISOString());
console.log(JSON.stringify({ a: 1, b: 2 }));
console.log(JSON.parse('{"a":1,"b":2}'));

// practice below
