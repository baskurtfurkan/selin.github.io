# Gülçin Selin Uysal - Psikolojik Danışman Web Sitesi

Bu proje, psikolojik danışman Gülçin Selin Uysal'ın kişisel web sitesidir. Proje düzenli bir şekilde modüler yapıda organize edilmiştir.

## 🌐 GitHub Pages Yayınlama

### Adım 1: GitHub Repository Oluşturun

1. [GitHub.com](https://github.com) adresine gidin
2. "New repository" butonuna tıklayın
3. Repository adını `username.github.io` olarak belirleyin (username yerine GitHub kullanıcı adınızı yazın)
4. Repository'yi "Public" olarak ayarlayın
5. "Create repository" butonuna tıklayın

### Adım 2: Projeyi GitHub'a Yükleyin

```bash
# Proje klasörüne gidin
cd pdr

# Git repository'sini başlatın
git init

# Tüm dosyaları ekleyin
git add .

# İlk commit'i yapın
git commit -m "Initial commit"

# GitHub repository'sini remote olarak ekleyin
git remote add origin https://github.com/username/username.github.io.git

# Main branch'e push yapın
git branch -M main
git push -u origin main
```

### Adım 3: GitHub Pages'i Aktifleştirin

1. GitHub repository sayfanızda "Settings" sekmesine gidin
2. Sol menüden "Pages" seçeneğini tıklayın
3. "Source" bölümünde "Deploy from a branch" seçin
4. Branch olarak "main" seçin
5. "Save" butonuna tıklayın

### Adım 4: Site Yayınlandı!

Birkaç dakika sonra siteniz şu adreste yayınlanacak:
**https://username.github.io**

## 📁 Proje Yapısı

```
pdr/
├── frontend/
│   ├── index.html          # Ana HTML dosyası
│   ├── css/
│   │   └── styles.css      # Özel CSS stilleri
│   ├── js/
│   │   ├── main.js         # Ana sayfa JavaScript
│   │   ├── admin.js        # Admin panel JavaScript
│   │   └── login.js        # Giriş sistemi
│   ├── admin/
│   │   ├── index.html      # Admin paneli
│   │   └── login.html      # Admin giriş sayfası
│   ├── components/         # HTML bileşenleri
│   │   ├── header.html
│   │   ├── navigation.html
│   │   ├── about.html
│   │   ├── services.html
│   │   ├── contact.html
│   │   └── footer.html
│   └── data/
│       └── site-data.json  # Site verileri
└── README.md              # Bu dosya
```

## 🎨 Özellikler

- **Responsive Tasarım**: Tüm cihazlarda uyumlu
- **Modern UI**: Tailwind CSS ile modern görünüm
- **Admin Panel**: İçerik yönetimi için admin paneli
- **Dinamik İçerik**: JSON dosyasından veri yükleme
- **GitHub Pages**: Ücretsiz hosting

## 🚀 Kullanım

### Yerel Geliştirme

```bash
cd frontend
python -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresine gidin.

### Admin Paneli

- **URL**: `http://localhost:8000/admin/login.html`
- **Kullanıcı Adı**: `admin`
- **Şifre**: `admin123`

## 📝 Dosya Açıklamaları

### Ana Dosyalar

- **`index.html`**: Ana HTML dosyası, tüm bileşenleri içerir
- **`css/styles.css`**: Özel CSS stilleri ve animasyonlar
- **`js/main.js`**: JavaScript fonksiyonları (form işlemleri, smooth scrolling)
- **`data/site-data.json`**: Site verileri (profil, hizmetler, iletişim)

### Bileşenler

- **`components/header.html`**: Site başlığı ve ana tanıtım
- **`components/navigation.html`**: Navigasyon menüsü
- **`components/about.html`**: Hakkımda bölümü
- **`components/services.html`**: Hizmetler bölümü
- **`components/contact.html`**: İletişim bilgileri ve formu
- **`components/footer.html`**: Site alt bilgisi

### Admin Sistemi

- **`admin/index.html`**: Admin paneli ana sayfası
- **`admin/login.html`**: Admin giriş sayfası
- **`js/admin.js`**: Admin paneli fonksiyonları
- **`js/login.js`**: Giriş sistemi

## 🛠️ Teknolojiler

- **HTML5**: Semantik yapı
- **CSS3**: Modern stiller ve animasyonlar
- **JavaScript**: Etkileşimli özellikler
- **Tailwind CSS**: Utility-first CSS framework
- **Google Fonts**: Inter font ailesi
- **GitHub Pages**: Ücretsiz hosting

## 📧 İletişim

Site içindeki iletişim formu demo amaçlıdır. Gerçek e-posta gönderimi için backend entegrasyonu gereklidir.

## 🔄 Güncellemeler

Proje modüler yapıda organize edildiği için:

- CSS değişiklikleri: `css/styles.css`
- JavaScript değişiklikleri: `js/main.js`
- İçerik değişiklikleri: `data/site-data.json`
- Admin paneli: `admin/` klasörü

## 📄 Lisans

Bu proje kişisel kullanım için oluşturulmuştur.
