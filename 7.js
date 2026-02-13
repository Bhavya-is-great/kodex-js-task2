function Sort(arr) {
    return arr.sort((a, b) => a - b);
}

let arr = [3, 456, 46, 2, 62, 456, 2456, 4, 56345, 6, 34567, 4, 532, 45625, 3, 624, 632, 24, 6425, 7246, 2, 245, 24, 62];

let newArr = Sort(arr);

console.log(arr);