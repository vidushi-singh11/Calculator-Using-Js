// Step 3 — Experiment with var, let and const

const add = function(a, b) { return a + b; };
const subtract = function(a, b) { return a - b; };
const multiply = function(a, b) { return a * b; };

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

console.log("Initial values:");
console.log("result1 (var):", result1);
console.log("result2 (let):", result2);
console.log("result3 (const):", result3);

// Redeclaring var in the same scope (allowed)
var result1 = 999;
console.log("After redeclaring var result1:", result1);

// Reassigning var and let (allowed)
result1 = 111;
result2 = 222;
console.log("After reassigning result1 (var):", result1);
console.log("After reassigning result2 (let):", result2);
