function factorial(n) {
  if (n === 0) return 1;
  if (n === 1) return 1;

  return n * factorial(n - 1);
}

// function add(num1, num2) {
//   return num1 + num2;
// }

function div_check(num) {
  if (num % 5 === 0 || num % 7 === 0) {
    return true;
  } else {
    return false;
  }
}

module.exports = {
  factorial: factorial,
  div_check: div_check,
  // add: add,
};
