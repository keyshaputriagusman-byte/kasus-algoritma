const prompt = require ("prompt-sync")();

let tinggi = parseFloat(prompt("Masukkan tinggi badan (cm):"));

let hasil = tinggi - 100;
let persen = hasil * 0.10;
let berat = hasil - persen;

console.log("Hasil perhitungan =", berat, "kg");
