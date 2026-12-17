const prompt = require ("prompt-sync")();
let x = Number(prompt("Masukkan nilai x:"));
let y = Number(prompt("Masukkan nilai y:"));
let z = Number(prompt("Masukkan nilai z:"));

let temp = x;

x = y;
y = z;
z = temp;

console.log("Nilai x =", x);
console.log("Nilai y =", y);
console.log("Nilai z =", z);
