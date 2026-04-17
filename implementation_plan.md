# Valyuta Konvertori Loyihasini Yangilash Rejasi

Ushbu reja loyihani zamonaviy, premium dizaynga o'tkazish, O'zbek so'mini (UZS) qo'shish va Render platformasiga joylash bosqichlarini tasvirlaydi. 

## Tasdiqlash talab etiladi

Loyiha bo'yicha quyidagi rejani ko'rib chiqing. Agar hamma narsa ma'qul bo'lsa, **"boshla"** deb yozing va men ishni boshlayman.

## Taklif etilayotgan o'zgarishlar va vazifalar (Taslar jadvali)

| Bosqich | Vazifa nomi | Tavsif |
| :--- | :--- | :--- |
| **1-bosqich: UI/UX Dizaynni Yangilash** | Premium Dizayn yaratish | `App.css` va `index.css` fayllarini noldan yozish. Glassmorphism effekti, zamonaviy gradientlar (mesh gradient), va Google Fonts (Inter) shriftlarini qo'shish. |
| | Komponentlarni moslashtirish | `App.jsx` dagi HTML strukturani zamonaviy dizayn uslubiga moslab o'zgartirish. Inputlar va tugmalarga hover/active animatsiyalarini qo'shish. |
| **2-bosqich: UZS (O'zbek so'mi) API integratsiyasi** | Valyutalar ro'yxatini kengaytirish | `App.jsx` dagi mavjud valyutalar ro'yxatiga `UZS` (O'zbek so'mi) va boshqa mashhur valyutalarni qo'shish. |
| | Standart qiymatlarni o'zgartirish | Ilova yuklanganda avtomatik ravishda `USD` dan `UZS` ga o'zgartirish holatini qilib qo'yish. |
| **3-bosqich: Sinovdan o'tkazish (Testing)** | API ishlashini tekshirish | API dan UZS valyuta kursi to'g'ri kelayotganini va konvertatsiya aniq ishlayotganini sinovdan o'tkazish. |
| | Mobil moslashuvchanlik | Ilovaning turli qurilmalarda (telefon, planshet, kompyuter) to'g'ri ishlashini va chiroyli ko'rinishini ta'minlash. |
| **4-bosqich: Renderga Deploy qilish (Yuklash)** | Build jarayoni | Loyihani mahsulot (production) versiyasiga o'tkazish uchun `npm run build` komandasini sozlash. |
| | Deploy qoidalari | Render platformasida "Static Site" yoki "Web Service" sifatida to'g'ri ishga tushishi uchun kerakli sozlamalarni tushuntirish va tayyorlash, qadam-baqadam ko'rsatmalarni yozish. |

### [1. UI/UX Dizayn]
#### [MODIFY] `src/index.css`
Ochiq ranglar sxemasi (yoki to'q rejim) bilan birga global uslublar va zamonaviy UI printsiplarini o'rnatish.
#### [MODIFY] `src/App.css`
Maxsus konvertor kartochkasi uchun oynasimon (glassmorphism) stili va animatsiyalarni kiritish.

### [2. Funksionallik]
#### [MODIFY] `src/App.jsx`
Select maydonlariga "UZS" variantini qo'shish. UI komponentlarining nomlanishlarini yangilash va chiroyli yuklanish (loading) holatlarini qo'shish.

## Ochiq savollar
- Dizayn uchun qaysidir maxsus ranglardan foydalanishimni xohlaysizmi (masalan, yashil, ko'k) yoki qoramtir (Dark mode) zamonaviy uslub etarlimi?
- Ilovada hozir UZS logotipi yoki bayrog'i yo'q, valyutalar yoniga kichik bayroqchalar ham qo'shishni istaysizmi?

## Tekshirish rejasi
1. `npm run dev` orqali lokal serverni ishga tushiraman va konvertor oynasi qanday chiqqanini ko'raman.
2. USD dan UZS ga pul miqdorini konvertatsiya qilib natijasini sinayman.
3. Hammasi tayyor bo'lgach, Render.com ga yuklash yo'riqnomasini (Deploy) qadam-baqadam yozib beraman. 

Reja sizga ma'qul bo'lsa, **"boshla"** deb javob bering!
