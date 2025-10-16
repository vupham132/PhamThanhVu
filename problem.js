/**
 * Three ways to sum to n
 *
 * Given a number n, find the sum of all integers from 1 to n (inclusive).
 *
 * Example: sum_to_n(5) should return 15 (1+2+3+4+5=15)
 */

// Method 1: Using a for loop
function sum_to_n_A(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

// Method 2: Using the mathematical formula n*(n+1)/2
function sum_to_n_B(n) {
  return (n * (n + 1)) / 2;
}

// Method 3: Using recursion
function sum_to_n_C(n) {
  if (n <= 0) {
    return 0;
  }
  if (n === 1) {
    return 1;
  }
  return n + sum_to_n_C(n - 1);
}

// Test cases
console.log("Testing sum_to_n(5) = 15:");
console.log("Method A (for loop):", sum_to_n_A(5));
console.log("Method B (formula):", sum_to_n_B(5));
console.log("Method C (recursion):", sum_to_n_C(5));

console.log("\nTesting sum_to_n(10) = 55:");
console.log("Method A (for loop):", sum_to_n_A(10));
console.log("Method B (formula):", sum_to_n_B(10));
console.log("Method C (recursion):", sum_to_n_C(10));

console.log("\nTesting sum_to_n(1) = 1:");
console.log("Method A (for loop):", sum_to_n_A(1));
console.log("Method B (formula):", sum_to_n_B(1));
console.log("Method C (recursion):", sum_to_n_C(1));

console.log("\nTesting sum_to_n(0) = 0:");
console.log("Method A (for loop):", sum_to_n_A(0));
console.log("Method B (formula):", sum_to_n_B(0));
console.log("Method C (recursion):", sum_to_n_C(0));

// Performance comparison for larger numbers
console.log("\nPerformance test with n = 1000:");
const startA = Date.now();
const resultA = sum_to_n_A(1000);
const timeA = Date.now() - startA;

const startB = Date.now();
const resultB = sum_to_n_B(1000);
const timeB = Date.now() - startB;

const startC = Date.now();
const resultC = sum_to_n_C(1000);
const timeC = Date.now() - startC;

console.log(`Method A (for loop): ${resultA} - Time: ${timeA}ms`);
console.log(`Method B (formula): ${resultB} - Time: ${timeB}ms`);
console.log(`Method C (recursion): ${resultC} - Time: ${timeC}ms`);

// Export functions for use in other modules
module.exports = {
  sum_to_n_A,
  sum_to_n_B,
  sum_to_n_C,
};
