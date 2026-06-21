let n = Number(prompt("Ivesti skaiciu1"));
let d = Number(prompt("Ivesti skaciu2"));

if (d === 0) {
  console.log("Division by zero is not allowed!!!");
} else 
  if (n % d === 0) {
  console.log("true");
} else {
  console.log("false");
}

