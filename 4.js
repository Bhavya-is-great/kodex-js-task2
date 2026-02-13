function strictCheck(val1, val2) {
    if(val1 === val2) return true;
    else return false;
}

console.log(strictCheck(12, 12));
console.log(strictCheck(12, '12'));