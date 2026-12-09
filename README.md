# Manajemen Menteri Cafe — GitHub Pages + PWA (V70)

Repository ini siap di-upload apa adanya. Tampilan = Index Apps Script V69 yang digabung jadi satu `index.html`;
data tetap dari Google Sheets lewat web app Apps Script.

## Isi
| File | Fungsi |
|---|---|
| `index.html` | Aplikasi lengkap (beranda, kalender, POS, absen, reservasi, stok) |
| `config.js` | **URL web app Apps Script** — satu-satunya yang perlu diisi |
| `.nojekyll` | Supaya GitHub Pages menyajikan file apa adanya |
| `manifest.json` | Data aplikasi PWA (nama, ikon, warna) agar bisa di-*install* di HP/PC |
| `sw.js` | Service worker: cache file statis saja; data Apps Script **tidak** di-cache |
| `icons/` | Ikon aplikasi (boleh diganti logo sendiri, nama & ukuran file sama) |

## Cara pasang
1. Apps Script sudah **V69** (ada `doPost` di `00_Main.js`) → Deploy → **New version**
   (*Execute as: Me*, *Who has access: Anyone*). Salin **Web app URL** (`.../exec`).
2. Isi URL itu di `config.js`.
3. GitHub → **New repository** (mis. `menteri-cafe`, Public) → **Add file → Upload files** → seret SEMUA isi folder ini
   (termasuk `.nojekyll`; di Windows/Mac aktifkan tampilan file tersembunyi) → **Commit changes**.
4. **Settings → Pages** → Source: *Deploy from a branch* → Branch `main` / `(root)` → **Save**.
5. 1–2 menit kemudian buka `https://NAMA-AKUN.github.io/menteri-cafe/`.

## Link khusus
- QR meja: `.../?mode=order&table=A1`
- Absen PIN: `.../?mode=attendance`
- Reservasi publik: `.../?mode=reservation`

## Jika tampilan di Apps Script berubah
`index.html` perlu dibangun ulang dari file HTML terbaru (skrip `build_github.py` ada di zip kode utama, folder `github/`).
`config.js` tidak perlu diubah selama URL deploy tetap sama.

## Install sebagai aplikasi (PWA)
- **Android (Chrome):** buka alamat GitHub Pages → menu ⋮ → **Install app / Tambahkan ke layar utama**.
- **iPhone (Safari):** tombol Bagikan → **Tambah ke Layar Utama**.
- **PC (Chrome/Edge):** ikon install di ujung kanan kolom alamat.

Setiap upload `index.html` baru, ubah `CACHE_VERSION` di `sw.js` (mis. `menteri-v70-2`) agar HP langsung memakai versi terbaru.
