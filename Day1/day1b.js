// 2. Even or Odd — Basic
// Problem: Given an integer n, check whether it is "Even" or "Odd".
// Example: n = 4 -> "Even", n = 7 -> "Odd"


// write your code below
function checkEvenOrOdd(n) {

    if (n % 2 == 0) {
        console.log("even")
    } else {
        console.log("odd");
    }

}


// let num = Number(console.log("Enter a number "));
let num = Number(process.argv[2]);

if (Number.isNaN(num)) {
    console.log("Please pass a number, e.g.: node Day1/day1b.js 12");
} else {
    checkEvenOrOdd(num);
}
// checkEvenOrOdd(Number(num))

