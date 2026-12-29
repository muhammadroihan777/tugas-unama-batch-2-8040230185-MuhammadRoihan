"use strict";

// Seleksi elemen DOM menggunakan querySelector
const formEl = document.querySelector("#checklist-form");
const inputEl = document.querySelector("#item-input");
const errorEl = document.querySelector("#form-error");
const activeCounterEl = document.querySelector("#active-counter");
const totalCounterEl = document.querySelector("#total-counter");
const emptyMessageEl = document.querySelector("#empty-message");
const listEl = document.querySelector("#checklist-list");

function tampilkanError(pesan) {
  errorEl.textContent = pesan;
  errorEl.hidden = false;
}

function sembunyikanError() {
  errorEl.textContent = "";
  errorEl.hidden = true;
}

// Perbarui penghitung item aktif dan pesan daftar kosong setiap ada perubahan DOM
function perbaruiStatusDaftar() {
  const semuaItem = listEl.querySelectorAll(".checklist-item");
  const itemSelesai = listEl.querySelectorAll(".checklist-item.is-done");
  const jumlahTotal = semuaItem.length;
  const jumlahAktif = jumlahTotal - itemSelesai.length;

  activeCounterEl.textContent = `${jumlahAktif} item aktif`;
  totalCounterEl.textContent = `Total: ${jumlahTotal} item`;
  emptyMessageEl.hidden = jumlahTotal > 0;
}

// Buat elemen item checklist baru secara dinamis menggunakan createElement & textContent
function buatElemenItem(judul) {
  const li = document.createElement("li");
  li.className = "checklist-item";

  const contentWrap = document.createElement("div");
  contentWrap.className = "item-content";

  const marker = document.createElement("span");
  marker.className = "item-marker";
  marker.setAttribute("aria-hidden", "true");
  marker.textContent = "○";

  const titleSpan = document.createElement("span");
  titleSpan.className = "item-title";
  titleSpan.textContent = judul;

  contentWrap.appendChild(marker);
  contentWrap.appendChild(titleSpan);

  const actionsWrap = document.createElement("div");
  actionsWrap.className = "item-actions";

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "btn-toggle";
  toggleBtn.dataset.action = "toggle";
  toggleBtn.setAttribute("aria-pressed", "false");
  toggleBtn.textContent = "Selesai";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-delete";
  deleteBtn.dataset.action = "delete";
  deleteBtn.textContent = "Hapus";

  actionsWrap.appendChild(toggleBtn);
  actionsWrap.appendChild(deleteBtn);

  li.appendChild(contentWrap);
  li.appendChild(actionsWrap);

  return li;
}

// Event submit form: cegah reload, trim input, tolak judul kosong
formEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const judul = inputEl.value.trim();
  if (judul === "") {
    tampilkanError("Judul item tidak boleh kosong atau hanya berisi spasi.");
    inputEl.focus();
    return;
  }

  sembunyikanError();
  const itemBaru = buatElemenItem(judul);
  listEl.appendChild(itemBaru);

  inputEl.value = "";
  inputEl.focus();
  perbaruiStatusDaftar();
});

// Hilangkan pesan error saat pengguna mulai mengetik ulang
inputEl.addEventListener("input", () => {
  if (!errorEl.hidden && inputEl.value.trim() !== "") {
    sembunyikanError();
  }
});

// Event delegation pada daftar untuk tombol ubah status (toggle) dan hapus (delete)
listEl.addEventListener("click", (event) => {
  const tombol = event.target.closest("button[data-action]");
  if (!tombol) return;

  const itemEl = tombol.closest(".checklist-item");
  if (!itemEl) return;

  const aksi = tombol.dataset.action;

  if (aksi === "toggle") {
    const selesai = itemEl.classList.toggle("is-done");
    const markerEl = itemEl.querySelector(".item-marker");

    tombol.setAttribute("aria-pressed", String(selesai));
    tombol.textContent = selesai ? "Aktifkan" : "Selesai";
    if (markerEl) {
      markerEl.textContent = selesai ? "✓" : "○";
    }
    perbaruiStatusDaftar();
  } else if (aksi === "delete") {
    itemEl.remove();
    perbaruiStatusDaftar();
  }
});

// Inisialisasi status awal saat halaman dimuat
perbaruiStatusDaftar();
