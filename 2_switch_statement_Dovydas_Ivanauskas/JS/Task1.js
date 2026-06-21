const g = 9.8;

function parasiutas(h, t, g) {
  let greitis = Math.sqrt((2 * h) / g);
 
  if (t < greitis) {
    console.log("parasiutas issiskleis");
  } else {
    console.log("parasiutas neissiskleis");
  }
   return greitis;
}
// parasiutas(200, 2, 9.8); // "parasiutas issiskleis"
parasiutas(50.9, 3.3, 9.8); // "parasiutas neissiskleis"
