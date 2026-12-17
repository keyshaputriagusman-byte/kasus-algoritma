const prompt = require ("prompt-sync")();

let uang = Number(prompt("Masukkan jumlah uang:"));

let p1000 = Math.floor(uang / 1000);
uang = uang % 1000;

let p500 = Math.floor(uang / 500);
uang = uang % 500;

let p100 = Math.floor(uang / 100);
uang = uang % 100;

let p50 = Math.floor(uang / 50);
uang = uang % 50;

let p25 = Math.floor(uang / 25);
uang = uang % 25;

console.log("Pecahan Rp1000 =", p1000);
console.log("Pecahan Rp500 =", p500);
console.log("Pecahan Rp100 =", p100);
console.log("Pecahan Rp50 =", p50);
console.log("Pecahan Rp25 =", p25);
