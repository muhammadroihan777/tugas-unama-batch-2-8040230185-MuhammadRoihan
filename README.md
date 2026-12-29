# Pengumpulan Praktik UNAMA Batch 2

- **Nama:** Muhammad Roihan
- **NIM:** 8040230185
- **Kelas:** Fullstack Developer

Dokumen ini merupakan ringkasan pengerjaan, cara menjalankan, hasil pengujian, serta tautan bukti untuk 14 tugas praktik UNAMA Batch 2.

## Daftar Materi

| Folder | Materi | Panduan | Bukti |
| --- | --- | --- | --- |
| `materi-01` | HTML dasar — Profil mahasiswa | [Buka README](materi-01/README.md) | [tampilan.png](materi-01/bukti/tampilan.png) |
| `materi-02` | HTML semantik dan form — Pendaftaran workshop | [Buka README](materi-02/README.md) | [tampilan.png](materi-02/bukti/tampilan.png) |
| `materi-03` | CSS dasar — Kartu profil mentor | [Buka README](materi-03/README.md) | [tampilan.png](materi-03/bukti/tampilan.png) |
| `materi-04` | CSS layout dan responsif — Galeri proyek responsif | [Buka README](materi-04/README.md) | [tampilan.png](materi-04/bukti/tampilan.png) |
| `materi-05` | Tailwind CSS dasar — Katalog kelas | [Buka README](materi-05/README.md) | [tampilan.png](materi-05/bukti/tampilan.png) |
| `materi-06` | Tailwind CSS lanjutan — Form terang/gelap | [Buka README](materi-06/README.md) | [tampilan.png](materi-06/bukti/tampilan.png) |
| `materi-07` | JavaScript dasar — Kasir kantin | [Buka README](materi-07/README.md) | [output.txt](materi-07/bukti/output.txt) |
| `materi-08` | Function, scope, hoisting, closure, dan this — Penghitung tiket | [Buka README](materi-08/README.md) | [output.txt](materi-08/bukti/output.txt) |
| `materi-09` | Prototype dan OOP — Peminjaman buku | [Buka README](materi-09/README.md) | [output.txt](materi-09/bukti/output.txt) |
| `materi-10` | JavaScript asynchronous — Pencarian pengguna | [Buka README](materi-10/README.md) | [output.txt](materi-10/bukti/output.txt) |
| `materi-11` | DOM dan event — Checklist workshop | [Buka README](materi-11/README.md) | [tampilan.png](materi-11/bukti/tampilan.png) |
| `materi-12` | React dasar dan lifecycle — Panel sesi belajar | [Buka README](materi-12/README.md) | [tampilan.png](materi-12/bukti/tampilan.png) |
| `materi-13` | React hooks dan rendering — Pengelola tugas | [Buka README](materi-13/README.md) | [tampilan.png](materi-13/bukti/tampilan.png) |
| `materi-14` | React pengelolaan data dan state — Buku kontak | [Buka README](materi-14/README.md) | [tampilan.png](materi-14/bukti/tampilan.png) |

## Struktur Proyek

```text
tugas-unama-batch-2-8040230185-MuhammadRoihan/
├── README.md
├── .gitignore
├── materi-01/        # HTML — Profil mahasiswa
├── materi-02/        # HTML — Pendaftaran workshop
├── materi-03/        # CSS — Kartu profil mentor
├── materi-04/        # CSS — Galeri proyek responsif
├── materi-05/        # Tailwind — Katalog kelas
├── materi-06/        # Tailwind — Form terang/gelap
├── materi-07/        # JavaScript — Kasir kantin
├── materi-08/        # JavaScript — Penghitung tiket
├── materi-09/        # JavaScript — Peminjaman buku
├── materi-10/        # JavaScript — Pencarian pengguna
├── materi-11/        # DOM — Checklist workshop
├── materi-12/        # React — Panel sesi belajar
├── materi-13/        # React — Pengelola tugas
└── materi-14/        # React — Buku kontak
```

---

## Materi 01 — Profil Mahasiswa

**Cara menjalankan:**
Buka `materi-01/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Membuka halaman profil dan memeriksa struktur HTML (`h1`, `h2`, `ul`, `ol`, `strong`, `em`, gambar lokal `assets/foto.jpg`) | Tampil 1 `<h1>` ("Muhammad Roihan"), 4 `<h2>`, daftar keterampilan (`<ul>`), 3 target belajar berurutan (`<ol>`), serta foto profil lokal `assets/foto.jpg` dimuat normal (`200 OK`, `220×220 px`) dengan atribut `alt` deskriptif dan 0 error Console. |
| Klik tautan internal "Menuju Kontak" (`#kontak`) dan periksa tautan eksternal portofolio | URL berubah menjadi berakhiran `#kontak` dan halaman melompat ke bagian Kontak; tautan eksternal portofolio mengarah ke `https://github.com` dengan `target="_blank"`. |

[Bukti tampilan](materi-01/bukti/tampilan.png)

---

## Materi 02 — Pendaftaran Workshop Kampus

**Cara menjalankan:**
Buka `materi-02/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Submit form dengan email tidak valid (`andi@`) lalu dengan checkbox persetujuan tidak dicentang | Validasi bawaan HTML5 menahan submit pada kedua kondisi; URL tetap di `index.html` dan pesan validasi browser tampil pada field terkait. |
| Submit form dengan data valid serta menguji tabel jadwal dan kontrol pemutar audio & video | Data valid mengarah ke `terima-kasih.html` dengan parameter GET dan judul "Terima kasih sudah mendaftar."; tabel menampilkan 3 sesi (09.00 HTML, 10.00 CSS, 11.00 Praktik), serta audio (`salam-workshop.wav`) dan video (`intro-workshop.mp4`, durasi 3 detik) dapat diputar dan dijeda tanpa error Console. |

[Bukti tampilan](materi-02/bukti/tampilan.png)

---

## Materi 03 — Kartu Profil Mentor

**Cara menjalankan:**
Buka `materi-03/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Menggulir konten bio panjang (5 paragraf) di dalam `.mentor-bio` (`height: 170px; overflow: auto`) | Area bio dapat digulir vertikal dengan mulus dan kembali ke posisi atas tanpa memengaruhi tata letak kartu maupun tombol tindakan. |
| Memeriksa `box-sizing: border-box`, posisi label "Mentor", dan tampilan responsif pada lebar 375 px | Kartu (`width: 100%`) tetap berada di dalam kontainer `.page-wrapper`, label "Mentor" (`position: absolute`) melekat di pojok kanan atas kartu pada desktop (1280 px) maupun mobile (375 px) tanpa scroll horizontal, tautan Flexbox "Profil" & "Hubungi" terbaca jelas, dan 0 error Console. |

[Bukti tampilan](materi-03/bukti/tampilan.png)

---

## Materi 04 — Galeri Proyek Responsif

**Cara menjalankan:**
Buka `materi-04/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Mengubah lebar viewport ke 375 px (mobile), 768 px (tablet), dan 1280 px (desktop) | Keenam kartu proyek tersusun otomatis menjadi 1 kolom (375 px), 2 kolom (768 px), dan 3 kolom (1280 px) tanpa scroll horizontal; seluruh 6 gambar dimuat normal (`200 OK`) dengan rasio seragam 16:10 (`aspect-ratio: 16 / 10; height: auto; object-fit: cover`). |
| Menguji fokus keyboard (`Tab`) dan interaksi hover pada kartu proyek | Penekanan `Tab` menampilkan outline fokus kontras (`3px solid #f59e0b`) pada tautan navigasi dan "Lihat Detail"; hover kartu menjalankan transisi elevasi (`translateY(-6px)`) dan animasi masuk `@keyframes` berjalan mulus dengan 0 error Console. |

[Bukti tampilan](materi-04/bukti/tampilan.png)

---

## Materi 05 — Katalog Kelas (Tailwind CSS Dasar)

**Cara menjalankan:**
Masuk ke folder `materi-05`, jalankan `npm ci` lalu `npm start`. Setelah `src/output.css` terbentuk, buka `materi-05/src/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Build dengan `npm ci` & `npm start` lalu uji responsif 6 kartu kelas pada 375 px (mobile), 768 px (tablet `sm`), dan 1280 px (desktop `lg`) | `npm ci` dan `npm start` membentuk `src/output.css` (`23,6 KB`, Tailwind v4.3.5) tanpa error. Keenam kartu kelas (`HTML Dasar`, `CSS Dasar`, `Tailwind`, `JavaScript`, `DOM`, `React`) tampil rapi dalam 1 kolom (375 px), 2 kolom (768 px), dan 3 kolom (1280 px) tanpa scroll horizontal dan 0 error Console. |
| Klik tautan `Daftar Kelas` pada kartu menuju bagian informasi pendaftaran (`#info-pendaftaran`) | URL berubah menjadi berakhiran `#info-pendaftaran` dan browser menggulir ke bagian "Informasi Pendaftaran Kelas" dengan benar. |

[Bukti tampilan](materi-05/bukti/tampilan.png)

---

## Materi 06 — Form Pendaftaran Terang/Gelap (Tailwind CSS Lanjutan)

**Cara menjalankan:**
Masuk ke folder `materi-06`, jalankan `npm ci` lalu `npm start`. Setelah `src/output.css` terbentuk, buka `materi-06/src/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Uji tampilan mode terang awal dan perpindahan ke mode gelap melalui tombol pengalih (`class="dark"` pada `<html>`) | `npm ci` dan `npm start` membentuk `src/output.css` (`33,0 KB`, termasuk `@tailwindcss/forms`, token `@theme`, dan `@custom-variant dark`). Mode terang dan mode gelap sama-sama terbaca jelas pada latar, kartu, label, serta seluruh kontrol form dengan 0 error Console. |
| Uji fokus keyboard (`Tab`), pilihan kelas `React` (Penuh / `disabled`), validasi email salah (`andi@`), dan submit data valid | Penekanan `Tab` menampilkan ring fokus biru jelas; opsi `React (Penuh)` berstatus `disabled` dan tidak dapat dipilih; input `andi@` memicu gaya `invalid:` merah beserta pesan bantuan error dan menahan submit; data valid menampilkan banner konfirmasi simulasi pendaftaran. |

[Bukti tampilan](materi-06/bukti/tampilan.png)

---

## Materi 07 — Kasir Kantin

**Cara menjalankan:**
Masuk ke folder `materi-07` dan jalankan `node kasir.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Pembeli anggota dan nonanggota dengan keranjang contoh (`Roti` `"2"` + `Susu` `"1"`, subtotal Rp55.000) | Anggota mendapat diskon 10% (`Rp5.500`) dengan total akhir `Rp49.500`; nonanggota tanpa diskon (`Rp0`) dengan total `Rp55.000`. |
| Penghapusan `Susu` memakai `splice` serta pengujian input kuantitas tidak valid (`""`, `"abc"`, `0`, `-1`, `1.5`) | Setelah `Susu` dihapus, subtotal dan total menjadi `Rp40.000` tanpa diskon; seluruh 5 input kuantitas tidak valid ditolak sebelum perhitungan. |

[Bukti output](materi-07/bukti/output.txt)

---

## Materi 08 — Penghitung Tiket Workshop

**Cara menjalankan:**
Masuk ke folder `materi-08` dan jalankan `node tiket.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Membuat Sesi A (kuota 5) dan Sesi B (kuota 3), memesan 2 tiket A, lalu mencoba memesan 4 tiket A | Setelah pesan 2 tiket A, sisa Sesi A = `3` dan sisa Sesi B tetap `3` (closure independen, nama sesi terbaca lewat `this`); pemesanan 4 tiket A ditolak dan sisa Sesi A tetap `3`. |
| Memesan jumlah tidak valid (`0`, `1.5`, `-2`) dan menjalankan demo hoisting function declaration vs function expression `const` | Pemesanan `0`, `1.5`, dan `-2` ditolak dengan sisa tetap `3`; pada demo hoisting, function declaration berhasil dipanggil sebelum definisi sedangkan function expression `const` memicu `ReferenceError` yang tertangani rapi. |

[Bukti output](materi-08/bukti/output.txt)

---

## Materi 09 — Peminjaman Buku

**Cara menjalankan:**
Masuk ke folder `materi-09` dan jalankan `node perpustakaan.js`.

| Skenario uji | Hasil aktual |
| --- | --- |
| Validasi static method kode buku (`BK-001` vs `ABC`), override durasi pinjam `BukuFisik` & `BukuDigital`, serta cek prototype | `Buku.validasiKode("BK-001")` bernilai `true`, `"ABC"` bernilai `false` dan ditolak konstruktor; ringkasan polimorfik menampilkan `BukuFisik` maksimal 7 hari dan `BukuDigital` maksimal 3 hari; perbandingan method dua instance `BukuFisik` melalui prototype bernilai `true`. |
| Alur pengembalian buku tersedia, peminjaman ganda, lalu pengembalian dan peminjaman ulang | Pengembalian `BK-001` saat belum dipinjam ditolak; peminjaman pertama sukses, peminjaman kedua ditolak (`BK-001 sudah dipinjam.`); setelah dikembalikan, `BK-001` dapat dipinjam kembali dengan sukses. |

[Bukti output](materi-09/bukti/output.txt)

---

## Materi 10 — Pencarian Pengguna

**Cara menjalankan:**
Gunakan Node.js 18+, masuk ke folder `materi-10`, lalu jalankan:
- `node pengguna.js 1` (pencarian pengguna ID 1 dengan `mock-fetch.js`)
- `node pengguna.js 1 --demo` (menjalankan demo callback `setTimeout` dan demo Promise `.then()/.catch()/.finally()` terpisah diikuti pencarian utama `async/await`)

**Langkah mengulang kondisi fetch berhasil dan gagal:**
- **Fetch berhasil (200 OK):** Jalankan `node pengguna.js 1` (atau `node pengguna.js 1 --demo`) untuk memuat data pengguna ID 1 (`Andi Pratama`, `andi@example.com`) dan mencetak `Pencarian selesai.` dari blok `finally`.
- **Fetch gagal — pengguna tidak ditemukan (404):** Jalankan `node pengguna.js 9999` agar `mock-fetch.js` mengembalikan respons `ok: false, status: 404` dan menampilkan `Pengguna tidak ditemukan.` diikuti `Pencarian selesai.`.
- **Fetch gagal — gangguan jaringan (mock reject):** Jalankan `node pengguna.js 1 --fail` (atau set environment `SIMULASI_GAGAL=1` sebelum menjalankan `node pengguna.js 1`) agar `mock-fetch.js` me-reject Promise; error tertangkap di blok `catch` (`Gangguan request: ...`) dan `Pencarian selesai.` tetap dicetak dari `finally`.
- **Validasi input tidak valid (sebelum fetch):** Jalankan `node pengguna.js abc` untuk melihat penolakan argumen sebelum request dikirim.

| Skenario uji | Hasil aktual |
| --- | --- |
| Fetch berhasil (`node pengguna.js 1` dan `node pengguna.js 1 --demo`) | Menampilkan urutan demo callback (`1 -> 2 -> 3`) dan demo Promise (`[Resolve]`, `[Catch]`, `[Finally]`), lalu pencarian ID 1 menampilkan `Nama: Andi Pratama`, `Email: andi@example.com`, dan `Pencarian selesai.`. |
| Fetch gagal 404 (`node pengguna.js 9999`), input salah (`node pengguna.js abc`), dan gangguan jaringan (`node pengguna.js 1 --fail`) | ID `9999` menampilkan `Pengguna tidak ditemukan.`; input `abc` ditolak sebelum fetch (`Input tidak valid...`); mode `--fail` tertangani di `catch` (`Gangguan request: Gagal terhubung ke server pengguna...`); seluruh skenario tetap diakhiri `Pencarian selesai.` tanpa crash. |

[Bukti output](materi-10/bukti/output.txt)

---

## Materi 11 — Checklist Persiapan Workshop

**Cara menjalankan:**
Buka `materi-11/index.html` di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Kondisi awal, validasi submit spasi kosong (`"   "`), dan penghapusan seluruh item | Saat dimuat tampil `0 item aktif` dan pesan daftar kosong; submit spasi ditolak dengan pesan error dan jumlah tetap `0`; setelah semua item dihapus, pesan daftar kosong muncul kembali dengan 0 error Console. |
| Menambah `"Siapkan laptop"` dan `"Cek proyektor"`, menandai selesai lalu mengaktifkan kembali | Jumlah aktif naik ke `2 item aktif`, berubah menjadi `1 item aktif` saat `"Siapkan laptop"` ditandai selesai (`aria-pressed="true"`, class `is-done`, label tombol `Aktifkan`), lalu kembali ke `2 item aktif` (`aria-pressed="false"`) saat diaktifkan kembali. |

[Bukti tampilan](materi-11/bukti/tampilan.png)

---

## Materi 12 — Panel Sesi Belajar

**Cara menjalankan:**
Masuk ke folder `materi-12`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang ditampilkan Vite di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Muat awal (`GreetingBanner` class component, 2 `MentorCard` dengan variasi `className`/`style`, dan timer `00:00`), lalu uji tombol `Mulai`, `Jeda`, dan `Reset` | Tampil salam `"Halo, peserta!"`, dua kartu mentor berbeda (`Dinda Putri` & `Andi Pratama`), dan `00:00` berhenti. Klik `Mulai` menonaktifkan tombol `Mulai` (via rest props `CustomButton`) dan menaikkan timer ~1 detik/detik; `Jeda` membekukan angka (`00:03`); `Reset` mengembalikan ke `00:00` berhenti dengan 0 error Console. |
| Klik `Sembunyikan` saat timer sedang berjalan, tunggu >1 detik, lalu klik `Tampilkan` kembali | Komponen `SessionTimer` dilepas (cleanup `useEffect` membersihkan interval) dan pesan tersembunyi tampil; saat `Tampilkan` diklik kembali, timer dimulai ulang dari `00:00` dalam keadaan berhenti. |

[Bukti tampilan](materi-12/bukti/tampilan.png)

---

## Materi 13 — Panel Pengelola Tugas Belajar

**Cara menjalankan:**
Masuk ke folder `materi-13`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang ditampilkan Vite di browser.

| Skenario uji | Hasil aktual |
| --- | --- |
| Kondisi daftar kosong awal, validasi input spasi (`"   "`), tambah tugas manual (cek fokus `useRef`), dan klik `"Tambah 3 contoh"` | Awal tampil pesan `"Belum ada tugas belajar..."` (`Total: 0`); submit spasi menampilkan pesan error; menambah `"Belajar React Hooks"` langsung mengembalikan fokus ke `#task-title-input`; 1 klik `"Tambah 3 contoh"` (3× functional updater) menambah tepat 3 tugas baru ber-ID unik sehingga `Total: 4` dan tugas awal tetap ada. |
| Pencarian case-insensitive (`DOM` vs `dom`), kondisi hasil pencarian kosong (`tidakada999`), dan ubah status satu baris (`TaskItem` `memo` + `useCallback`) | Kata kunci `"DOM"` dan `"dom"` sama-sama menampilkan `"Filter menampilkan 1 hasil."` (`Latihan DOM`); pencarian `"tidakada999"` menampilkan `"Tidak ada tugas yang cocok."`; klik `"Selesai"` pada `"Latihan DOM"` hanya mengubah status baris tersebut (`aria-pressed="true"`, `Selesai: 1`) dengan 0 error Console. |

[Bukti tampilan](materi-13/bukti/tampilan.png)

---

## Materi 14 — Buku Kontak Interaktif

**Cara menjalankan:**
Masuk ke folder `materi-14`, jalankan `npm ci` lalu `npm run dev`. Buka alamat lokal yang ditampilkan Vite di browser.

**Langkah mengulang kondisi fetch berhasil dan gagal:**
- **Fetch berhasil (daftar berisi data):** Buka alamat lokal Vite secara normal (default memuat fixture lokal `public/contacts.json` via `/contacts.json`), atau klik tombol chip **`Normal`** pada header. Daftar 3 kontak awal (`Andi Pratama`, `Dinda Putri`, `Budi Santoso`) tampil setelah state loading.
- **Fetch berhasil (daftar kosong):** Klik tombol chip **`Kosong`** pada header (memuat fixture lokal `public/contacts-empty.json` berisi `[]`), buka URL dengan `?source=empty`, atau ubah sementara isi `public/contacts.json` menjadi `[]` lalu muat ulang halaman; tampilan `"Belum ada kontak."` (`0 kontak`) muncul.
- **Fetch gagal & coba lagi (retry):** Klik tombol chip **`Simulasi gagal`** pada header (meminta `/contacts-tidak-ada.json` yang gagal validasi JSON/status) atau buka URL dengan `?source=error`, atau blokir request `/contacts.json` melalui tab Network DevTools lalu muat ulang halaman. Pesan **`"Gagal memuat kontak."`** beserta tombol **`Coba lagi`** tampil; klik **`Coba lagi`** untuk mengulang request (atau klik **`Muat Fixture Normal`** / buka blokir DevTools lalu klik **`Coba lagi`**) hingga daftar kontak termuat kembali.

| Skenario uji | Hasil aktual |
| --- | --- |
| Fetch berhasil (`/contacts.json`), fetch gagal (`Simulasi gagal` + klik `Coba lagi` + pulih ke `Normal`), dan fetch daftar kosong (`Kosong` / `[]`) | Fixture normal memuat 3 kontak (`ct-1`, `ct-2`, `ct-3`); `Simulasi gagal` menampilkan alert `"Gagal memuat kontak."` dan tombol `Coba lagi` berfungsi mengulang fetch serta pulih saat kembali ke fixture normal; fixture `Kosong` menampilkan `"Belum ada kontak."` (`0 kontak`). |
| Validasi form invalid (kosong & email `andi@`), tambah + edit tanpa ubah ID, hapus semua hingga kosong, dan pengalih tema `ThemeContext` | Submit kosong & email `andi@` menampilkan pesan validasi tanpa menambah data; tambah `"Rina Sari"` (`ct-100`) lalu edit menjadi `"Rina Kartika"` menjaga jumlah tetap `4 kontak` dengan ID tetap `ct-100`; menghapus seluruh kontak memunculkan `"Belum ada kontak."`; tombol `"Mode gelap"` mengubah tema pada `Header` dan `ContactList` bersamaan tanpa error Console. |

[Bukti tampilan](materi-14/bukti/tampilan.png)
