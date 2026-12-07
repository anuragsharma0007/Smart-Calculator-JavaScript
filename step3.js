
// Function Expressions

const add = function(a, b) {
    return a + b;
};

const subtract = function(a, b) {
    return a - b;
};

const multiply = function(a, b) {
    return a * b;
};

// Variable declarations

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

console.log("Original Values:");
console.log("var:", result1);
console.log("let:", result2);
console.log("const:", result3);

// Redeclaration experiment

var result1 = 50;

// let result2 = 60;    // SyntaxError
// const result3 = 70;  // SyntaxError

console.log("After Redeclaration:");
console.log("var:", result1);

// Reassignment experiment

result1 = 100;
result2 = 200;

// result3 = 300;      // TypeError

console.log("After Reassignment:");
console.log("var:", result1);
console.log("let:", result2);
console.log("const:", result3);
