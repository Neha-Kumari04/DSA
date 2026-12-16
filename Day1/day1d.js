// 4. Reverse a String — Basic
// Problem: Given a string str, return/print the reversed string.
// Example: str = "hello" -> "olleh"

let str = "Neha";
// write your code below
function rev(str) {
    let revData = str.split("").reverse().join("")
    return revData;
};
console.log(rev(str))




// function reverseString(str) {
//     let reversedStr = "";
//     for (let i = str.length - 1; i >= 0; i--) {
//         reversedStr += str[i];
//     }
//     return reversedStr;
// }

// console.log(reverseString(str));