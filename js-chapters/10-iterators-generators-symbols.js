// Symbols, Iterators & Generators

// custom iterable
const range = {
  start: 1,
  end: 5,
  [Symbol.iterator]() {
    let curr = this.start;
    const end = this.end;
    return {
      next() {
        return curr <= end ? { value: curr++, done: false } : { done: true };
      },
    };
  },
};
console.log([...range]);

// generator
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

// iterator helpers
const res = fibonacci()
  .filter((n) => n % 2 === 0)
  .map((n) => n * 10)
  .take(5)
  .toArray();
console.log(res);

// async generator
async function* stream() {
  for (const item of ['chunk1', 'chunk2']) {
    await new Promise((r) => setTimeout(r, 5));
    yield item;
  }
}

(async () => {
  const chunks = [];
  for await (const chunk of stream()) {
    chunks.push(chunk);
  }
  console.log(chunks);
})();

// practice below
