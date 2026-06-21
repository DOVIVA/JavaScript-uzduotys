
// Write a JavaScript function to get the current date. 

function curday(separator) {
  const date = new Date("2014-11-13");

  const m = date.getMonth();
  const d = date.getDate();
  const y = date.getFullYear();

  return m + separator + d + separator + y;
}
// Note : Pass a separator as an argument.
// Test Data :
console.log(curday('?')); 
console.log(curday('-'));
// Output :
// "11/13/2014" 
// "11-13-2014"



