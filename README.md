# 💎 RENT MEDUSA - Lüks Qadın Geyimi Kirayə Platforması

Premium, tam funksional qadın geyimi kirayə veb-saytı - AI Chatbot, Admin Panel və Python Backend ilə.

## 🌟 Xüsusiyyətlər

### 🎨 Frontend (Lüks Dizayn)
- ✅ Modern, qaranlıq tema ilə lüks dizayn
- ✅ Tam Azərbaycan dilində interfeys
- ✅ Responsive dizayn (mobil və desktop)
- ✅ Animasiyalı UI elementlər
- ✅ 6 əsas səhifə:
  - Ana səhifə (Hero section, xüsusiyyətlər)
  - Kataloq (Filterlər, sıralama)
  - Məhsul detalları (Qaleriya, təqvim)
  - Rezervasiya
  - Haqqımızda
  - Əlaqə

### 🤖 AI Chatbot
- ✅ Real-time AI köməkçi
- ✅ Ağıllı cavablar (məhsul, qiymət, rezervasiya haqqında)
- ✅ Azərbaycan dilində ünsiyyət
- ✅ Danışıqlar admin paneldə saxlanılır

### 👥 İstifadəçi Sistemi
- ✅ Qeydiyyat və giriş
- ✅ İstifadəçi profili
- ✅ Rezervasiya tarixçəsi

### 📦 Məhsul Sistemi
- ✅ Kateqoriya üzrə filterlər
- ✅ Qiymət aralığı filteri
- ✅ Mövcudluq statusu
- ✅ Şəkil qaleriyası
- ✅ Ölçü seçimi
- ✅ Kirayə təqvimi

### 📅 Rezervasiya Sistemi
- ✅ Tarix seçimi
- ✅ Avtomatik qiymət hesablama
- ✅ Eyni tarixdə dublikat rezervasiyanın qarşısının alınması
- ✅ Depozit hesablama (50%)
- ✅ Email bildirişi

### 📧 Əlaqə Sistemi
- ✅ Əlaqə formu
- ✅ Email göndərmə (EmailJS və ya Flask-Mail)
- ✅ Admin paneldə mesajlar

### 🔐 Admin Panel
- ✅ **Login:** username: `admin`, password: `1234`
- ✅ Dashboard (statistika)
- ✅ Məhsul idarəetməsi (əlavə et, redaktə et, sil)
- ✅ Rezervasiya idarəetməsi (status dəyişikliyi)
- ✅ Chat idarəetməsi (bütün danışıqları gör)
- ✅ Mesajlar
- ✅ İstifadəçilər

### 🐍 Python Backend
- ✅ Flask REST API
- ✅ Email göndərmə (Flask-Mail)
- ✅ JSON məlumat saxlama
- ✅ CORS dəstəyi

## 🚀 Quraşdırma

### 1️⃣ Frontend (Sadə Üsul)

Sadəcə `index.html` faylını brauzerə açın. Bütün funksiyalar LocalStorage ilə işləyir.

```bash
# Hərhansı web server ilə
python -m http.server 8000
# və ya
npx serve
```

Brauzerdə açın: `http://localhost:8000`

### 2️⃣ Backend Quraşdırması (Opsional - Email üçün)

```bash
# 1. Python virtual environment yarat
python -m venv venv

# 2. Aktiv et
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# 3. Dependencies quraşdır
pip install -r requirements.txt

# 4. Email konfiqurasiyası
# .env faylı yarat:
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# 5. Serveri başlat
python backend.py
```

Backend: `http://localhost:5000`

## 📁 Fayl Strukturu

```
rent-medusa/
├── index.html              # Ana səhifə
├── catalog.html            # Kataloq
├── product.html            # Məhsul detalları
├── booking.html            # Rezervasiya
├── about.html              # Haqqımızda
├── contact.html            # Əlaqə
├── admin-login.html        # Admin girişi
├── admin-panel.html        # Admin paneli
├── style.css               # Bütün stillər (2269 sətir)
├── app.js                  # Bütün JavaScript (1500+ sətir)
├── backend.py              # Python Flask backend
└── requirements.txt        # Python paketləri
```

## 🎯 İstifadə Təlimatı

### İstifadəçi üçün:

1. **Qeydiyyat:** Sağ yuxarı küncdən "Qeydiyyat" düyməsinə basın
2. **Geyim seç:** Kataloqa baxın və bəyəndiyiniz geyimi seçin
3. **Rezervasiya:** "Kirayə Et" düyməsinə basıb tarix seçin
4. **Təsdiqlə:** Formu doldurun və təsdiqləyin
5. **AI Kömək:** Sağ aşağı küncdəki chat ikonuna basıb sual verin

### Admin üçün:

1. `/admin-login.html` səhifəsinə gedin
2. **Username:** `admin`, **Password:** `1234`
3. Admin paneldən:
   - Yeni məhsul əlavə edin
   - Rezervasiyaları idarə edin
   - İstifadəçi mesajlarını oxuyun
   - Chat danışıqlarını görün

## 🎨 Dizayn Detalları

- **Rənglər:**
  - Əsas: Qızılı (#d4af37)
  - Arxa fon: Qara (#0a0a0a)
  - Aksentlər: Gümüşü (#c0c0c0)

- **Şriftlər:**
  - Display: Cormorant Garamond (serif)
  - Body: Montserrat (sans-serif)

- **Komponenlər:**
  - Animasiyalı kartlar
  - Hover effektləri
  - Modal pəncərələr
  - Responsive grid sistemləri

## 🤖 AI Chatbot Xüsusiyyətləri

Chatbot aşağıdakı sualları başa düşür:

- Salam, xoş gəlmisiniz
- Hansı geyimlər var?
- Necə kirayə edim?
- Qiymətlər nə qədərdir?
- Çatdırılma pulsuzdurmu?
- Ölçülər
- Əlaqə məlumatları

## 📊 API Endpoints (Backend)

```
GET    /api/products              # Bütün məhsullar
POST   /api/products              # Yeni məhsul (admin)
GET    /api/products/:id          # Tək məhsul
PUT    /api/products/:id          # Məhsul yenilə (admin)
DELETE /api/products/:id          # Məhsul sil (admin)

GET    /api/bookings              # Bütün rezervasiyalar
POST   /api/bookings              # Yeni rezervasiya
PUT    /api/bookings/:id/status   # Status yenilə (admin)

POST   /api/users/register        # İstifadəçi qeydiyyatı
POST   /api/users/login           # İstifadəçi girişi

POST   /api/contact               # Əlaqə mesajı
GET    /api/chat                  # Chat tarixçəsi (admin)
POST   /api/chat                  # Chat mesajı saxla
```

## 🔒 Təhlükəsizlik

- ⚠️ Demo məqsədlər üçün sadə authentication
- ⚠️ Production üçün JWT və ya OAuth istifadə edin
- ⚠️ Şifrələri hash-ləyin (bcrypt)
- ⚠️ Environment variables istifadə edin

## 🌐 Browser Dəstəyi

- ✅ Chrome (89+)
- ✅ Firefox (88+)
- ✅ Safari (14+)
- ✅ Edge (89+)

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎁 Sample Data

Sistem 6 nümunə məhsulla başlayır:
- Qızılı Axşam Geyimi (Versace) - 250 AZN
- Qara Kokteyl Geyimi (Dior) - 180 AZN
- Ağ Toy Geyimi (Vera Wang) - 350 AZN
- Qırmızı Balo Geyimi (Sherri Hill) - 220 AZN
- Göy Axşam Geyimi (Elie Saab) - 280 AZN
- Çəhrayı Kokteyl Geyimi (Marchesa) - 190 AZN

## 🐛 Troubleshooting

**Problem:** Chat işləmir
**Həll:** JavaScript console-da xətalar var? Browser cache-ni təmizləyin

**Problem:** Email göndərilmir
**Həll:** Gmail App Password yaradın və .env faylına əlavə edin

**Problem:** Admin panelə daxil ola bilmirəm
**Həll:** Username: `admin`, Password: `1234` - LocalStorage-ı təmizləyin

## 🚀 Gələcək Təkmilləşdirmələr

- [ ] Real-time chat (WebSocket)
- [ ] Ödəniş inteqrasiyası
- [ ] Multi-language support
- [ ] Advanced filtering
- [ ] Product recommendations
- [ ] SMS notifications
- [ ] Review system
- [ ] Wish list
- [ ] Social login

## 📞 Əlaqə

Email: qulievramazan@gmail.com
Website: Rent Medusa

## 📄 Lisenziya

Bu layihə demo məqsədlər üçündür.

---

**🌟 Təşəkkürlər ki, Rent Medusa-dan istifadə edirsiniz! 🌟**
