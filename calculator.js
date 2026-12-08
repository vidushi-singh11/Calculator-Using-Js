// Step 5 — Final Smart Calculator

const calculatorName = "Smart Calculator";
let firstNumber = 20;
let secondNumber = 10;

// Requirement 6: Call the addition function before its declaration
var additionResult = add(firstNumber, secondNumber);

// Requirement 2: Function Expressions with const for subtraction, multiplication, and division
const subtract = function(a, b) {
  return a - b;
};

const multiply = function(a, b) {
  return a * b;
};

const divide = function(a, b) {
  if (b === 0) {
    return "Error: Division by zero is not allowed";
  }
  return a / b;
};

// Requirement 7: Call the Function Expressions only after their initialization
const subtractionResult = subtract(firstNumber, secondNumber);
const multiplicationResult = multiply(firstNumber, secondNumber);
const divisionResult = divide(firstNumber, secondNumber);

// Requirement 8: Display all results with clear labels
console.log("Calculator:", calculatorName);
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

// Requirement 1: Function Declaration for addition
function add(a, b) {
  return a + b;
}
