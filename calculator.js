
// Smart Calculator
// HCL Tech .NET Full Stack Training

// Keep this file in a separate module scope
export {};

// Calculator name using const
const calculatorName = "Smart Calculator";

// Input numbers using let
let firstNumber = 20;
let secondNumber = 10;

// Calling addition before declaration
var additionResult = add(firstNumber, secondNumber);

// Function Declaration
function add(a, b) {
    return a + b;
}

// Function Expression for Subtraction
const subtract = function(a, b) {
    return a - b;
};

// Function Expression for Multiplication
const multiply = function(a, b) {
    return a * b;
};

// Function Expression for Division
const divide = function(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};

// Calling Function Expressions
let subtractionResult = subtract(firstNumber, secondNumber);
let multiplicationResult = multiply(firstNumber, secondNumber);
let divisionResult = divide(firstNumber, secondNumber);

// Display Calculator Details
console.log("Calculator:", calculatorName);
console.log("");

console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("");

// Display Results
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);
