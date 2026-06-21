"use strict";

const products = [
  { title: "Keyboard", price: 40, inStock: true },
  { title: "Mouse", price: 15, inStock: false },
  { title: "Monitor", price: 120, inStock: true },
  { title: "USB Cable", price: 5, inStock: true },
];

const task2 = products
  .filter((products) => products.inStock && products.price >= 10)
  .sort((a, b) => a.price - b.price)
  .map((products) => products.title);

let result = task2;

console.log(task2);

// Write a function that:

// 1. **Filters** only products that are `inStock`.
// 2. **Filters** only products with `price >= 10`.
// 3. **Sorts** the result by price from **cheapest to most expensive**.
// 4. Returns an array of **titles only**.
