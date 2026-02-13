function mergeUnique(arr1, arr2) {
    const merged = arr1.concat(arr2);

    return merged.filter((item, index) => {
        return merged.indexOf(item) === index;
    });
}

const a = [1, 2, 3, 4];
const b = [3, 4, 5, 6];

const result = mergeUnique(a, b);

console.log(result);