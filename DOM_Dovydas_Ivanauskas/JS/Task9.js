
"use strict";

const items = [
  { name: "Phone", description: "A very nice smartphone with good camera", price: 500 },
  { name: "Laptop", description: "Powerful laptop for work and games", price: 1200 }
];

const result = items.map(item =>
  `${item.name} (${item.price}€): ${   //„$“ leidžia į eilutę įrašyti „item.name“ ir „item.price“.
    item.description.length > 25
      ? item.description.slice(0, 25) + "..."
      : item.description
  }`
);

console.log(result);



// ## 9. Create a “short description” for products

// Given:

// ```js
// const items = [
//   { name: "Phone", description: "A very nice smartphone with good camera", price: 500 },
//   { name: "Laptop", description: "Powerful laptop for work and games", price: 1200 }
// ];
// ```

// Write a function that returns an array of **strings** in format:

// ```txt
// "Phone (500€): A very nice smartphone..."
// "Laptop (1200€): Powerful laptop for work..."
// ```

// Rules:

// * If `description.length > 25`, cut it and add `"..."`.
// * Use **template literals**, **conditions**, and **string methods**.
