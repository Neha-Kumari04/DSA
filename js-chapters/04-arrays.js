// Arrays

const nums = [10, 20, 30, 40, 50];
const zeros = Array(5).fill(0);
const matrix = Array.from({ length: 3 }, () => Array(3).fill(0));
const range = Array.from({ length: 5 }, (_, i) => i + 1);
console.log(range, matrix[0]);

// non-mutating methods
const raw = [3, 1, 4, 2];
console.log(raw.toSorted((a, b) => a - b));
console.log(raw.toReversed());
console.log(raw.with(1, 99));
console.log(raw.toSpliced(1, 2, 100));
console.log(raw);

// map, filter, reduce, find
console.log(range.map((n) => n * 2));
console.log(range.filter((n) => n % 2 === 0));
console.log(range.reduce((acc, n) => acc + n, 0));
console.log(range.findLast((n) => n % 2 === 0));

// flat & flatMap
console.log([1, [2, [3, 4]]].flat(Infinity));
console.log(['hello world', 'js dsa'].flatMap((s) => s.split(' ')));

// destructuring & spread
const [first, second, ...rest] = nums;
const merged = [...nums, 60, 70];
console.log(first, second, rest, merged.length);

// groupBy
const people = [
  { name: 'Asha', role: 'dev' },
  { name: 'Raj', role: 'qa' },
  { name: 'Neha', role: 'dev' },
];
console.log(Object.groupBy(people, (p) => p.role));

// TypedArray
const int32 = new Int32Array([10, 20, 30]);
console.log(int32, int32.byteLength);

// practice below
