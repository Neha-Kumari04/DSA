// 8. Sort Array of Objects by Multiple Keys — Basic
// Problem: Sort an array of user objects by age ascending; if age is the same, sort by name ascending.
// Example: [{ name: "Raj", age: 25 }, { name: "Asha", age: 22 }, { name: "Neha", age: 22 }]
//          -> [{ name: "Asha", age: 22 }, { name: "Neha", age: 22 }, { name: "Raj", age: 25 }]

let users = [
  { name: "Raj", age: 25 },
  { name: "Asha", age: 22 },
  { name: "Neha", age: 22 },
];
// write your code below
function sortusers(a, b) {
  if (a.age > b.age)
    return 1;
  else if (a.age < b.age)
    return -1;
  else {
    if (a.name > b.name)
      return 1;
    else if (a.name < b.name)
      return -1;
    else return 0;
  }
}

users.sort(sortusers);
console.log(users);

// users.sort((a, b) => a.age - b.age || a.name.localeCompare(b.name));