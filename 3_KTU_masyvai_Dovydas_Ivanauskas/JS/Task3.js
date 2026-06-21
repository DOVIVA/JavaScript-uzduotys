const k = [10];  //dienu suma
const a = [100.00]; // simo pinigai
const b = [105.00]; //lino pinigai
const c = [120.00]; // manto pinigai

const a_k = [2.50, 7.00, 3.25, 2.50, 0.00, 0.00, 4.25, 1.25, 5.25, 2.00]; // simo islaidos per 10 dienu
const b_k = [3.00, 5.00, 2.75, 2.35, 1.50, 0.00, 2.75, 1.00, 1.25, 1.00]; // lino islaidos per 10 dienu
const c_k = [1.50, 4.00, 1.57, 2.40, 2.00, 0.00, 3.20, 1.35, 6.00, 3.00]; // manto islaidos per 10 dienu

function sum(islaidos) {   //pirma funkcija
   let total = 0;

  for (let i = 0; i < islaidos.length; i++) {
    total += islaidos[i];
  }
  return total;
}

let sum_a_k = sum(a_k);
let sum_b_k = sum(b_k);
let sum_c_k = sum(c_k);

let avg_a_k = sum_a_k / 10;
let avg_b_k = sum_b_k / 10;
let avg_c_k = sum_c_k / 10;

let left_a_k = a[0] - sum_a_k;
let left_b_k = b[0] - sum_b_k;
let left_c_k = c[0] - sum_c_k;

let more_a_k =0;
for (let i = 0; i < a_k.length; i++) {
  if (a_k[i] > avg_a_k) {
    more_a_k++;
  }
}

let more_b_k = 0;
for (let i = 0; i < b_k.length; i++) {
  if (b_k[i] > avg_b_k) {
    more_b_k++;
  }
}

let more_c_k = 0;
for (let i = 0; i < c_k.length; i++) {
  if (c_k[i] > avg_c_k) {
    more_c_k++;
  }
}
let total_more = more_c_k + more_b_k + more_a_k;

console.log("simo islaidu suma:", sum_a_k.toFixed(2));
console.log("Manto islaidu suma:", sum_b_k.toFixed(2));
console.log("lino islaidu suma:", sum_c_k.toFixed(2));

console.log("simo islaidu vid:", avg_a_k.toFixed(2));
console.log("Manto islaidu vid:", avg_b_k.toFixed(2));
console.log("lino islaidu vid:", avg_c_k.toFixed(2));

console.log("simui liko pinigu:", left_a_k.toFixed(2));
console.log("Mantui liko pinigu:", left_b_k.toFixed(2));
console.log("linui liko pinigu:", left_c_k.toFixed(2));


console.log("simo dienos islaidos didesnes uz vidurki:", more_a_k.toFixed(2));
console.log("lino dienos islaidos didesnes uz vidurki:", more_b_k.toFixed(2));
console.log("manto dienos islaidos didesnes uz vidurki:", more_c_k.toFixed(2));

console.log("kartu sudejus dienos islaidos didesnes uz vidurki:", total_more.toFixed(2));
