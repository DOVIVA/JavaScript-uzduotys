"use strict";

const posts = [
  { id: 1, tags: ["js", "web", "frontend"] },
  { id: 2, tags: ["js", "node", "backend"] },
  { id: 3, tags: ["css", "design", "frontend"] },
];

const result = posts
  .map(p => p.tags)
  .reduce((acc, tags) => {
    for (let i = 0; i < tags.length; i++) {  // pradek skaiciuot nuo pirmo vertes (0), per visa tag ilgi, po kiekvieno rato pridek po 1
      !acc.includes(tags[i]) ? acc.push(tags[i]) : null; //jeigu nera reiksmes, ja pridek prie saraso., is triju atskiru tago eiluciu padaroma viena
    }
    return acc;
  }, [])
  .filter(tag => tag !== "web") // palik viska isskyrus web
  .sort();  //a-z 

  console.log(result);  

// ## 4. Unique values from array of objects

// Given:

// ```js
// const posts = [
//   { id: 1, tags: ["js", "web", "frontend"] },
//   { id: 2, tags: ["js", "node", "backend"] },
//   { id: 3, tags: ["css", "design", "frontend"] }
// ];
// ```

// Create a function that returns an array of **unique tags**, sorted alphabetically:

// ```js
// ["backend", "css", "design", "frontend", "js", "node"]
// ```
