/* ============================================================
   SIZNING MA’LUMOTLARINGIZ: faqat shu faylni o‘zgartiring.
   "Telegramga yuborish" tugmasi shu yerdagi Telegramni ochadi.
   ============================================================ */
window.SAYT = {
  namuna: false,
  brend: "USMON.UZ",
  telefon: "+998 95 636 75 95",
  telegram: "MAXMUDOV7754", // @ belgisisiz

  // Asosiy uch xizmat. narx dollarda, kun: necha kunda tayyor
  xizmatlar: [
    { id: "bot", nom: "Telegram bot", narx: 100, kun: 3, izoh: "Buyurtma oladi, savolga javob beradi, sizga xabar yuboradi.",
      kiradi: ["Menyu va buyurtma", "Sizga darhol xabar", "Mijozlar ro’yxati", "Ishga tushirib berish"] },
    { id: "landing", nom: "Landing sahifa", narx: 350, kun: 5, izoh: "Bitta taklif, bitta sahifa, bitta aniq tugma.", tavsiya: true,
      kiradi: ["O’zingizga xos dizayn", "Sotuv matni", "Ariza formasi", "Telefonga moslash"] },
    { id: "sayt", nom: "To’liq sayt", narx: 300, kun: 3, izoh: "Kompaniya, katalog yoki do’kon uchun bir necha sahifa.",
      kiradi: ["5 tagacha sahifa", "Katalog yoki menyu", "Xarita va aloqa", "O’zingiz o’zgartirasiz"] },
  ],
  qoshimcha: [
    // narx yozilmasa, "kelishiladi" deb chiqadi. Yozish: { nom: "...", narx: 50, kun: 1 }
    { nom: "Ruscha versiya" },
    { nom: "Inglizcha versiya" },
  ],

  ishlar: [
    { nom: "Qozonboshi", tur: "Oshxona sayti", izoh: "Kirgan odam ayni shu soatda qaysi taom issiq ekanini ko’radi.", rasm: "rasm/oshxona.jpg", havola: "ishlar/oshxona/index.html" },
    { nom: "Ravon", tur: "Kurs uchun landing", izoh: "Joy tanlagan odamning ismi 3D chipda yonadi.", rasm: "rasm/kurs.jpg", havola: "ishlar/kurs/index.html" },
    { nom: "Kaft", tur: "Massaj kursi uchun landing", izoh: "Har bir bo’sh joy bitta sham. Tanlasangiz, yonadi.", rasm: "rasm/massaj.jpg", havola: "ishlar/massaj/index.html" },
  ],

  tartib: [
    ["Gaplashamiz", "Telegramda yozasiz. Nima sotasiz, mijozingiz kim, qanday natija kerak: shuni aniqlaymiz."],
    ["Birinchi ko’rinish", "Dizaynni havola qilib yuboramiz. Yoqmagan joyini aytasiz, o’zgartiramiz."],
    ["Yasaymiz va sinaymiz", "Telefonda, kompyuterda, haqiqiy buyurtma bilan tekshiramiz."],
    ["Ishga tushadi", "Domen va botni ulaymiz, qanday boshqarishni ko’rsatib beramiz."],
  ],

  savollar: [
    ["Bot kerakmi yoki sayt?", "Mijozlaringiz Telegramda yozsa, botdan boshlang. Reklama bersangiz, landing kerak. Xaritadan va Google’dan topishsa, sayt. Ikkilansangiz, yozing, birga tanlaymiz."],
    ["Menda matn ham, rasm ham yo’q. Bo’ladimi?", "Bo’ladi. Bir necha savolga javob berasiz, matnni biz yozamiz. Rasm uchun telefonda qanday suratga olishni aytamiz."],
    ["Narxini keyin o’zim o’zgartira olamanmi?", "Ha. Narx va matnlar bitta joyda turadi, qanday almashtirishni ko’rsatib beramiz."],
    ["To’lov qanday bo’ladi?", "Telegramda yozganingizdan keyin kelishamiz."],
  ],
};
