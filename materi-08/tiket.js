"use strict";

// Function expression untuk validasi jumlah tiket (bilangan bulat positif)
const validasiJumlahTiket = function (jumlah) {
  return typeof jumlah === "number" && Number.isInteger(jumlah) && jumlah > 0;
};

// Arrow function untuk memformat ringkasan keluaran sesi
const formatRingkasan = (namaSesi, pesan, sisa) => `${namaSesi} — ${pesan} Sisa ${sisa}.`;

// Function declaration untuk membuat sesi dengan kuota tersimpan dalam closure
function buatSesiWorkshop(namaSesi, kuotaAwal) {
  // Variabel kuota berada di scope lokal fungsi (diakses lewat closure)
  let sisaKuota = kuotaAwal;

  return {
    nama: namaSesi,

    // Method biasa agar `this` merujuk ke object sesi saat dipanggil
    pesan(jumlah) {
      if (!validasiJumlahTiket(jumlah)) {
        return formatRingkasan(
          this.nama,
          `Pemesanan ${jumlah} tiket ditolak (harus bilangan bulat positif).`,
          sisaKuota
        );
      }

      if (jumlah > sisaKuota) {
        return formatRingkasan(
          this.nama,
          `Pemesanan ${jumlah} tiket ditolak.`,
          sisaKuota
        );
      }

      sisaKuota -= jumlah;
      return formatRingkasan(this.nama, `${jumlah} tiket dipesan.`, sisaKuota);
    },

    lihatSisa() {
      return `${this.nama} — Sisa ${sisaKuota}.`;
    },
  };
}

// Demo hoisting terpisah: function declaration vs function expression dengan const
function jalankanDemoHoisting() {
  let hasilDeclaration = "";
  let hasilExpression = "";

  // 1. Memanggil function declaration sebelum definisinya -> berhasil di-hoist
  hasilDeclaration = pesanDariDeclaration();

  // 2. Memanggil function expression dalam const sebelum deklarasi -> ReferenceError (TDZ)
  try {
    pesanDariExpression();
  } catch (error) {
    hasilExpression = error.name;
  }

  function pesanDariDeclaration() {
    return "declaration berhasil";
  }

  const pesanDariExpression = function () {
    return "expression berhasil";
  };

  // Menggunakan ekspresi setelah deklarasi agar tidak dianggap tidak terpakai
  void pesanDariExpression;

  return `Hoisting — ${hasilDeclaration}; expression menghasilkan ${hasilExpression}.`;
}

// === Eksekusi Skenario Uji ===
const sesiA = buatSesiWorkshop("Sesi A", 5);
const sesiB = buatSesiWorkshop("Sesi B", 3);

// Skenario 1: Pesan 2 tiket Sesi A, pastikan kuota Sesi B independen
console.log(sesiA.pesan(2));
console.log(sesiB.lihatSisa());

// Skenario 2: Pesan 4 tiket Sesi A saat sisa 3 -> ditolak, sisa tetap 3
console.log(sesiA.pesan(4));

// Skenario 3: Pesan jumlah tidak valid (0, 1.5, -2) -> ditolak
console.log(sesiA.pesan(0));
console.log(sesiA.pesan(1.5));
console.log(sesiA.pesan(-2));

// Skenario 4: Demo hoisting function declaration vs function expression const
console.log(jalankanDemoHoisting());
