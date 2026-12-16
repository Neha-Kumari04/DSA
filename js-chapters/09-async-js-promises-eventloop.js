// Async JS, Promises & Event Loop

// event loop order: sync -> microtask -> macrotask
console.log('1. sync');
setTimeout(() => console.log('4. setTimeout'), 0);
Promise.resolve().then(() => console.log('3. promise'));
console.log('2. sync');

const delay = (ms, val) => new Promise((resolve) => setTimeout(() => resolve(val), ms));

async function main() {
  console.log(await Promise.all([delay(10, 'A'), delay(20, 'B')]));

  const settled = await Promise.allSettled([Promise.resolve(1), Promise.reject(new Error('fail'))]);
  console.log(settled.map((s) => s.status));

  // Promise.withResolvers
  const { promise, resolve } = Promise.withResolvers();
  setTimeout(() => resolve('done'), 15);
  console.log(await promise);

  // Promise.try
  const parsed = await Promise.try(() => JSON.parse('{"ok":true}'));
  console.log(parsed);

  // AbortController
  const controller = new AbortController();
  controller.abort('cancelled');
  console.log(controller.signal.aborted, controller.signal.reason);
}

main();

// practice below
