// Step 2 — Function Expressions (Part 2: calling after initialization)

const add = function(a, b) {
  return a + b;
};

const subtract = function(a, b) {
  return a - b;
};

const multiply = function(a, b) {
  return a * b;
};

const divide = function(a, b) {
  return a / b;
};

const additionResult = add(10, 20);
const subtractionResult = subtract(20, 10);
const multiplicationResult = multiply(10, 20);
const divisionResult = divide(20, 10);

console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);
