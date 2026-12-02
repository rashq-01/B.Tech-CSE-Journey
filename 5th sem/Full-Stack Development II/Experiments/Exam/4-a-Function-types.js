// i. Function Declaration
function addNumbers(a, b) {
  return a + b;
}

// ii. Function Expression (Function Definition)

const multiplyNumbers = function (a, b) {
  return a * b;
};

// iii. Arrow Function
const subtractNumbers = (a, b) => a - b;

// --- Running the program ---
console.log("Addition (Declaration):", addNumbers(10, 5));         // 15
console.log("Multiplication (Expression):", multiplyNumbers(10, 5)); // 50
console.log("Subtraction (Arrow):", subtractNumbers(10, 5));       // 5