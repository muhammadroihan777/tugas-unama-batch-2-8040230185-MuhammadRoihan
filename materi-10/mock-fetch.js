"use strict";

// Data dummy pengguna untuk simulasi endpoint API pengguna
const DATA_PENGGUNA = [
  { id: 1, name: "Andi Pratama", email: "andi@example.com" },
  { id: 2, name: "Siti Rahma", email: "siti@example.com" },
  { id: 3, name: "Budi Santoso", email: "budi@example.com" },
  { id: 4, name: "Dinda Putri", email: "dinda@example.com" },
  { id: 5, name: "Muhammad Roihan", email: "roihan@example.com" },
];

/**
 * Mock fetch yang meniru perilaku Fetch API standar (status 200, 404, dan reject jaringan).
 */
function mockFetch(url, options = {}) {
  const { simulateNetworkError = false, delayMs = 80 } = options;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (simulateNetworkError) {
        reject(new Error("Gagal terhubung ke server pengguna (simulasi jaringan offline)."));
        return;
      }

      const match = String(url).match(/\/users\/(\d+)$/);
      if (!match) {
        resolve({
          ok: false,
          status: 400,
          statusText: "Bad Request",
          async json() {
            return { message: "Endpoint tidak valid." };
          },
        });
        return;
      }

      const id = Number(match[1]);
      const user = DATA_PENGGUNA.find((item) => item.id === id);

      if (!user) {
        resolve({
          ok: false,
          status: 404,
          statusText: "Not Found",
          async json() {
            return { message: "Pengguna tidak ditemukan." };
          },
        });
        return;
      }

      resolve({
        ok: true,
        status: 200,
        statusText: "OK",
        async json() {
          return { ...user };
        },
      });
    }, delayMs);
  });
}

module.exports = { mockFetch, DATA_PENGGUNA };
