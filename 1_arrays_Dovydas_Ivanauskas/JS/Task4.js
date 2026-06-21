const sumNumbers = [1, 4, 8];

const result = sumNumbers.reduce(function (previousvalue, currentvalue) {
  return previousvalue + currentvalue;
});
console.log(result); // rezultatas 13

//## 4. Write a function `sumNumbers` which is given an array of numbers and returns the sum of the numbers.
//  Do the same with reduce() method.

// - Example:
//   - sumNumbers([1, 4, 8]) --> 13
