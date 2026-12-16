// Map, Set, WeakMap & Set Methods

const map = new Map();
map.set('name', 'Neha');
map.set(42, 'answer');
const objKey = { id: 1 };
map.set(objKey, 'object-keyed');
console.log(map.size, map.get(42));

// Map.groupBy
const nums = [1, 2, 3, 4, 5, 6];
console.log(Map.groupBy(nums, (n) => (n % 2 === 0 ? 'even' : 'odd')));

// Set & Set methods
const setA = new Set([1, 2, 3, 4]);
const setB = new Set([3, 4, 5, 6]);

console.log([...setA.union(setB)]);
console.log([...setA.intersection(setB)]);
console.log([...setA.difference(setB)]);
console.log([...setA.symmetricDifference(setB)]);
console.log(new Set([3, 4]).isSubsetOf(setA));
console.log(new Set([10]).isDisjointFrom(setA));

// WeakMap
let tempUser = { id: 99 };
const meta = new WeakMap();
meta.set(tempUser, { token: 'xyz' });
console.log(meta.has(tempUser));
tempUser = null;

// practice below
