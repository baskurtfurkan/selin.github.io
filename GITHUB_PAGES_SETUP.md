# 🚀 GitHub Pages Kurulum Rehberi

Bu rehber, Gülçin Selin Uysal'ın web sitesini GitHub Pages üzerinde yayınlamak için adım adım talimatları içerir.

## 📋 Ön Gereksinimler

1. **GitHub Hesabı**: [GitHub.com](https://github.com) adresinden ücretsiz hesap oluşturun
2. **Git**: Bilgisayarınızda Git yüklü olmalı
3. **GitHub Desktop** (Opsiyonel): Daha kolay kullanım için

## 🎯 Adım Adım Kurulum

### Adım 1: GitHub Repository Oluşturun

1. [GitHub.com](https://github.com) adresine gidin ve giriş yapın
2. Sağ üst köşedeki "+" butonuna tıklayın
3. "New repository" seçin
4. Repository ayarları:
   - **Repository name**: `username.github.io` (username yerine GitHub kullanıcı adınızı yazın)
   - **Description**: "Gülçin Selin Uysal - Psikolojik Danışman Web Sitesi"
   - **Visibility**: Public ✅
   - **Initialize this repository with**: Hiçbirini seçmeyin
5. "Create repository" butonuna tıklayın

### Adım 2: Projeyi GitHub'a Yükleyin

#### Terminal Kullanarak:

```bash
# Proje klasörüne gidin
cd C:\Users\Admin\Desktop\pdr

# Git repository'sini başlatın
git init

# Tüm dosyaları ekleyin
git add .

# İlk commit'i yapın
git commit -m "Initial commit: Psikolojik danışman web sitesi"

# GitHub repository'sini remote olarak ekleyin
git remote add origin https://github.com/username/username.github.io.git

# Main branch'e push yapın
git branch -M main
git push -u origin main
```

#### GitHub Desktop Kullanarak:

1. [GitHub Desktop](https://desktop.github.com/) indirin ve yükleyin
2. GitHub Desktop'ı açın ve GitHub hesabınızla giriş yapın
3. "Clone a repository from the Internet" seçin
4. Az önce oluşturduğunuz repository'yi seçin
5. Local path olarak `C:\Users\Admin\Desktop\pdr` seçin
6. "Clone" butonuna tıklayın
7. Tüm dosyaları ekleyin ve "Commit to main" yapın
8. "Push origin" butonuna tıklayın

### Adım 3: GitHub Pages'i Aktifleştirin

1. GitHub repository sayfanızda "Settings" sekmesine gidin
2. Sol menüden "Pages" seçeneğini tıklayın
3. "Source" bölümünde:
   - "Deploy from a branch" seçin
   - Branch olarak "main" seçin
   - Folder olarak "/ (root)" seçin
4. "Save" butonuna tıklayın

### Adım 4: Site Yayınlandı! 🎉

Birkaç dakika sonra siteniz şu adreste yayınlanacak:
**https://username.github.io**

## 🔄 Güncellemeler

### Yeni Değişiklikler Yüklemek İçin:

#### Terminal Kullanarak:

```bash
# Değişiklikleri ekleyin
git add .

# Commit yapın
git commit -m "Güncelleme açıklaması"

# GitHub'a push yapın
git push origin main
```

#### GitHub Desktop Kullanarak:

1. Değişiklikleri yapın
2. GitHub Desktop'ta değişiklikleri görün
3. Commit mesajı yazın
4. "Commit to main" yapın
5. "Push origin" yapın

## 🌐 Admin Paneli Erişimi

Site yayınlandıktan sonra admin paneline şu adresten erişebilirsiniz:
**https://username.github.io/admin/login.html**

- **Kullanıcı Adı**: `admin`
- **Şifre**: `admin123`

## 📁 Dosya Yapısı

```
username.github.io/
├── index.html              # Ana sayfa
├── css/
│   └── styles.css          # CSS stilleri
├── js/
│   ├── main.js             # Ana sayfa JavaScript
│   ├── admin.js            # Admin panel JavaScript
│   ├── login.js            # Giriş sistemi
│   └── components.js       # Component loader
├── admin/
│   ├── index.html          # Admin paneli
│   └── login.html          # Admin giriş
├── data/
│   └── site-data.json      # Site verileri
├── components/             # HTML bileşenleri
│   ├── header.html
│   ├── navigation.html
│   ├── about.html
│   ├── services.html
│   ├── contact.html
│   └── footer.html
├── README.md
├── .gitignore
└── GITHUB_PAGES_SETUP.md
```

## ⚠️ Önemli Notlar

1. **Repository Adı**: `username.github.io` formatında olmalı
2. **Public Repository**: GitHub Pages için repository public olmalı
3. **Ana Dosya**: `index.html` kök dizinde olmalı
4. **Yollar**: Tüm dosya yolları doğru olmalı

## 🛠️ Sorun Giderme

### Site Yüklenmiyor:

- Repository'nin public olduğundan emin olun
- `index.html` dosyasının kök dizinde olduğunu kontrol edin
- GitHub Pages'in aktif olduğunu kontrol edin

### Admin Panel Çalışmıyor:

- JavaScript dosyalarının doğru yüklendiğini kontrol edin
- Tarayıcı konsolunda hata olup olmadığını kontrol edin

### Değişiklikler Görünmüyor:

- Birkaç dakika bekleyin (GitHub Pages güncellemeleri biraz zaman alabilir)
- Tarayıcı önbelleğini temizleyin (Ctrl+F5)

## 🎉 Başarı!

Artık siteniz GitHub Pages üzerinde yayınlanıyor! Müşteriniz admin panelinden içerikleri değiştirebilir ve değişiklikler kalıcı olarak saklanır.
