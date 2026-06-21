
function fizzbuzz(number){
let result ="";

for (let i = 1; i<= number; i++) { // pradedam skaiciuot nuo 1 iki ivesto skaiciaus - number, kiekvieno ciklo metu pridedant po +1

    if ( i % 3 === 0 && i % 5 === 0) { result += "fizzbuzz"}  //jeigu skaicius yra 3 ir 5 kartotinis, pridet teksta "fizzbuzz"
else if ( i % 3 !== 0 && i % 5 !== 0) { result += "."}  // jeigu skaicius nera kartotinis 3 ar 5, pridedamas "."
 else if ( i % 3 === 0 && i % 5 !== 0) { result += "fizz"}  //jeigu skaicius yra kartotinis 3, bet ne 5, pridek "fizz"
 else if ( i % 5 === 0 && i % 3 !== 0) { result += "buzz"}  //jeigu skaicius yra kartotinis 5, bet ne 3, pridek "buzz"
}
return result;
}
// console.log(fizzbuzz(3)); // veikia ..fizz
console.log(fizzbuzz(15)); // veikia ..fizz.buzzfizz..fizzbuzz.fizz..fizzbuzz


// ## 2. Write a function `fizzbuzz` that returns the fizzbuzz string for an input number.

// - A fizzbuzz string is defined as the following:

//   - For every number from 1 to the input number
//     - if that number is not a multiple of 3 or 5, add a period "." to the fizzbuzz string
//     - for every number that is a multiple of 3 (but not 5), add "fizz" to the fizzbuzz string
//     - for every number that is a multiple of 5 (but not 3), add "buzz" to the fizzbuzz string
//     - for every number that is a multiple of 3 and 5, add "fizzbuzz" to the fizzbuzz string

// - Examples:
//   - fizzbuzz(3) --> '..fizz'
//   - fizzbuzz(15) --> '..fizz.buzzfizz..fizzbuzz.fizz..fizzbuzz'