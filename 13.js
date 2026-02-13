function exists(arr, value) {
    return arr.includes(value);
}

const fruits = ["apple", "banana", "mango"];

console.log(exists(fruits, "banana"));
console.log(exists(fruits, "grapes"));