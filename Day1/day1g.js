// 7. Frequency Counter using Map — Basic
// Problem: Given an array arr, count how many times each element appears using a Map.
// Example: arr = ["a", "b", "a", "c", "b", "a"] -> Map { "a" => 3, "b" => 2, "c" => 1 }

let arr = ["a", "b", "a", "c", "b", "a", "b", "c", "d", "a"];
// write your code below
function checkfrequency(arr) {
    let map = new Map();
    for (let i = 0; i <= arr.length - 1; i++) {
        if (map.has(arr[i])) {
            map.set(arr[i], map.get(arr[i]) + 1);
        } else {
            map.set(arr[i], 1);
        }
    }
    console.log(map);
}
checkfrequency(arr)



// khud se likhenge 
/*
function check(arr){
 let map = new map();

for(let i=0;i<=arr.length-1;i++){

    if(map.has(arr[i])){

      map.set(arr[i],map.get(arr[i]+1))

    }else{
          map.set(arr[i],1);
        }

}



}
*/