// const allPositive = [1, 2, 3, 4, 5]; //true
// const allPositive = [1, 2, -3, 4, 5]; //fasle
const allPositive = [0, 0, 1]; //false

const result = allPositive.reduce(function (previousvalue, currentvalue) {
  return previousvalue && currentvalue > 0;
}, true);

console.log(result);

// ## 5. Write function `allPositive` which is given an array of numbers and returns true if _every_
// element is positive and false otherwise.

// - Example:
//   - allPositive([1, 2, 3, 4, 5]); --> true
//   - allPositive([1, 2, -3, 4, 5]); --> false
//   - allPositive([0, 0, 1]); --> false
