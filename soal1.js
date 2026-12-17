const prompt = require ("prompt-sync")();
let detik = Number(prompt("Masukkan angka: "));
let jam = Math.floor(detik / 3600);
let menit = Math.floor((detik % 3600) / 60);
let detik_sisa = detik % 60;
console.log(`${jam} jam, ${menit} menit, ${detik_sisa} detik`);