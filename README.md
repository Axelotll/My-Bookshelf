# 📚 My Bookshelf

Halo, selamat datang di **My Bookshelf**! 👋

Ini rak buku digital pribadimu di desktop Windows. Lagi mengincar buku baru? Tulis judulnya atau nama penulisnya, aplikasinya akan mencarikan bukunya lengkap dengan foto sampul dan penjelasan sekilasnya, lalu menyimpannya jadi panel cantik di rakmu. Sudah selesai membaca? Tandai saja. Ada kutipan yang kata-katanya bagus banget? Simpan di catatan pribadi bukunya, lengkap dengan halaman dan barisnya, biar tidak hilang ditelan waktu.

Sederhana, hangat, dan dibuat untuk menemani kebiasaan membacamu. ☕

---

## ✨ Fitur

- 🔍 **Cari buku gampang banget** — satu kolom pencarian, hasil dibagi dua: berdasarkan **judul** (kiri) dan berdasarkan **penulis** (kanan), masing-masing bisa di-scroll sendiri-sendiri.
- 🖼️ **Cover otomatis** — sampul dicarikan dari katalog Open Library dan Google Books. Kalau bukunya benar-benar tidak punya cover, tampil buku kecil bermata ×_× yang lucu, dan kamu bisa **upload cover sendiri**.
- 👆 **Klik panel untuk info** — penjelasan sekilas, penerbit, tahun, halaman, bahasa, dan ISBN. Panel hasil pencarian juga bisa diklik sebelum masuk rak.
- ✅ **Tandai sudah dibaca** — saring rakmu jadi *Semua* atau *Sudah dibaca*.
- 📝 **Catatan pribadi** — simpan kutipan favorit per buku, dengan kolom **Halaman** dan **Baris** terpisah, plus tanggal kamu menyimpannya.
- 🌙 **Mode terang & gelap** — broken white yang soft untuk siang, navy kebiruan yang adem untuk malam. Geser saklar matahari/bulannya!
- 🌐 **Bahasa Indonesia / English** — ganti kapan saja lewat saklar ID/EN.
- 💬 **Kutipan puitis** — di bawah kolom pencarian ada kutipan bertema kekuasaan, cinta, keberanian, kebebasan, mimpi, dan hidup yang berganti tiap 5 menit. Klik nama penulis dan bukunya untuk melihat info buku sumbernya.
- 💾 **Export / Import** — seluruh rakmu (buku, cover, status baca, catatan + tanggalnya, bahasa, tema) bisa diexport jadi satu file JSON. Pindah device? Tinggal import. Import bersifat menambah saja: buku yang sudah ada tidak akan diganggu.
- ⚡ **Instan** — buku langsung masuk rak begitu tombol ditekan; cover besar dan penjelasan sekilasnya menyusul di latar belakang.

## ⬇️ Cara install

1. Buka halaman **[Releases](../../releases)** di repo ini.
2. Unduh installer terbaru: `My-Bookshelf-Setup-x.y.z.exe`.
3. Jalankan installer-nya — sekali klik, langsung terpasang dan aplikasinya terbuka. Selesai! 🎉

> Catatan kecil: karena aplikasi ini belum ditandatangani sertifikat berbayar, Windows SmartScreen mungkin menampilkan peringatan "Windows protected your PC". Klik **More info → Run anyway** untuk melanjutkan. Itu normal untuk aplikasi indie seperti ini.

## 🔄 Auto-update

Kamu tidak perlu repot cek versi baru. Setiap aplikasi dibuka, My Bookshelf akan mengecek halaman Release repo ini. Kalau ada versi lebih baru, update-nya diunduh otomatis di latar belakang, lalu kamu ditawari restart untuk memasangnya — tanpa wizard instalasi lagi, update terpasang senyap di latar belakang. Sekali install, seterusnya beres sendiri. ✨

## 🗂️ Datamu, milikmu

Semua data tersimpan lokal di komputermu (folder data aplikasi), tidak ada akun, tidak ada pelacakan, tidak ada telemetri. Mau backup atau pindah komputer? Pakai tombol **Export** di dalam aplikasi.

## 🛠️ Untuk yang penasaran (pengembangan)

Aplikasi ini dibangun dengan [Electron](https://www.electronjs.org/), [electron-builder](https://www.electron.build/), dan [electron-updater](https://www.electron.build/auto-update). Data buku dari [Open Library](https://openlibrary.org/) dan [Google Books](https://books.google.com/).

```bash
npm install
npm start          # jalankan untuk pengembangan
npm run dist       # buat installer Windows lokal
```

### Merilis versi baru

1. Naikkan `version` di `package.json` (mis. `1.0.0` → `1.0.1`).
2. Commit dan push, lalu buat tag versi dan push tag-nya:
   ```bash
   git tag v1.0.1
   git push origin v1.0.1
   ```
   Atau jalankan workflow **Build & Release (Windows)** secara manual dari tab Actions — tag akan dibuatkan otomatis dari versi di `package.json`.
3. GitHub Actions akan membangun installer Windows dan menerbitkannya ke Release. Aplikasi pengguna akan mengupdate dirinya sendiri. 🚀

## 💌 Feedback & kontribusi

Punya ide fitur, menemukan bug, atau sekadar mau bilang halo? Buka [Issue](../../issues) di repo ini, semua masukan diterima dengan senang hati. Pull request juga dipersilakan!

## 📄 Lisensi

[MIT](LICENSE) — bebas dipakai, diubah, dan dibagikan. Selamat membaca! 📖

---

## 🇬🇧 English summary

**My Bookshelf** is a friendly Windows desktop app for your book wishlist and reading life. Search by title or author (two independently scrollable result columns), see covers fetched automatically from Open Library / Google Books, click any panel for a summary and details, mark books as read, and save personal quote notes with separate page & line fields. It has a soft broken-white light theme, a calming navy dark theme, an ID/EN language switch, rotating themed quotes, and full JSON export/import (additive merge — existing books are never touched). Data stays local; no accounts, no telemetry.

**Install:** download `My-Bookshelf-Setup-x.y.z.exe` from [Releases](../../releases) and run it — one click, it installs and opens (SmartScreen may warn because the app is unsigned — *More info → Run anyway*). **Auto-update:** the app checks this repo's Releases on launch, downloads new versions in the background, and offers a restart to install them silently (no installer wizard). **Release a new version:** bump `version` in `package.json`, push a `v*` tag (or run the workflow manually), and GitHub Actions builds and publishes the Windows installer. MIT licensed — feedback and PRs welcome!
