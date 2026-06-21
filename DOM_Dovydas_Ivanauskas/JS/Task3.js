"use strict";

const input =
  "name,age,city\nJonas,25,Vilnius\nOna,30,Kaunas\nPetras,22,Klaipeda";

const parsecsv = (str) => {
  const a = str.split("\n");
  const b = a.slice(1);

  return b.map((line) => {
    const c = line.split(",");

    return {
      name: c[0],
      age: Number(c[1]),
      city: c[2],
    };
  });
};

console.log(parsecsv(input));

// ## 3. Parse CSV string into array of objects

// Given a CSV string:

// ```js
// const input = "name,age,city\nJonas,25,Vilnius\nOna,30,Kaunas\nPetras,22,Klaipeda";
// ```

// Write a function that returns:

// ```js
// [
//   { name: "Jonas", age: 25, city: "Vilnius" },
//   { name: "Ona", age: 30, city: "Kaunas" },
//   { name: "Petras", age: 22, city: "Klaipeda" }
// ]
