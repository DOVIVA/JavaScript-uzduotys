function max(numbers) {
  let didziausias = numbers[0];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > didziausias) {
      didziausias = numbers[i];
    }
  }

  return didziausias;
}
console.log(max([1, 4, 2, 3]));

//## 3. Write a function `max` that takes an array of numbers returns the highest number in the array.
