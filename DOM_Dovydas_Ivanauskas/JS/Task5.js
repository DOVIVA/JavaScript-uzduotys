
"use strict";

const a = 
  "Hello world"
;
const mostFrequent = str => {
  let maxChar = "";
  let maxCount = 0;

  str.split("").forEach(letter => {
    const count = str.split(letter).length; 

    count > maxCount
      ? (maxCount = count, maxChar = letter)
      : null;
  });
  return maxChar;
};

console.log(mostFrequent(a));
 

// ## 5. Find the most frequent character in a string

// Write a function `mostFrequentChar(str)` that returns the **character** that appears **most often** in the string (ignore spaces, case-insensitive).

// Example:
// `"Hello world"` → `"l"`

// If there’s a tie, you can return **any one** of the most frequent characters.