let result1 = add(20, 10);
let result2 = subtract(20, 10);
let result3 = multiply(20, 10);
let result4 = divide(20, 10);

console.log("Addition:", result1);
console.log("Subtraction:", result2);
console.log("Multiplication:", result3);
console.log("Division:", result4);

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}