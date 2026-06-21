"use strict";

const priceWithVAT = 1.21;
const products = [
  { title: "Phone", price: 500 },
  { title: "Laptop", price: 1200 },
  { title: "Tablet", price: 800 },
];

const result = products.map((p) => ({
  title: p.title,
  price: p.price,
  priceWithVAT: p.price * priceWithVAT,
}));

console.log(result);

// ## 7. Add new property during mapping

// Given:

// ```js
// const products = [
//   { title: "Phone", price: 500 },
//   { title: "Laptop", price: 1200 },
//   { title: "Tablet", price: 800 }
// ];
// ```

// Use **map** to return:

// ```js
// [
//   { title: "Phone", price: 500, priceWithVAT: 605 },
//   { title: "Laptop", price: 1200, priceWithVAT: 1452 },
//   { title: "Tablet", price: 800, priceWithVAT: 968 }
// ]
// ```

// Assume VAT = 21%.
