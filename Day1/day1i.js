// 9. Create 2D Matrix Safely — Basic
// Problem: Create a rows x cols 2D matrix filled with 0s without shared row references
//          (changing matrix[0][0] should NOT change matrix[1][0]).
// Example: rows = 3, cols = 3 -> [[0,0,0], [0,0,0], [0,0,0]]

let rows = 3;
let cols = 3;
// write your code below
let mat = Array.from({ length: rows }, () => Array(cols).fill(0));
console.log(mat);
mat[0][0] = 5;
console.log(mat[1][0]);
if (mat[0][0] === mat[1][0]) {
    console.log("Shared rows");
} else {
    console.log("Different rows");
}