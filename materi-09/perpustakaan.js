"use strict";

class Buku {
  // Private field untuk status peminjaman
  #dipinjam = false;

  constructor(kode, judul) {
    if (!Buku.validasiKode(kode)) {
      throw new Error(`Kode buku "${kode}" tidak valid (harus berformat BK-001).`);
    }
    this.kode = kode;
    this.judul = judul;
  }

  // Static method untuk validasi format kode buku BK-001
  static validasiKode(kode) {
    return typeof kode === "string" && /^BK-\d{3}$/.test(kode);
  }

  // Private method untuk validasi perubahan status pinjam
  #validasiPerubahanStatus(akanDipinjam) {
    if (akanDipinjam && this.#dipinjam) {
      return { ok: false, pesan: `${this.kode} sudah dipinjam.` };
    }
    if (!akanDipinjam && !this.#dipinjam) {
      return { ok: false, pesan: `${this.kode} belum dipinjam, pengembalian ditolak.` };
    }
    return { ok: true };
  }

  pinjam() {
    const cek = this.#validasiPerubahanStatus(true);
    if (!cek.ok) {
      return cek.pesan;
    }
    this.#dipinjam = true;
    return `${this.kode} berhasil dipinjam.`;
  }

  kembalikan() {
    const cek = this.#validasiPerubahanStatus(false);
    if (!cek.ok) {
      return cek.pesan;
    }
    this.#dipinjam = false;
    return `${this.kode} berhasil dikembalikan.`;
  }

  get sedangDipinjam() {
    return this.#dipinjam;
  }

  jenis() {
    return "Umum";
  }

  batasPinjamHari() {
    return 5;
  }

  ringkasan() {
    return `${this.kode} · ${this.judul} · ${this.jenis()} · Maksimal ${this.batasPinjamHari()} hari`;
  }
}

class BukuFisik extends Buku {
  jenis() {
    return "Fisik";
  }

  batasPinjamHari() {
    return 7;
  }
}

class BukuDigital extends Buku {
  jenis() {
    return "Digital";
  }

  batasPinjamHari() {
    return 3;
  }
}

// === Eksekusi Skenario Uji ===

// Skenario 1: Validasi kode lewat static method (BK-001 valid, ABC ditolak)
console.log("=== 1. Validasi Kode Buku (Static Method) ===");
console.log(`Validasi BK-001: ${Buku.validasiKode("BK-001")}`);
console.log(`Validasi ABC: ${Buku.validasiKode("ABC")}`);
try {
  new BukuFisik("ABC", "Buku Kode Salah");
} catch (error) {
  console.log(`Penolakan kode invalid: ${error.message}`);
}

// Polimorfisme: tampilkan ringkasan kedua jenis buku dari satu array
console.log("\n=== 2. Daftar Koleksi Buku (Override & Polimorfisme) ===");
const bukuFisik1 = new BukuFisik("BK-001", "Dasar HTML");
const bukuDigital1 = new BukuDigital("BK-002", "Dasar JavaScript");
const bukuFisik2 = new BukuFisik("BK-003", "Panduan CSS Layout");

const koleksiBuku = [bukuFisik1, bukuDigital1, bukuFisik2];
for (const buku of koleksiBuku) {
  console.log(buku.ringkasan());
}

// Skenario 2, 3, 4: Pengembalian sebelum dipinjam, pinjam ganda, kembalikan lalu pinjam lagi
console.log("\n=== 3. Alur Peminjaman dan Pengembalian ===");
console.log(bukuFisik1.kembalikan()); // ditolak: belum dipinjam
console.log(bukuFisik1.pinjam());     // sukses
console.log(bukuFisik1.pinjam());     // ditolak: sudah dipinjam
console.log(bukuFisik1.kembalikan()); // sukses
console.log(bukuFisik1.pinjam());     // sukses: bisa dipinjam lagi

// Skenario 5: Pembuktian berbagi referensi method publik lewat prototype
console.log("\n=== 4. Pemeriksaan Prototype ===");
const berbagiMethodPinjam = bukuFisik1.pinjam === bukuFisik2.pinjam;
const prototypeSama = Object.getPrototypeOf(bukuFisik1) === BukuFisik.prototype;
console.log(`Method publik dibagi lewat prototype: ${berbagiMethodPinjam}.`);
console.log(`Prototype instance merujuk BukuFisik.prototype: ${prototypeSama}.`);
