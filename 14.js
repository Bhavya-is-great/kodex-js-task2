function filterStartingWithA(arr) {
    return arr.filter(str => str.startsWith("A"));
}

const names = ["Alice", "Bob", "Andrew", "Charlie", "Ankit"];

const result = filterStartingWithA(names);

console.log(result);