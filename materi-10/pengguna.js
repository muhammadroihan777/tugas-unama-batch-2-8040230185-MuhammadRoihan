"use strict";

const { mockFetch } = require("./mock-fetch");

const BASE_ENDPOINT = "https://jsonplaceholder.typicode.com/users";

// 1. Demo Callback dengan setTimeout (terpisah dari alur pencarian utama)
function demoCallback() {
  return new Promise((resolve) => {
    console.log("--- Demo Callback (setTimeout) ---");
    console.log("1. Mulai antrean callback");

    setTimeout(() => {
      console.log("3. Callback dijalankan setelah timer 50ms selesai");
      resolve();
    }, 50);

    console.log("2. Baris sinkron dieksekusi lebih dulu sebelum callback");
  });
}

// 2. Demo Promise menangani resolve & reject dengan .then(), .catch(), .finally()
function buatPromiseContoh(berhasil) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (berhasil) {
        resolve("Promise resolve: koneksi mock siap.");
      } else {
        reject(new Error("Promise reject: simulasi kegagalan contoh."));
      }
    }, 40);
  });
}

function demoPromise() {
  console.log("--- Demo Promise (.then / .catch / .finally) ---");
  return buatPromiseContoh(true)
    .then((hasil) => {
      console.log(`[Resolve] ${hasil}`);
    })
    .catch((err) => {
      console.log(`[Catch] ${err.message}`);
    })
    .finally(() => {
      console.log("[Finally] Demo Promise sukses selesai.");
    })
    .then(() =>
      buatPromiseContoh(false)
        .then((hasil) => {
          console.log(`[Resolve] ${hasil}`);
        })
        .catch((err) => {
          console.log(`[Catch] ${err.message}`);
        })
        .finally(() => {
          console.log("[Finally] Demo Promise gagal tertangani.");
        })
    );
}

// Validasi argumen ID sebagai bilangan bulat positif sebelum request dikirim
function validasiIdPengguna(rawId) {
  if (rawId === undefined || rawId === null || String(rawId).trim() === "") {
    return { valid: false, pesan: "Input tidak valid: harap masukkan argumen ID (contoh: node pengguna.js 1)." };
  }

  const teks = String(rawId).trim();
  if (!/^\d+$/.test(teks)) {
    return { valid: false, pesan: `Input tidak valid: "${rawId}" harus berupa bilangan bulat positif.` };
  }

  const id = Number(teks);
  if (!Number.isSafeInteger(id) || id <= 0) {
    return { valid: false, pesan: `Input tidak valid: ID "${rawId}" harus lebih besar dari 0.` };
  }

  return { valid: true, id };
}

// 3. Alur Pencarian Utama dengan async/await, fetch, dan try/catch/finally
async function cariPengguna(rawId, { modeGagal = false, modeLive = false } = {}) {
  const hasilValidasi = validasiIdPengguna(rawId);
  if (!hasilValidasi.valid) {
    console.log(hasilValidasi.pesan);
    console.log("Pencarian selesai.");
    return;
  }

  const { id } = hasilValidasi;
  const url = `${BASE_ENDPOINT}/${id}`;
  console.log(`Memuat pengguna ${id}...`);

  try {
    const response = modeLive
      ? await fetch(url)
      : await mockFetch(url, { simulateNetworkError: modeGagal });

    if (!response.ok) {
      if (response.status === 404) {
        console.log("Pengguna tidak ditemukan.");
      } else {
        console.log(`Permintaan gagal dengan status HTTP ${response.status} (${response.statusText}).`);
      }
      return;
    }

    const data = await response.json();
    console.log(`Nama: ${data.name}`);
    console.log(`Email: ${data.email}`);
  } catch (error) {
    console.log(`Gangguan request: ${error.message}`);
  } finally {
    console.log("Pencarian selesai.");
  }
}

async function main() {
  const args = process.argv.slice(2);
  const rawId = args.find((arg) => !arg.startsWith("--"));
  const modeGagal = args.includes("--fail") || process.env.SIMULASI_GAGAL === "1";
  const modeLive = args.includes("--live");
  const jalankanDemo = args.includes("--demo");

  if (jalankanDemo) {
    await demoCallback();
    await demoPromise();
    console.log("--- Pencarian Pengguna (async/await) ---");
  }

  await cariPengguna(rawId, { modeGagal, modeLive });
}

main();
