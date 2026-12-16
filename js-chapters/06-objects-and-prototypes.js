// Objects & Prototypes

const keyName = 'score';
const player = {
  name: 'Neha',
  [keyName]: 100,
  greet() {
    return `Player: ${this.name}`;
  },
};
console.log(player.greet(), player.score);

// destructuring
const { name: playerName, level = 1 } = player;
console.log(playerName, level);

// Object helpers
console.log(Object.keys(player));
console.log(Object.entries(player));
console.log(Object.fromEntries([['a', 1], ['b', 2]]));
console.log(Object.hasOwn(player, 'name'));

// getters & setters
const rect = {
  width: 5,
  height: 10,
  get area() {
    return this.width * this.height;
  },
  set dimensions([w, h]) {
    this.width = w;
    this.height = h;
  },
};
console.log(rect.area);
rect.dimensions = [6, 7];
console.log(rect.area);

// freeze
const frozen = Object.freeze({ api: 'v1' });
frozen.api = 'v2';
console.log(frozen.api);

// prototypes
const animal = {
  speak() {
    return `${this.name} makes a sound.`;
  },
};
const dog = Object.create(animal);
dog.name = 'Buddy';
console.log(dog.speak(), Object.getPrototypeOf(dog) === animal);

// practice below
