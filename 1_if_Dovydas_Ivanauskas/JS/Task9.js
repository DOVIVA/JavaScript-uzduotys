let skaicius1 = Number(prompt("Pirmas - mėgstamas skaičius."));
let skaicius2 = Number(prompt("spėjimas"));

if (skaicius2 > skaicius1) {
  alert("Too high");
} else if (skaicius2 < skaicius1) {
  alert("Too low");
} else if (skaicius2 == skaicius1) {
  alert("You got it!");
} else {
  alert("false"); //pagal salyga neturetu sitos eilutes buti, bet nesigalvojau kaip be jos padaryti
}

