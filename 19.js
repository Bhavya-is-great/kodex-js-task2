function hasKey(obj, key) {
    return key in obj;
}

const user = { name: "Bhavya", age: 17 };

console.log(hasKey(user, "age"));
console.log(hasKey(user, "city"));