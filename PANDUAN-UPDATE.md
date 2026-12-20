# Kirim update FiELD-bD tanpa kirim ulang APK

Cara kerjanya:

1. Kamu mengubah isi folder `www` (game, foto, dan sebagainya) lalu push ke GitHub.
2. GitHub Actions membungkus `www` jadi zip dan menaruhnya di GitHub Pages bersama `update.json`.
3. Saat app dibuka, HP mengecek `update.json`. Kalau ada versi baru, update diunduh (sekitar 2 MB):
   - kalau pemain masih di intro atau menu, update langsung dipasang (app reload sekejap);
   - kalau sedang main, update dipasang saat app dibuka berikutnya.

> **Batasannya:** yang bisa dikirim lewat update hanya isi folder `www`.
> Perubahan "native" tetap butuh APK baru. Contohnya: izin Android, plugin Capacitor baru, ikon app, `AndroidManifest.xml`, isi folder `android`.

---

## A. Persiapan (sekali saja)

### 1. Pasang Git
Unduh dari https://git-scm.com/download/win lalu install (semua pilihan default saja).
Buka PowerShell **baru**, lalu atur nama dan email (dipakai sebagai nama penulis commit):
```powershell
git config --global user.name "Nama Kamu"
git config --global user.email "email-github-kamu@contoh.com"
```

### 2. Buat repo di GitHub
1. Login ke https://github.com, klik **+** → **New repository**.
2. Nama repo: `field-bd`, pilih **Public**.
   GitHub Pages gratis hanya untuk repo public. Isi repo bisa dilihat orang, termasuk config Firebase.
   Itu wajar untuk app web, karena keamanan datanya diatur oleh Rules Firebase.
3. **Jangan** centang "Add a README". Klik **Create repository**.

### 3. Aktifkan GitHub Pages
Di repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### 4. Upload proyek pertama kali
Dari folder proyek (`E:\Project\field-bd`):
```powershell
cd E:\Project\field-bd
git init -b main
git add .
git commit -m "Versi awal FiELD-bD"
git remote add origin https://github.com/USERNAME/field-bd.git
git push -u origin main
```
Ganti `USERNAME` dengan username GitHub kamu. Saat push pertama akan muncul jendela login GitHub, login saja.

### 5. Cek update pertama terbit
Buka tab **Actions** di repo. Workflow **Kirim update game** harus centang hijau (sekitar 1 menit).
Lalu buka `https://USERNAME.github.io/field-bd/update.json`. Isinya kira-kira `{"versi":1,"url":"..."}`.

### 6. APK terakhir yang perlu dibagikan
`www/versi.js` di APK harus tahu alamat update kamu. Isi `UPDATE_URL`:
```js
window.UPDATE_URL = "https://USERNAME.github.io/field-bd/update.json";
```
Lalu build APK sekali lagi dan bagikan. **Ini APK terakhir yang perlu dikirim ulang**
(selama tidak ada perubahan native).

---

## B. Setiap kali mau kirim update

```powershell
cd E:\Project\field-bd
git add .
git commit -m "Tulis singkat apa yang diubah"
git push
```
Selesai. Sekitar 1 menit kemudian update terbit. HP pemain mengambilnya saat app dibuka.

- Lihat progresnya di tab **Actions**. Kalau merah, klik untuk melihat error-nya.
- Mau menerbitkan ulang tanpa perubahan? Buka **Actions → Kirim update game → Run workflow**.

## C. Kalau update bermasalah
- **Game rusak setelah update:** plugin otomatis kembali ke versi sebelumnya
  kalau game gagal start dalam 15 detik.
- **Mau membatalkan update:** kembalikan perubahan di `www`, lalu commit dan push lagi.
  Versinya naik, jadi HP akan mengunduh isi yang lama itu sebagai "versi baru".
- **Pemain memasang APK baru:** bundle unduhan direset ke isi APK, lalu dicek ulang ke GitHub.
  Karena itu, selalu push `www` ke GitHub sebelum membagikan APK baru, supaya isinya sama.
