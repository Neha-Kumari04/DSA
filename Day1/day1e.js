// 5. Sum of Array Elements — Basic
// Problem: Given an array of numbers arr, calculate the sum of all elements.
// Example: arr = [1, 2, 3, 4] -> 10

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// write your code below
function sum(arr) {
    let arrsum = 0;
    for (let i = 0; i <= arr.length - 1; i++) {
        arrsum += arr[i];
    }
    console.log(arrsum);

}
sum(arr)