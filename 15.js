function firstGreaterThan100(arr) {
    return arr.find(num => num > 100);
}

const numbers = [20, 55, 150, 80, 200];

const result = firstGreaterThan100(numbers);

console.log(result);