// Import functions
const { factorial, div_check } = require("../src/util.js");

// import expect and assert
const { expect, assert } = require("chai");

// Test Suite - collection of test cases
// describe - groups the test cases/test suite
describe("test_fun_factorial", () => {
  // Test Case 1
  // Syntax: it(<string that will explain the test> )
  it("test_fun_factorial_5!_is_120", () => {
    // calls the factorial function and the expected value should be equal to 120
    // expect(actual).to.equal(expectedValue)
    const product = factorial(5);
    expect(product).to.equal(120);
  });

  // Test Case 2
  // assert.equal(actual, expected)
  it("test_fun_factorial_1!_is_1", () => {
    const product = factorial(1);
    assert.equal(product, 1);
  });

  it("test_fun_factorial_0!_is_1", () => {
    const product = factorial(0);
    assert.equal(product, 1);
  });

  it("test_fun_factorial_4!_is_24", () => {
    const product = factorial(4);
    assert.equal(product, 24);
  });

  it("test_fun_factorial_10!_is_3628800", () => {
    const product = factorial(10);
    assert.equal(product, 3628800);
  });
});

//Mini-Activity
/*
1. Write a function named add that returns the sum of two numbers.Create unit tests for the add function using Mocha and Chai. Your tests should cover the following cases:
Test that “add(2, 3)” returns “5”.
Test that “add(-1, 1)” returns “0”.
Test that “add(0, 0)” returns “0”.
  */

// describe("test_fun_add", () => {
//   it("test_fun_add_2_and_3_returns_5", () => {
//     const sum = add(2, 3);
//     assert.equal(sum, 5);
//   });

//   it("test_fun_add_-1_and_1_is_0", () => {
//     const sum = add(-1, 1);
//     assert.equal(sum, 0);
//   });

//   it("test_fun_add_0_and_0_is_0", () => {
//     const sum = add(0, 0);
//     assert.equal(sum, 0);
//   });
// });

describe("test_divisibility_by_5_or_7", () => {
  it("test_100_is_divisible_by_5", () => {
    const result = div_check(100);
    assert.equal(result, true);
  });

  it("test_49_is_divisible_by_7", () => {
    const result = div_check(49);
    assert.equal(result, true);
  });

  it("test_30_is_divisible_by_5", () => {
    const result = div_check(30);
    assert.equal(result, true);
  });

  it("test_56_is_divisible_by_7", () => {
    const result = div_check(56);
    assert.equal(result, true);
  });
});
