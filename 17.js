function addProperty(obj, key, value) {
    return {
        ...obj,
        [key]: value
    };
}

const user = { name: "Bhavya", age: 17 };

const updatedUser = addProperty(user, "city", "Gandhidham");

console.log(user);
console.log(updatedUser);