// Operators, Loops & Error Handling

// arithmetic
console.log(10 + 3, 10 - 3, 10 * 3, 10 / 3, 10 % 3, 2 ** 4);

// equality
console.log(5 == '5');
console.log(5 === '5');
console.log(Object.is(NaN, NaN));

// || vs ?? and optional chaining ?.
const count = 0;
console.log(count || 10);
console.log(count ?? 10);

const user = { profile: { name: 'Neha' } };
console.log(user?.profile?.name);
console.log(user?.address?.city ?? 'Unknown');

// logical assignment
let config = { retries: 0 };
config.retries ??= 3;
config.timeout ||= 5000;
console.log(config);

// bitwise
console.log(5 & 3, 5 | 3, 5 ^ 3);
console.log((3 + 8) >> 1);
console.log((7 & 1) === 1);

// loops
const arr = ['a', 'b', 'c'];
for (const [i, val] of arr.entries()) {
  if (i === 1) continue;
  console.log(i, val);
}

// error handling
try {
  throw new TypeError('Invalid input');
} catch (err) {
  console.log(Error.isError(err), err.message);
} finally {
  console.log('done');
}

// practice below
