function exists(arr, value) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return true;
        }
    }
    return false;
}

const numbers = [10, 20, 30, 40];

console.log(exists(numbers, 20));
console.log(exists(numbers, 99));