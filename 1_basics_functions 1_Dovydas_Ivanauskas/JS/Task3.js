function calcArea(a, b, c) {
  const p = (a + b + c) / 2;

  const area = Math.sqrt(p * (p - a) * (p - b) * (p - c));

  return area;
}
console.log(calcArea(5, 6, 7).toFixed(2));

// ## 3. Write a JavaScript function `calcArea` to return the area of a triangle where lengths of the three of its sides are 5, 6, 7.
// Use Heron's Formula. Round result to 2 decimal places.

// - Example:
//   - calcArea(5, 6, 7); --> 14.70
