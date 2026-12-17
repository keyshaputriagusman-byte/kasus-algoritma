const prompt = require ("prompt-sync")();

let meter = parseFloat(prompt("Masukkan panjang benda (meter):"));

let inch = (meter * 1000) / 25.4;
let feet = (meter * 100) / 30.48;
let yard = meter / 0.9144;

console.log("Hasil konversi panjang:");
console.log(inch.toFixed(2) + " inch");
console.log(feet.toFixed(2) + " kaki (feet)");
console.log(yard.toFixed(2) + " yard");
