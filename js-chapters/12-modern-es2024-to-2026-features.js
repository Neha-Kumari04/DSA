// Modern JS Features (ES2023 - ES2026)

// immutable array methods
const arr = [3, 1, 2];
console.log(arr.toSorted((a, b) => a - b), arr);

// Object.groupBy
const items = [
  { type: 'fruit', name: 'apple' },
  { type: 'veg', name: 'carrot' },
  { type: 'fruit', name: 'mango' },
];
console.log(Object.groupBy(items, (i) => i.type));

// Promise.withResolvers
const { promise, resolve } = Promise.withResolvers();
resolve('ok');
promise.then(console.log);

// Set intersection
const a = new Set([1, 2, 3]);
const b = new Set([2, 3, 4]);
console.log([...a.intersection(b)]);

// Iterator.from
console.log(Iterator.from([1, 2, 3, 4, 5]).map((x) => x * x).take(3).toArray());

// RegExp.escape
console.log(RegExp.escape('a+b*c?'));

// Error.isError
console.log(Error.isError(new Error('test')), Error.isError({ message: 'fake' }));

// Float16Array
console.log(new Float16Array([1.5, 2.25]));

// practice below
