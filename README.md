# Portfolio Website

Portfolio website pribadi untuk menampilkan project coding dan IT.

## 📋 Deskripsi

Website portfolio sederhana namun profesional yang dibangun dengan HTML, CSS, dan JavaScript vanilla. Dirancang untuk mudah dimodifikasi dan di-maintain.

## 🚀 Cara Menggunakan

### 1. Setup Lokal

```bash
# Clone repository (setelah upload ke GitHub)
git clone https://github.com/username/portfolio.git

# Masuk ke folder project
cd portfolio

# Buka dengan VS Code
code .
```

### 2. Preview Lokal

Ada beberapa cara untuk melihat website di browser:

**Opsi A: Langsung buka file**
- Klik kanan `index.html` → Open with → Browser pilihan Anda

**Opsi B: Live Server (Recommended)**
- Install extension "Live Server" di VS Code
- Klik kanan `index.html` → "Open with Live Server"
- Website akan auto-reload saat ada perubahan

### 3. Customisasi

**Ganti Informasi Pribadi:**
- Edit `index.html` → ganti "Nama Anda", deskripsi, dan link
- Edit bagian projects dengan project Anda sendiri

**Ganti Warna/Style:**
- Edit `css/style.css` → di bagian `:root` ada color variables
- Ganti nilai warna sesuai preferensi

**Tambah Project:**
- Copy paste salah satu `.project-card` di `index.html`
- Ganti konten (nama, deskripsi, image, link)

## 📁 Struktur Folder

```
portfolio/
├── index.html          # Halaman utama
├── css/
│   └── style.css       # Stylesheet
├── js/
│   └── script.js       # JavaScript untuk interaktivitas
├── images/             # Folder untuk gambar (buat manual)
│   ├── project1.jpg
│   ├── project2.jpg
│   └── ...
├── .gitignore          # File yang tidak di-track Git
└── README.md           # File ini
```

## 🎨 Fitur

- ✅ Responsive design (mobile-friendly)
- ✅ Smooth scrolling navigation
- ✅ Clean dan modern design
- ✅ Easy to customize
- ✅ SEO friendly
- ✅ Fast loading

## 🔧 Teknologi

- HTML5
- CSS3 (dengan CSS Variables)
- JavaScript (Vanilla)
- Git (untuk version control)

## 📝 Checklist Sebelum Deploy

- [ ] Ganti semua "Nama Anda" dengan nama asli
- [ ] Tambahkan foto/screenshot project ke folder `images/`
- [ ] Update link GitHub, LinkedIn, Email di section Contact
- [ ] Test semua link (pastikan tidak ada yang broken)
- [ ] Cek responsive di mobile (gunakan DevTools)
- [ ] Optimasi gambar (compress jika ukuran besar)
- [ ] Update meta description di `<head>`

## 🌐 Deploy ke Internet

### Opsi 1: GitHub Pages (Gratis)
1. Push code ke GitHub repository
2. Settings → Pages → Source: main branch
3. Website akan online di `username.github.io/portfolio`

### Opsi 2: Netlify (Gratis + Custom Domain)
1. Buat akun di netlify.com
2. Drag & drop folder project
3. Connect custom domain (jika punya)

### Opsi 3: Vercel (Gratis + Otomatis)
1. Buat akun di vercel.com
2. Import dari GitHub repository
3. Auto-deploy setiap kali push

## ⚙️ Custom Domain

Jika membeli domain:
1. Beli domain di Niagahoster, Rumahweb, atau Cloudflare
2. Di hosting (Netlify/Vercel), tambahkan custom domain
3. Update DNS records di domain provider
4. Tunggu propagasi (1-48 jam)

## 🔒 Keamanan

- ❌ **JANGAN** commit file .env atau credentials
- ❌ **JANGAN** upload API keys atau passwords
- ✅ Gunakan .gitignore untuk file sensitive
- ✅ Review code sebelum push ke public repo

## 📚 Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [GitHub Pages Docs](https://docs.github.com/pages)

## 📧 Support

Jika ada pertanyaan atau issue, buat issue di GitHub repository ini.

---

**Dibuat dengan ❤️ untuk portofolio IT**
