"use strict";

// Katalog produk kantin (konstanta, minimal 5 produk dalam array object)
const KATALOG_PRODUK = [
  { id: "P01", nama: "Roti", harga: 20000, tersedia: true },
  { id: "P02", nama: "Susu", harga: 15000, tersedia: true },
  { id: "P03", nama: "Kopi", harga: 12000, tersedia: true },
  { id: "P04", nama: "Nasi Goreng", harga: 25000, tersedia: true },
  { id: "P05", nama: "Teh Botol", harga: 8000, tersedia: true },
  { id: "P06", nama: "Jus Alpukat", harga: 18000, tersedia: false },
];

const BATAS_DISKON = 50000;
const TARIF_DISKON = 0.1;

function formatRupiah(nilai) {
  return "Rp" + nilai.toLocaleString("id-ID");
}

// Konversi & validasi kuantitas: tolak kosong, nonangka, pecahan, nol, dan negatif
function validasiKuantitas(nilaiMentah) {
  if (nilaiMentah === null || nilaiMentah === undefined) {
    return { valid: false, alasan: "kuantitas kosong (null/undefined)" };
  }

  const teks = String(nilaiMentah).trim();
  if (teks === "") {
    return { valid: false, alasan: "kuantitas kosong" };
  }

  const angka = Number(teks);
  if (Number.isNaN(angka)) {
    return { valid: false, alasan: `"${nilaiMentah}" bukan angka` };
  }
  if (!Number.isInteger(angka)) {
    return { valid: false, alasan: `${nilaiMentah} adalah angka pecahan` };
  }
  if (angka <= 0) {
    return { valid: false, alasan: `${nilaiMentah} harus lebih besar dari 0` };
  }

  return { valid: true, nilai: angka };
}

function tambahKeKeranjang(keranjang, namaProduk, kuantitasMentah) {
  const produk = KATALOG_PRODUK.find(
    (item) => item.nama.toLowerCase() === namaProduk.toLowerCase()
  );
  if (!produk || !produk.tersedia) {
    console.log(`[DITOLAK] Produk "${namaProduk}" tidak tersedia di katalog.`);
    return false;
  }

  const hasilValidasi = validasiKuantitas(kuantitasMentah);
  if (!hasilValidasi.valid) {
    console.log(
      `[DITOLAK] ${produk.nama} (qty: ${JSON.stringify(kuantitasMentah)}) -> ${hasilValidasi.alasan}.`
    );
    return false;
  }

  keranjang.push({
    nama: produk.nama,
    harga: produk.harga,
    kuantitas: hasilValidasi.nilai,
  });
  return true;
}

function hapusDariKeranjang(keranjang, namaProduk) {
  const indeks = keranjang.findIndex(
    (item) => item.nama.toLowerCase() === namaProduk.toLowerCase()
  );
  if (indeks === -1) {
    console.log(`[INFO] Item "${namaProduk}" tidak ditemukan di keranjang.`);
    return false;
  }
  const terhapus = keranjang.splice(indeks, 1)[0];
  console.log(`[HAPUS] ${terhapus.nama} x${terhapus.kuantitas} dihapus dari keranjang.`);
  return true;
}

function hitungDanCetakStruk(keranjang, adalahAnggota, judulSkenario) {
  console.log(`\n=== ${judulSkenario} ===`);

  // map: hitung total tiap baris
  const rincianBaris = keranjang.map((item) => ({
    nama: item.nama,
    kuantitas: item.kuantitas,
    totalBaris: item.harga * item.kuantitas,
  }));

  // reduce: hitung subtotal
  const subtotal = rincianBaris.reduce((akumulasi, baris) => akumulasi + baris.totalBaris, 0);

  // Percabangan dan operator logika untuk diskon 10%
  let diskon = 0;
  if (adalahAnggota && subtotal >= BATAS_DISKON) {
    diskon = Math.round(subtotal * TARIF_DISKON);
  }
  const totalAkhir = subtotal - diskon;

  console.log("STRUK KANTIN");
  // Loop untuk mencetak setiap item pada struk
  for (let i = 0; i < rincianBaris.length; i += 1) {
    const baris = rincianBaris[i];
    const label = `${baris.nama} x${baris.kuantitas}`.padEnd(13, " ");
    console.log(`${label}${formatRupiah(baris.totalBaris)}`);
  }
  console.log(`${"Subtotal".padEnd(13, " ")}${formatRupiah(subtotal)}`);
  console.log(`${"Diskon".padEnd(13, " ")}${formatRupiah(diskon)}`);
  console.log(`${"Total".padEnd(13, " ")}${formatRupiah(totalAkhir)}`);
}

// 1. Filter produk yang tersedia
const produkTersedia = KATALOG_PRODUK.filter((produk) => produk.tersedia);
console.log("=== PRODUK TERSEDIA DI KANTIN ===");
for (let i = 0; i < produkTersedia.length; i += 1) {
  const p = produkTersedia[i];
  console.log(`${i + 1}. ${p.nama} - ${formatRupiah(p.harga)}`);
}

// 2. Keranjang contoh (kuantitas dalam bentuk string "2" dan "1")
let keranjang = [];
tambahKeKeranjang(keranjang, "Roti", "2");
tambahKeKeranjang(keranjang, "Susu", "1");

// Skenario 1: Pembeli anggota, subtotal Rp55.000 -> diskon 10% (Rp5.500), total Rp49.500
let statusAnggota = true;
hitungDanCetakStruk(keranjang, statusAnggota, "Skenario 1: Pembeli Anggota (Roti x2, Susu x1)");

// Skenario 2: Pembeli nonanggota, keranjang sama -> tanpa diskon, total Rp55.000
statusAnggota = false;
hitungDanCetakStruk(keranjang, statusAnggota, "Skenario 2: Pembeli Nonanggota (Roti x2, Susu x1)");

// Skenario 3: Hapus Susu menggunakan splice -> subtotal Rp40.000 (< Rp50.000), tanpa diskon
console.log("");
hapusDariKeranjang(keranjang, "Susu");
statusAnggota = true;
hitungDanCetakStruk(keranjang, statusAnggota, "Skenario 3: Anggota Setelah Susu Dihapus");

// Skenario 4: Pengujian validasi input kuantitas tidak valid
console.log("\n=== Skenario 4: Validasi Kuantitas Tidak Valid ===");
const inputTidakValid = ["", "abc", 0, -1, 1.5];
for (const nilai of inputTidakValid) {
  tambahKeKeranjang(keranjang, "Kopi", nilai);
}
