// suveltas, neveikia

const a = [5]; //moliugu skaicius
const m = [2.0, 4.75, 3.5, 5.8, 3.0]; //moliugu svoriai
const p1 = 2.5;
const p2 = 5.0;
/// pirmo klausimo dalis
function sum(moliugai) {
  let total = 0;

  for (let i = 0; i < moliugai.length; i++) {
    total = total + moliugai[i];
  }
  return total;
}
// antro klausimo dalis
function avg(m, p1, p2) {
  let result = [];

  for (let i = 0; i < m.length; i++) {
    if (m[i] >= p1 && m[i] <= p2) {
      result.push(m[i]);
    }
  }
  return result;
}
//funkciju iskvietimai
let sum_m = sum(m);
let count_m = m.length;
let avg_m = sum(m) / count_m;

let avg_selected = avg(m, p1, p2);

console.log("vidutinis visu moliugu svoris--" + avg_m.toFixed(3)); // vidutinis visu moliugu svoris
console.log("vidutinis svoris po atrinkimo--" + avg_selected.toFixed(3));

//count moliugu, kiek vezamas bus i supirkima p1 between p2
// vidutinis moliugu svoris po atrinkimo
// atrinktu moliugu svoriu sarasas
