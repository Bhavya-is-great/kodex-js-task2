function toPairs(obj) {
    const result = [];
    for (let key in obj) {
        result.push([key, obj[key]]);
    }
    return result;
}

const user = { name: "Bhavya", age: 17, city: "Gandhidham" };

console.log(toPairs(user));