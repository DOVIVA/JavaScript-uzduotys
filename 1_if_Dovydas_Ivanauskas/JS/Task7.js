let skaicius1 = Number(prompt("Ivesti skaicius1"));
let skaicius2 = Number(prompt("Ivesti skaicius2"));
let skaicius3 = Number(prompt("Ivesti skaicius3"));

let result = [skaicius1, skaicius2, skaicius3];

result.sort((a, b) => b - a)

  alert(result);

//   salygoje nurodyta buvo su if salygomis daryti, bet nelabai supratau, man tokiu formatu pavyko tik