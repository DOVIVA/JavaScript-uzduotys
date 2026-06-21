const m = [215.7, 99.21];
const v = [102.56, 200.0, 175.99];

function sum(parduotuve) {
  let total = 0;

  for (let i = 0; i < parduotuve.length; i++) {
    total = total + parduotuve[i];
  }
  return total;
}
let count_m = m.length;
let count_v = v.length;

let sum_m = sum(m);
let sum_v = sum(v);
let total_sum = sum_m + sum_v;

let avg_m = sum(m) / count_m;
let avg_v = sum(v) / count_v;

// moteru batu pardavimai
console.log("moteriski:");
console.log("moteriski parduoti--" + sum_m);
console.log("moteriski parduoti vidutine kaina--" + avg_m);

//vyru batu pardavimai
console.log("vyriski:");
console.log("vyriski parduoti--" + sum_v);
console.log("vyriski parduoti vidutine kaina--" + avg_v);

// viso parduota avalynys
console.log("viso parduota avalynys--" + total_sum);
