const prompt = require ("prompt-sync")();

let dd1 = Number(prompt("Masukkan tanggal pertama:"));
let mm1 = Number(prompt("Masukkan bulan pertama:"));
let yy1 = Number(prompt("Masukkan tahun pertama:"));

let dd2 = Number(prompt("Masukkan tanggal kedua:"));
let mm2 = Number(prompt("Masukkan bulan kedua:"));
let yy2 = Number(prompt("Masukkan tahun kedua:"));

let total1 = (yy1 * 365) + (mm1 * 30) + dd1;
let total2 = (yy2 * 365) + (mm2 * 30) + dd2;

let selisih = Math.abs(total2 - total1);

let tahun = Math.floor(selisih / 365);
let sisa = selisih % 365;

let bulan = Math.floor(sisa / 30);
let hari = sisa % 30;

console.log("Jarak kedua tanggal:");
console.log(tahun + " tahun");
console.log(bulan + " bulan");
console.log(hari + " hari");
