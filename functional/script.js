"use strict";

function pow(x, n) {
  let result = 1;
  let i = 0;

  while (i < n) {
    result *= x;
    i++;
  }

  return result;
}

const xInput = prompt("Введите число:");
const nInput = prompt("Введите степень:");

const x = Number(xInput);
const n = Number(nInput);

if (Number.isNaN(x) || Number.isNaN(n) || !Number.isInteger(n) || n < 0) {
  console.log("Ошибка: введите корректные числовые значения");
} else {
  console.log(pow(x, n));
}