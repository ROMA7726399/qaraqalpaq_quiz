# Qaraqalpaq Tili hám Ádebiyatı - Quiz Test Mobile App

Ushbu loyiha siz taqdim etgan 2 ta PDF fayldagi barcha **100 ta test savollari** (har birida 50 tadan), variantlar (A, B, C, D), to'g'ri javoblar va ularga oid tushuntirishlar/faktlar asosida tayyorlangan to'liq interaktiv mobil veb-ilova hisoblanadi.

---

## 📁 Loyiha Fayllari Joylashuvi
Barcha fayllar quyidagi manzilda tayyorlandi:
`C:\Users\Ramazan Alliyarov\.gemini\antigravity\scratch\quiz_app\`

- **`index.html`** — Asosiy HTML sahifasi (CSS va JS fayllariga ulangan).
- **`style.css`** — Mobil telefonlar va WebView uchun moslashtirilgan chiroyli dizayn.
- **`questions.js`** — 1-PDF va 2-PDF dagi barcha 100 ta savol, matnlar, to'g'ri javoblar va tushuntirishlar bazasi.
- **`app.js`** — Test mantig'i, 2 xil rejim (Mashq va Imtihon), vaqt hisoblagich, natijalar tahlili va saqlash.
- **`standalone_app.html`** — **Barcha fayllar (HTML + CSS + JS + Savollar) bitta faylga jamlangan versiya!** (WebView yoki APK ga aylantirishda eng qulayi, hech qanday yo'l yoki fayl yuklash muammosi bo'lmaydi).

---

## 🌟 Ilova Imkoniyatlari

1. **Bosh sahifada 2 ta Variant:**
   - **1-Variant (1-PDF)**: Qaraqalpaq tili (mámleketlik til) — 50 ta savol (Tarix va Uch orzu matnlari tahlili, grammatika, pedagogika).
   - **2-Variant (2-PDF)**: Qaraqalpaq tili hám Ádebiyatı — 50 ta savol (Rider va Suv matnlari tahlili, grammatika, adabiyot, pedagogika).

2. **2 xil Ishlash Rejimi:**
   - 💡 **Mashq rejimi (Úyreniw)**: Har bir savolga javob belgilangan zahoti to'g'ri javob yashil, xato javob qizil bilan ko'rsatiladi. Tagida PDF-dagi **aniq fakt va tushuntirish** darslik kabi ochiladi.
   - ⏱️ **Imtihon rejimi (Imtixan)**: 60 daqiqalik taymer ishlaydi, foydalanuvchi barcha savollarni belgilab chiqadi va oxirida umumiy ball, foiz, xatolar tahlili ko'rsatiladi.

3. **📖 Matnni ko'rish (Tekstti oqıw) tugmasi:**
   - Matnga asoslangan savollarda (1-6, 7-12, 21-25 va h.k.) tepada "📖 Tekstti oqıw" tugmasi chiqadi. Bosilganda to'liq matn qulay ochiladi, matnni o'qib savolga javob berish mumkin.

4. **🔢 Savollar matritsasi (1 dan 50 gacha):**
   - Yuqori o'ng burchakdagi tugma orqali 50 ta savoldan istalganiga bir zumda sakrash mumkin. Qaysi savol yechilgani, qaysi biri qolib ketgani ranglar orqali ko'rinib turadi.

5. **📊 Natijalar va Xatolar Tahlili:**
   - Yakuniy ball, to'g'ri/xatolar soni, foiz.
   - Test yakunida har bir savol bo'yicha siz tanlagan javob, to'g'ri javob va uning izohi batafsil chiqadi.
   - Natijalar avtomatik xotirada saqlanib boradi.

---

## 📱 Qanday qilib APK (Android ilova) qilish mumkin?

Ushbu ilovani bir necha usulda APK qilib olishingiz mumkin:

### 1-usul: "Website 2 APK Builder" dasturi (Eng tez va osoni, 1 daqiqa)
1. Kompyuteringizga bepul **Website 2 APK Builder** dasturini yuklab oling.
2. Dasturni ochib:
   - **Web Site Type**: `Local HTML Website` ni tanlang.
   - **Directory of Local Website**: `quiz_app` papkasini (yoki to'g'ridan-to'g'ri `standalone_app.html` ni) ko'rsating.
   - **App Title**: `Qaraqalpaq Tili Quiz` deb yozing.
3. **Generate APK** tugmasini bosing — tayyor `.apk` fayl hosil bo'ladi! Uni telefonga tashlab o'rnataverasiz.

### 2-usul: Android Studio orqali (Oddiy WebView)
Android Studio-da oddiy loyiha ochib:
1. `app/src/main/assets/` papkasi ichiga `standalone_app.html` (yoki barcha fayllarni) nusxalang.
2. `MainActivity.java` ga quyidagilarni yozing:
```java
WebView myWebView = findViewById(R.id.webview);
WebSettings webSettings = myWebView.getSettings();
webSettings.setJavaScriptEnabled(true);
webSettings.setDomStorageEnabled(true);
myWebView.loadUrl("file:///android_asset/standalone_app.html");
```
3. Run / Build APK bosing.

### 3-usul: Brauzer orqali to'g'ridan-to'g'ri ishlatish (Hozirning o'zidayoq)
APK qilmasdan ham, ushbu `standalone_app.html` faylini telefoningizga (Telegram yoki USB orqali) tashlab, telefon brauzerida (Chrome, Samsung Internet) ochsangiz, 100% oflayn, xuddi ilovadek ishlaydi!
