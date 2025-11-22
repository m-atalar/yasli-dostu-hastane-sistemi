# Yaşlı Dostu Hastane Sistemi / Elderly-Friendly Hospital Management System

[🇹🇷 Türkçe](#tr) | [🇬🇧 English](#en)

---

## 🇹🇷 Türkçe <a name="tr"></a>

### 📋 Proje Hakkında

Yaşlı vatandaşlarımız için özel olarak tasarlanmış, kolay kullanımlı tam kapsamlı bir hastane yönetim sistemidir. Büyük yazı tipleri, yüksek kontrast renk düzeni ve basit navigasyon ile erişilebilirliği ön planda tutar.

### ✨ Özellikler

- 🔐 **Basit Giriş Sistemi** - TC Kimlik No ve şifre ile kolay giriş
- 📅 **Randevu Yönetimi** - Doktor ve bölüm seçimi ile randevu oluşturma
- 💊 **Reçete Görüntüleme** - Mevcut reçetelerin listesini görüntüleme
- 🔬 **Tahlil Sonuçları** - Laboratuvar sonuçlarını görüntüleme
- ♿ **Erişilebilir Tasarım** - Büyük yazılar ve yüksek kontrast
- 📱 **Responsive Tasarım** - Tüm cihazlarda sorunsuz çalışma

### 🛠️ Teknolojiler

**Backend:**
- Node.js & Express.js
- SQLite3 Veritabanı
- CORS & Body-Parser

**Frontend:**
- React 19
- Vite
- Tailwind CSS v4
- React Router DOM
- Cypress (Test)

### 📦 Kurulum

#### Gereksinimler
- Node.js (v18 veya üzeri)
- npm veya yarn

#### Backend Kurulumu
```bash
cd backend
npm install
npm start
```

Backend varsayılan olarak `http://localhost:3000` adresinde çalışacaktır.

#### Frontend Kurulumu
```bash
cd frontend
npm install
npm run dev
```

Frontend varsayılan olarak `http://localhost:5173` adresinde çalışacaktır.

### 🚀 Kullanım

1. Backend ve Frontend'i yukarıdaki adımlarla başlatın
2. Tarayıcınızda `http://localhost:5173` adresine gidin
3. Test kullanıcısı ile giriş yapın:
   - **TC Kimlik No:** 12345678901
   - **Şifre:** password123
4. Ana menüden istediğiniz işlemi seçin

### 📁 Proje Yapısı

```
yasli-dostu-hastane-sistemi/
├── backend/
│   ├── server.js           # Express server
│   ├── database.js         # Veritabanı yapılandırması
│   ├── hospital.db         # SQLite veritabanı
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React bileşenleri
│   │   ├── pages/          # Sayfa bileşenleri
│   │   └── App.jsx         # Ana uygulama
│   ├── public/
│   ├── cypress/            # Test dosyaları
│   └── package.json
└── README.md
```

### 🎥 Demo

Proje tanıtım videosu: `promo_video_v3.mp4`

### 🧪 Test

Cypress ile otomatik testler eklenmiştir:

```bash
cd frontend
npx cypress open
```

### 👨‍💻 Geliştirici

Bu proje, Google Antigravity kullanılarak geliştirilmiştir.

### 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

---

## 🇬🇧 English <a name="en"></a>

### 📋 About The Project

A full-stack hospital management system specifically designed for elderly citizens, featuring easy-to-use interfaces with large fonts, high contrast color schemes, and simple navigation for maximum accessibility.

### ✨ Features

- 🔐 **Simple Login System** - Easy authentication with TC ID Number and password
- 📅 **Appointment Management** - Book appointments with doctor and department selection
- 💊 **Prescription Viewing** - View list of current prescriptions
- 🔬 **Lab Results** - Access laboratory test results
- ♿ **Accessible Design** - Large text and high contrast colors
- 📱 **Responsive Design** - Works seamlessly across all devices

### 🛠️ Tech Stack

**Backend:**
- Node.js & Express.js
- SQLite3 Database
- CORS & Body-Parser

**Frontend:**
- React 19
- Vite
- Tailwind CSS v4
- React Router DOM
- Cypress (Testing)

### 📦 Installation

#### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

#### Backend Setup
```bash
cd backend
npm install
npm start
```

The backend will run on `http://localhost:3000` by default.

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` by default.

### 🚀 Usage

1. Start both Backend and Frontend using the steps above
2. Open `http://localhost:5173` in your browser
3. Login with the test user:
   - **TC ID Number:** 12345678901
   - **Password:** password123
4. Select desired operation from the main menu

### 📁 Project Structure

```
yasli-dostu-hastane-sistemi/
├── backend/
│   ├── server.js           # Express server
│   ├── database.js         # Database configuration
│   ├── hospital.db         # SQLite database
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   └── App.jsx         # Main application
│   ├── public/
│   ├── cypress/            # Test files
│   └── package.json
└── README.md
```

### 🎥 Demo

Project promotional video: `promo_video_v3.mp4`

### 🧪 Testing

Automated tests with Cypress are included:

```bash
cd frontend
npx cypress open
```

### 👨‍💻 Developer

This project was developed using Google Antigravity.

### 📄 License

This project was developed for educational purposes.

---

### 🌟 Key Design Principles

- **Large Typography** - Minimum 18px font size for better readability
- **High Contrast** - Enhanced color contrast ratios for visual clarity
- **Simple Navigation** - Intuitive menu structure with clear labels
- **Minimal Cognitive Load** - Streamlined user flows with fewer steps
- **Error Prevention** - Clear validation and user-friendly error messages

### 📸 Screenshots

Login page, dashboard, appointment booking, and results viewing interfaces are designed with elderly users in mind.

---

Made with ❤️ for our elderly citizens
