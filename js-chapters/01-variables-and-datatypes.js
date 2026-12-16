// Variables, Scope & Data Types

// var vs let vs const
var a = 'old';
let count = 10;
count = 20;

const user = { name: 'Neha', score: 1 };
user.score = 2;

// block scope
{
  let inside = 'only visible here';
  console.log(inside);
}

// data types
const str = 'Hello';
const num = 42.5;
const big = 900719925474099199n;
const isReady = true;
let notAssigned;
const empty = null;
const id = Symbol('id');
const obj = { key: 'value' };

console.log(typeof str, typeof num, typeof big, typeof isReady, typeof notAssigned, typeof empty, typeof id, typeof obj);

// number quirks
console.log(0.1 + 0.2 === 0.3);
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.isNaN(NaN));

// type conversion vs coercion
console.log(Number('123'), String(123), Boolean(0));
console.log('5' + 2, '5' - 2);

// deep copy with structuredClone
const original = { name: 'Neha', scores: [10, 20] };
const copy = structuredClone(original);
copy.scores.push(30);
console.log(original.scores, copy.scores);

// using (auto cleanup)
function openFile(name) {
  console.log('open:', name);
  return {
    name,
    [Symbol.dispose]() {
      console.log('close:', name);
    },
  };
}

{
  using file = openFile('notes.txt');
  console.log('reading:', file.name);
}

// practice below
