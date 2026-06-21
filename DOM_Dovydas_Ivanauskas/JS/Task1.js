"use strict";

const x = [18, 25, 30, 10, 28];

const task1 = x.map(x =>
  x < 15 ? "cold" :
x >= 15 && x < 25 ? "warm" :
x >= 25 ? "hot" : "");

let result = task1;

console.log( "temp:" + x + "status:" + result);

// naudoti ? : simboliai vietoje IF.

