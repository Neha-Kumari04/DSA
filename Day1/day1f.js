// 6. Find Min and Max in Array — Basic
// Problem: Given an array of numbers arr, find both the minimum and maximum values.
// Example: arr = [3, 1, 7, 2] -> min = 1, max = 7

let arr = [3, 1, 7, 2, 5, 9, 9, -2, -6];
// write your code below
function checkminmax(arr) {
    let min = arr[0], max = arr[0];
    for (let i = 1; i <= arr.length - 1; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    console.log(min, max);
}
checkminmax(arr)