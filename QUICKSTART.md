# 🚀 RENT MEDUSA - Tez Başlama Təlimatı

## ⚡ 5 Dəqiqədə Başlat

### Variant 1: Sadə Üsul (Tövsiyə edilir)

```bash
# 1. Terminal açın və qovluğa keçin
cd rent-medusa

# 2. Python serveri başladın
python start_server.py

# Brauzer avtomatik açılacaq!
# Əgər açılmasa: http://localhost:8000/index.html
```

**Hazırdır!** 🎉 Bütün funksiyalar LocalStorage ilə işləyir.

### Variant 2: Email və Backend (Opsional)

```bash
# 1. Virtual environment yarat
python -m venv venv

# 2. Aktiv et
source venv/bin/activate  # Mac/Linux
# və ya
venv\Scripts\activate  # Windows

# 3. Paketləri quraşdır
pip install -r requirements.txt

# 4. .env faylı yarat
cp .env.example .env
# və email məlumatlarını daxil edin

# 5. Backend başlat
python backend.py
```

## 🎯 İlk Addımlar

### İstifadəçi Kimi:

1. ✅ Ana səhifəni açın
2. ✅ "Qeydiyyat" düyməsinə basın
3. ✅ Məlumatları doldurun və qeydiyyatdan keçin
4. ✅ "Kataloq"a gedin və geyim seçin
5. ✅ "Kirayə Et" düyməsinə basın
6. ✅ Tarix seçin və rezervasiya edin

### Admin Kimi:

1. ✅ `/admin-login.html` səhifəsinə gedin
2. ✅ **Username:** `admin`
3. ✅ **Password:** `1234`
4. ✅ Admin paneldə hər şeyi idarə edin!

## 💬 AI Chatbot İstifadəsi

Sağ aşağı küncdəki 💬 ikonuna basın və soruşun:

- "Salam, hansı geyimlər var?"
- "Necə kirayə edim?"
- "Qiymətlər nə qədərdir?"
- "Çatdırılma pulsuzdurmu?"

## 📋 Test Məlumatları

### Admin Login:
- Username: `admin`
- Password: `1234`

### Nümunə Məhsullar:
Sistem 6 lüks geyimlə başlayır:
- Versace Axşam Geyimi - 250 AZN
- Dior Kokteyl Geyimi - 180 AZN
- Vera Wang Toy Geyimi - 350 AZN
- və s.

## 🔥 Əsas Xüsusiyyətlər

✅ **Tam Azərbaycan Dili** - Bütün interfeys Azərbaycan dilində
✅ **AI Chatbot** - Ağıllı köməkçi 24/7
✅ **Lüks Dizayn** - Qaranlıq tema, qızılı aksentlər
✅ **Rezervasiya Sistemi** - Tarix konfliktləri avtomatik yoxlanır
✅ **Admin Panel** - Tam idarəetmə sistemi
✅ **Responsive** - Bütün cihazlarda işləyir
✅ **Email Bildirişləri** - Avtomatik email göndərilməsi

## 🐛 Problem Həlli

### Server başlamır?
```bash
# Port 8000 məşğuldursa, fərqli port istifadə edin:
python -m http.server 8080
```

### LocalStorage təmizlənməlidir?
```javascript
// Browser console-da:
localStorage.clear()
location.reload()
```

### Email göndərilmir?
Gmail App Password yaradın:
1. Google Account -> Security
2. 2-Step Verification ON
3. App Passwords -> Mail -> Generate
4. .env faylına əlavə edin

## 📱 Browser Testləri

- ✅ Chrome/Edge: Perfekt
- ✅ Firefox: Perfekt
- ✅ Safari: Perfekt
- ✅ Mobile: Responsive

## 🎨 Dizayn Dəyişiklikləri

### Rəngləri dəyişmək:
`style.css` faylını açın və CSS variables bölməsindəki rəngləri dəyişdirin:

```css
:root {
    --primary-gold: #d4af37;  /* Qızılı */
    --dark-bg: #0a0a0a;       /* Qara */
}
```

### Logo dəyişmək:
HTML fayllarında `.logo` class-ını axtarın:

```html
<div class="logo">
    <i class="fas fa-gem"></i>  <!-- Bu ikonu dəyişin -->
    <span>RENT MEDUSA</span>
</div>
```

## 📊 Məlumat İdarəetməsi

Bütün məlumatlar **LocalStorage**-da saxlanılır:
- `products` - Məhsullar
- `bookings` - Rezervasiyalar
- `users` - İstifadəçilər
- `messages` - Əlaqə mesajları
- `chatConversations` - Chat tarixçəsi

## 🚀 Production Deployment

### 1. Static Hosting (Netlify, Vercel, GitHub Pages)
```bash
# Sadəcə bütün HTML, CSS, JS fayllarını yükləyin
```

### 2. Backend ilə (Heroku, DigitalOcean, AWS)
```bash
# Backend deploy edin
# Frontend environment variables-ı yeniləyin
```

## 🎯 Növbəti Addımlar

1. ✅ Email konfiqurasiyasını tamamlayın
2. ✅ Real database əlavə edin (PostgreSQL, MongoDB)
3. ✅ Ödəniş sistemi inteqrasiya edin
4. ✅ SSL sertifikat əlavə edin
5. ✅ SEO optimize edin

## 💡 İpuçları

- 🔥 Məhsul əlavə etmək çox asandır - Admin paneldən "Yeni Məhsul" düyməsi
- 🔥 Chat mesajları admin paneldə görünür
- 🔥 Rezervasiyalar real-time yenilənir
- 🔥 Bütün funksiyalar offline işləyir (LocalStorage)

## ❓ Suallar?

Email: qulievramazan@gmail.com

---

**💎 Rent Medusa - Lüks və Zərifliyin Simvolu 💎**

*Hazırladı: Claude AI (Anthropic) 🤖*
