let numbers = [12, 24, 435, 657, 34, 56, 50, 23, 34, 67, 89, 100, 45, 64, 234, 23, 16, 78, 34, 3, 6, 5, 69];

let greaterThan50 = numbers.filter((num) => {
    return num > 50;
});

console.log(greaterThan50);