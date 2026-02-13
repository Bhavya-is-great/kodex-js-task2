function updateImmutable(obj, key, value) {
    return { ...obj, [key]: value };
}

function updateMutable(obj, key, value) {
    obj[key] = value;
    return obj;
}

const original = { name: "Bhavya", age: 88 };

const imm = updateImmutable(original, "age", 17);
console.log(original);
console.log(imm);

const mut = updateMutable(original, "age", 17);
console.log(original);
console.log(mut);