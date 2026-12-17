const prompt = require ("prompt-sync")();

let x = parseInt(prompt("Masukkan jarak semut (cm):"));

let km = Math.floor(x / 100000);
let sisa = x % 100000;

let m = Math.floor(sisa / 100);
let cm = sisa % 100;

console.log("Hasil konversi jarak:");
console.log(km + " km");
console.log(m + " m");
console.log(cm + " cm");
