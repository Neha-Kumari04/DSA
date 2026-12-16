// Functions, Closures & this

function add(a, b) {
  return a + b;
}
const multiply = (a, b) => a * b;

// default & rest params
function greet(name = 'Guest', ...tags) {
  return `Hi ${name}, [${tags.join(', ')}]`;
}
console.log(greet('Neha', 'JS', 'DSA'));

// closure
function createCounter(start = 0) {
  let count = start;
  return {
    inc: () => ++count,
    dec: () => --count,
    value: () => count,
  };
}
const counter = createCounter(10);
counter.inc();
counter.inc();
console.log(counter.value());

// memoization
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const fib = memoize((n) => (n <= 1 ? n : fib(n - 1) + fib(n - 2)));
console.log(fib(40));

// currying
const curriedSum = (a) => (b) => (c) => a + b + c;
console.log(curriedSum(1)(2)(3));

// call, apply, bind
function introduce(city, role) {
  return `${this.name} from ${city} (${role})`;
}
const person = { name: 'Neha' };
console.log(introduce.call(person, 'Delhi', 'SWE'));
console.log(introduce.apply(person, ['Mumbai', 'SWE']));
const boundIntro = introduce.bind(person, 'Bangalore');
console.log(boundIntro('Staff SWE'));

// IIFE
const moduleId = (() => `MOD-${Math.floor(Math.random() * 1000)}`)();
console.log(moduleId);

// practice below
