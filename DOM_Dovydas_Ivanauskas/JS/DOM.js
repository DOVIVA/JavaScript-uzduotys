
"use strict";

const amount = document.getElementById("amount");
const range = document.getElementById("range");
const percent = document.getElementById("percent");
const tip = document.getElementById("tip");
const total = document.getElementById("total");

function calculate() {
  const value = Number(amount.value);
  const percentValue = Number(range.value);

  percent.textContent = percentValue + "%";

  const tipValue = value * percentValue / 100;
  const totalValue = value + tipValue;

  tip.textContent = tipValue.toFixed(2);
  total.textContent = totalValue.toFixed(2);
}

amount.addEventListener("input", calculate);
range.addEventListener("input", calculate);

calculate();
