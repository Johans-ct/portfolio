# 🚀 Panduan Deploy Website ke Internet

Panduan lengkap dan aman untuk publish portfolio website Anda.

---

## 📋 Persiapan Sebelum Deploy

### ✅ Checklist Wajib:

- [ ] **Review seluruh konten**
  - Pastikan tidak ada typo
  - Semua informasi pribadi sudah benar
  - Link sosial media sudah update
  
- [ ] **Test di browser berbeda**
  - Chrome
  - Firefox
  - Edge
  - Safari (jika ada Mac)
  
- [ ] **Test responsive**
  - Buka DevTools (F12)
  - Toggle device toolbar (Ctrl+Shift+M)
  - Test di ukuran: Mobile, Tablet, Desktop
  
- [ ] **Optimasi gambar**
  - Compress semua gambar < 500KB
  - Gunakan format WebP jika memungkinkan
  
- [ ] **Validasi HTML/CSS**
  - Online validator: https://validator.w3.org/
  
- [ ] **Security check**
  - Tidak ada password/API key di code
  - .gitignore sudah di-setup
  - File .env tidak ter-commit

---

## 🎯 Opsi Hosting (Pilih Salah Satu)

### Opsi 1: GitHub Pages (Recommended untuk Pemula)

**Kelebihan:**
- ✅ Gratis selamanya
- ✅ Otomatis HTTPS
- ✅ Terintegrasi dengan Git
- ✅ Mudah update (tinggal push)

**Kekurangan:**
- ⚠️ Repository harus public (kecuali pakai Pro)
- ⚠️ URL default: `username.github.io/repository`

**Langkah-langkah:**

1. **Buat repository di GitHub**
   ```bash
   # Di terminal/command prompt, masuk ke folder project
   cd /path/to/portfolio
   
   # Inisialisasi Git (jika belum)
   git init
   
   # Tambahkan semua file
   git add .
   
   # Commit pertama
   git commit -m "Initial commit: Portfolio website"
   ```

2. **Push ke GitHub**
   - Buat repository baru di GitHub.com (jangan init dengan README)
   - Copy command yang diberikan, biasanya:
   ```bash
   git remote add origin https://github.com/username/portfolio.git
   git branch -M main
   git push -u origin main
   ```

3. **Aktifkan GitHub Pages**
   - Buka repository di GitHub
   - Settings → Pages
   - Source: pilih "main" branch
   - Folder: pilih "/ (root)"
   - Klik Save
   - Tunggu 2-5 menit
   - Website akan online di: `https://username.github.io/portfolio`

4. **Custom Domain (Optional)**
   - Beli domain (contoh: namakamu.com)
   - Di GitHub Pages settings, masukkan domain custom
   - Update DNS records di domain provider:
     ```
     Type: A
     Name: @
     Value: 185.199.108.153
     
     Type: A
     Name: @
     Value: 185.199.109.153
     
     Type: A
     Name: @
     Value: 185.199.110.153
     
     Type: A
     Name: @
     Value: 185.199.111.153
     
     Type: CNAME
     Name: www
     Value: username.github.io
     ```
   - Tunggu propagasi DNS (1-48 jam)

---

### Opsi 2: Netlify (Recommended untuk Fitur Lebih)

**Kelebihan:**
- ✅ Gratis tier sangat generous
- ✅ Deploy otomatis dari GitHub
- ✅ Custom domain gratis HTTPS
- ✅ Form handling bawaan
- ✅ Mudah rollback ke versi sebelumnya

**Langkah-langkah:**

1. **Daftar di Netlify**
   - Buka https://netlify.com
   - Sign up dengan GitHub account

2. **Deploy cara mudah (Drag & Drop)**
   - Klik "Add new site" → "Deploy manually"
   - Drag folder project Anda
   - Website langsung online!
   - URL random: `random-name-12345.netlify.app`

3. **Deploy otomatis (Recommended)**
   - Push code ke GitHub dulu (lihat Opsi 1, step 1-2)
   - Di Netlify: "Add new site" → "Import from Git"
   - Pilih repository
   - Build settings kosongkan (karena static HTML)
   - Klik "Deploy site"

4. **Custom Domain**
   - Di dashboard Netlify → Domain settings
   - Add custom domain
   - Ikuti instruksi DNS dari Netlify
   - HTTPS otomatis aktif!

---

### Opsi 3: Vercel (Mirip Netlify)

**Kelebihan:**
- ✅ Gratis dan unlimited
- ✅ Deploy otomatis
- ✅ Edge network (cepat global)
- ✅ Preview deployment setiap PR

**Langkah-langkah:**

1. Daftar di https://vercel.com
2. Import repository dari GitHub
3. Deploy otomatis setiap push
4. Setup custom domain di settings

---

## 🔒 Keamanan Deployment

### ⚠️ PENTING - Jangan Lakukan Ini:

❌ **JANGAN** commit file dengan password
❌ **JANGAN** upload API keys atau credentials
❌ **JANGAN** expose database connection strings
❌ **JANGAN** deploy dengan default admin passwords

### ✅ Praktik Aman:

✅ Review semua file sebelum commit
✅ Gunakan .gitignore
✅ Gunakan environment variables untuk secrets
✅ Enable HTTPS (otomatis di semua platform di atas)
✅ Regular backup repository

---

## 🐛 Troubleshooting

### Website tidak muncul setelah deploy?

1. **Clear browser cache**
   - Ctrl+F5 atau Ctrl+Shift+R

2. **Cek di Incognito/Private browsing**
   - Untuk memastikan bukan masalah cache

3. **Periksa console browser**
   - F12 → Console tab
   - Lihat error apa yang muncul

4. **File path salah**
   ```html
   <!-- SALAH -->
   <link rel="stylesheet" href="/css/style.css">
   
   <!-- BENAR (relative path) -->
   <link rel="stylesheet" href="css/style.css">
   ```

5. **Case sensitivity**
   - Linux server case-sensitive
   - `Style.css` ≠ `style.css`
   - Gunakan lowercase untuk nama file

### Gambar tidak muncul?

1. Periksa path gambar di HTML
2. Pastikan file ada di folder `images/`
3. Cek ukuran file (mungkin terlalu besar)

### CSS tidak load?

1. Periksa path di `<link>` tag
2. Periksa struktur folder
3. Clear cache browser

---

## 📊 Monitoring & Analytics

### Google Analytics (Optional)

Jika ingin track visitor:

1. Daftar Google Analytics
2. Dapatkan tracking code
3. Tambahkan di `<head>` sebelum `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🔄 Update Website

### Jika pakai GitHub Pages atau Netlify (auto deploy):

```bash
# Buat perubahan di code
# Lalu:
git add .
git commit -m "Update: deskripsi perubahan"
git push

# Website otomatis update dalam 1-5 menit
```

### Jika pakai drag & drop:

1. Edit file lokal
2. Drag & drop folder lagi ke Netlify
3. Versi baru langsung live

---

## 💰 Rekomendasi Domain

Jika mau beli domain custom:

**Registrar Murah & Terpercaya:**
- Cloudflare (~$10/tahun .com)
- Niagahoster (~Rp 150.000/tahun .com)
- Rumahweb (~Rp 200.000/tahun .com)
- Namecheap (~$10/tahun .com)

**Tips:**
- Pilih .com jika bisa (paling universal)
- Alternatif: .dev, .site, .tech (untuk IT portfolio)
- Gunakan nama yang mudah diingat
- Aktifkan WHOIS privacy

---

## 📝 Kesimpulan

**Untuk pemula, saya rekomendasikan:**

1. **Netlify Drag & Drop** (paling mudah, 5 menit online)
2. Atau **GitHub Pages** (belajar Git sekalian)

**Workflow ideal:**
```
Code di VS Code 
  ↓
Test lokal dengan Live Server
  ↓
Push ke GitHub
  ↓
Auto-deploy ke Netlify/Vercel
  ↓
Website online!
```

**Selamat! Website Anda akan segera online! 🎉**
