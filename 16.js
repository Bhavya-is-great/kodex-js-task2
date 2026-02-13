function getKeys(obj) {
    const keys = [];

    for (let key in obj) {
        keys.push(key);
    }

    return keys;
}
let obj = {
    name: "Bhavya",
    age: 17,
    city: "Gandhidham",
    district: "kutch",
    state: "Gujarat"
}

let keys = getKeys(obj);

console.log(keys);