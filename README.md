# Cafe Safia — Smart QR-Menyu va Kafe Boshqaruv Tizimi (Admin Panel bilan)

**Cafe Safia** — faqat mevali salatlar, shirinliklar, xushbo'y ichimliklar va mazali fast foodlarga ixtisoslashgan zamonaviy kafe uchun yaratilgan interaktiv QR-kodli elektron menyu va **Admin Boshqaruv Paneli**.

---

## 🔐 Admin Panel Imkoniyatlari

Sayt yuqori o'ng burchagidagi **"Admin"** tugmasi orqali boshqaruv paneliga kiriladi:
- **Standart admin paroli:** `safi2026`

Admin panel 2 ta asosiy bo'limdan (Tab) iborat:

### 1. 🍲 Taomlar Boshqaruvi
- ✏️ **Taomlarni tahrirlash:** Nomi, narxi, rasmi, kategoriyasi, tarkibi va tayyorlanish vaqtini o'zgartirish.
- ➕ **Yangi taom qo'shish:** Istalgan yangi salat, shirinlik, ichimlik yoki fast foodni qo'shish.
- 🗑️ **O'chirish:** Istalgan taomni menyudan o'chirish.
- 🔄 **Menyuni tiklash:** Standart menyu holatiga qaytarish.

### 2. 🧾 Tushgan Buyurtmalar (Jonli Buyurtmalar Doskasi)
- Mijozlar stoldan yoki telefondan yuborgan **barcha buyurtmalar real vaqtda ko'rinadi**:
  * Stol raqami (masalan: `Stol #3`) va chek kodi
  * Buyurtma berilgan vaqti
  * Tanlangan taomlar, xillari, miqdori va narxi
  * Mijoz izohi (masalan: *"kam shakarli bo'lsin"*, *"muzsiz"*)
  * Jami summa (+10% xizmat haqi bilan)
- **Buyurtma holatini boshqarish:**
  * 🟡 **Kutilmoqda (Yangi)**
  * 🔵 **"Tayyorlash"** tugmasi orqali oshxonaga yuborish
  * 🟢 **"Yetkazildi"** tugmasi orqali stolga yetkazilganini tasdiqlash
  * 🗑️ **O'chirish** yoki butun tarixni tozalash

*Barcha o'zgarishlar va buyurtmalar kompyuter xotirasida (`localStorage`) avtomatik saqlanadi!*

---

## 🍓 Menyu Tarkibi

1. **Mevali Salatlar:** Qulupnayli mevali salat, Mix mevali salat, Malina & Qulupnay salat, Tropik ekzotik salat.
2. **Fast Food & Sneklar:** Safi Grand Burger, Double Cheese Burger, Club Sendvich, Qarsildoq qanotchalar, Oltin fri kartoshkasi.
3. **Ichimliklar & Kofe:** Qulupnayli Mojito, Muzdek Malinali Limonad, Klassik Kapuchino & Latte, Ays Karamel Makkiato, Milkshake, Damlama choy.
4. **Shirinliklar & Desertlar:** San-Sebastian Chizkeyk, Qulupnayli Tiramisu, Shokoladli Fondan, Belgiya Vaflisi.

---

## 📱 QR Kod Qanday Ishlaydi?

1. Har bir stol uchun alohida QR kod yaratiladi (masalan: `?table=1`, `?table=2`, `...`).
2. Sayt ichidagi **"QR Kod"** tugmasi orqali istalgan stol raqami uchun jonli QR kod chiqariladi va printerdan chop etiladi.
3. Smartfonda ochilganda shu stol raqami avtomatik belgilanadi va buyurtmalar to'g'ri stol nomi bilan admin panelga tushadi.

---

## 🚀 Saytni ochish:
Fayl manzili: `C:\Users\user\Desktop\New folder\cafe-safi\index.html`
Uni ikki marta bosib ochishingiz kifoya!
