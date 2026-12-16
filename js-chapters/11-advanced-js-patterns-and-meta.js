// Advanced Patterns: Proxy, Debounce, Throttle, Pipe & EventEmitter

// Proxy & Reflect
const user = new Proxy(
  { name: 'Neha', age: 25 },
  {
    set(target, prop, value, receiver) {
      if (prop === 'age' && (typeof value !== 'number' || value < 0)) {
        throw new TypeError('Age must be >= 0');
      }
      return Reflect.set(target, prop, value, receiver);
    },
  }
);
user.age = 26;
console.log(user);

// debounce
function debounce(fn, wait) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(this, args), wait);
  };
}

// throttle
function throttle(fn, limit) {
  let waiting = false;
  return function (...args) {
    if (!waiting) {
      fn.apply(this, args);
      waiting = true;
      setTimeout(() => (waiting = false), limit);
    }
  };
}

// pipe
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const calc = pipe(
  (x) => x + 1,
  (x) => x * 2
);
console.log(calc(5));

// EventEmitter
class EventEmitter {
  #events = new Map();

  on(event, fn) {
    if (!this.#events.has(event)) this.#events.set(event, new Set());
    this.#events.get(event).add(fn);
    return () => this.#events.get(event)?.delete(fn);
  }

  emit(event, ...args) {
    this.#events.get(event)?.forEach((fn) => fn(...args));
  }
}

const bus = new EventEmitter();
const off = bus.on('solved', (id) => console.log('solved:', id));
bus.emit('solved', 1);
off();

// practice below
