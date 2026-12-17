const prompt = require ("prompt-sync")();
let hari = Number(prompt("Masukkan angka: "));
let tahun = Math.floor(hari / 365);
let sisa_hari = hari % 365;
let bulan = Math.floor(sisa_hari / 30);
sisa_hari = sisa_hari % 30;
console.log(`${tahun} tahun, ${bulan} bulan, ${sisa_hari} hari`);