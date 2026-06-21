"use strict";

const people = [
  { id: 1, name: "Jonas" },
  { id: 2, name: "Ona" },
  { id: 3, name: "Petras" }
];

const scores = [
  { id: 1, score: 10 },
  { id: 3, score: 7 },
  { id: 2, score: 9 }
];

const result = people.map(p => {
  const match = scores.find(s => s.id === p.id);

  return {
    ...p, //reiskia nukopijuoja viska viduje 3 taskai
    score: match.score
  };
});

console.log(result);


// ## 8. Merge arrays of objects by id

// Given:

// ```js
// const people = [
//   { id: 1, name: "Jonas" },
//   { id: 2, name: "Ona" },
//   { id: 3, name: "Petras" }
// ];

// const scores = [
//   { id: 1, score: 10 },
//   { id: 3, score: 7 },
//   { id: 2, score: 9 }
// ];
// ```

// Write a function that returns:

// ```js
// [
//   { id: 1, name: "Jonas", score: 10 },
//   { id: 2, name: "Ona", score: 9 },
//   { id: 3, name: "Petras", score: 7 }
// ]
// ```

// (Assume each `id` exists in both arrays.)
