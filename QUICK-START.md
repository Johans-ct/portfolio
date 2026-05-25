# 🚀 QUICK START GUIDE - Portfolio Website

## 📦 Yang Anda Dapatkan

✅ Website portfolio lengkap dan siap pakai
✅ Responsive design (mobile, tablet, desktop)
✅ Clean code dengan komentar lengkap
✅ Dokumentasi detail
✅ Panduan deploy ke internet

---

## ⚡ Langkah Cepat (5 Menit)

### 1️⃣ Download & Extract
- Download semua file
- Extract ke folder `portfolio/` di komputer Anda

### 2️⃣ Edit Konten Anda
Buka dengan VS Code, edit file ini:

**`index.html`** - Ganti:
- Nama Anda (cari "Nama Anda")
- Deskripsi pribadi
- Link email, GitHub, LinkedIn
- Informasi project

**`css/style.css`** (Optional):
- Baris 12-17: Ganti warna jika mau
- Lihat komentar untuk panduan

### 3️⃣ Tambah Screenshot Project
- Buat folder `images/` (sudah ada)
- Tambahkan screenshot project: `project1.jpg`, `project2.jpg`, dll
- Atau pakai placeholder dulu (lihat `images/README.md`)

### 4️⃣ Preview Lokal

**Cara A - Langsung buka:**
- Double click `index.html`
- Buka di browser

**Cara B - Live Server (Recommended):**
- Install extension "Live Server" di VS Code
- Klik kanan `index.html` → "Open with Live Server"
- Website auto-reload saat ada perubahan

### 5️⃣ Deploy ke Internet
Baca file `DEPLOY.md` untuk panduan lengkap.

**Pilihan Tercepat:**
1. Buka https://netlify.com
2. Sign up (gratis)
3. Drag & drop folder `portfolio/`
4. Website langsung online! 🎉

---

## 📁 Struktur File

```
portfolio/
├── index.html              # Halaman utama
├── css/
│   └── style.css          # Styling
├── js/
│   ├── script.js          # Interaktivitas
│   └── projects-data.js   # Data project (optional)
├── images/                # Folder gambar
│   └── README.md         # Panduan gambar
├── .gitignore            # File yang diabaikan Git
├── README.md             # Dokumentasi lengkap
├── DEPLOY.md             # Panduan deploy
└── QUICK-START.md        # File ini
```

---

## 🎨 Customisasi Warna

Edit `css/style.css` baris 12-17:

```css
:root {
    --primary-color: #2563eb;     /* Warna utama (biru) */
    --secondary-color: #1e40af;   /* Warna sekunder */
    --accent-color: #60a5fa;      /* Warna aksen */
    --text-dark: #1f2937;         /* Teks gelap */
    --text-light: #6b7280;        /* Teks abu-abu */
}
```

**Ganti kode warna sesuai preferensi:**
- Gunakan color picker online: https://htmlcolorcodes.com/

---

## 📝 Checklist Sebelum Online

- [ ] Ganti semua "Nama Anda" dengan nama asli
- [ ] Update email di section Contact
- [ ] Tambahkan link GitHub profile
- [ ] Tambahkan link LinkedIn (jika ada)
- [ ] Upload screenshot project ke folder `images/`
- [ ] Test responsive (F12 → Toggle device toolbar)
- [ ] Periksa semua link tidak broken
- [ ] Compress gambar jika ukuran > 500KB

---

## 🆘 Butuh Bantuan?

### File tidak load?
- Periksa struktur folder (harus sama dengan di atas)
- Periksa path di HTML (`css/style.css` bukan `/css/style.css`)

### Gambar tidak muncul?
- Pastikan file ada di folder `images/`
- Nama file harus sama persis (case-sensitive)
- Coba pakai placeholder dulu

### Website terlihat berantakan?
- Clear cache browser (Ctrl+Shift+Del)
- Buka di Incognito/Private mode
- Cek Console browser (F12) untuk error

---

## 📚 Dokumentasi Lengkap

- `README.md` - Dokumentasi teknis lengkap
- `DEPLOY.md` - Panduan deploy detail
- `images/README.md` - Panduan gambar
- Komentar di code - Penjelasan setiap section

---

## 🎓 Tips untuk Pemula

1. **Jangan takut eksperimen**
   - Edit warna, teks, layout
   - Kalau rusak, tinggal download lagi

2. **Test sering**
   - Setiap kali edit, refresh browser
   - Gunakan Live Server untuk auto-reload

3. **Commit sering (jika pakai Git)**
   ```bash
   git add .
   git commit -m "Update: deskripsi perubahan"
   ```

4. **Belajar bertahap**
   - Hari 1-2: Edit konten
   - Hari 3-4: Customisasi warna/style
   - Hari 5-7: Deploy online

---

## 🚀 Next Steps

Setelah website online:

1. **Share portfolio Anda**
   - Tambahkan ke CV
   - Share di LinkedIn
   - Gunakan untuk apply pekerjaan

2. **Update berkala**
   - Tambahkan project baru
   - Update skill
   - Perbaiki konten

3. **Learn more**
   - HTML & CSS: https://www.w3schools.com/
   - JavaScript: https://javascript.info/
   - Web development: https://developer.mozilla.org/

---

**Selamat membangun portfolio Anda! 🎉**

Ada pertanyaan? Review kembali dokumentasi atau google keyword:
- "HTML CSS tutorial"
- "Deploy website to Netlify"
- "GitHub Pages guide"
