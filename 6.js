function removeLast(arr) {
    return arr.slice(0, -1);
}

let ogArr = [23, 5, 45, 346, 456, 3, 634, 624];

console.log(ogArr);

let firstCopy = removeLast(ogArr);

console.log(firstCopy);