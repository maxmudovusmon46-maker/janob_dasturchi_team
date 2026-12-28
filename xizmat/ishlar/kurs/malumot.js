/* ============================================================
   Mijozga moslash uchun FAQAT SHU FAYLNI o‘zgartiring.
   1. "tanlangan" ga kerakli kurs kalitini yozing.
   2. O‘sha kursning matni, narxi va rangini almashtiring.
   3. "jadval" ga Google skript havolasini qo‘ying (YORIQNOMA.md).
   4. namuna: false qiling.
   Hozirgi hamma nom, narx, sana, manzil va telefon NAMUNA.
   ============================================================ */
window.SAYT = {
  tanlangan: "ingliz", // sinab ko‘rish: sayt manzili oxiriga ?kurs=dasturlash
  namuna: true,
  jadval: "", // https://script.google.com/macros/s/..../exec

  kurslar: {
    ingliz: {
      nom: "Ravon",
      fan: "Ingliz tili",
      sarlavha: "Ingliz tilida gapirishni boshlang",
      izoh: "Uch oy, haftada uch dars, birinchi darsdanoq suhbat. Guruhda atigi 12 kishi.",
      rang: "#ff5a14", // nur rangi: yorqin bo‘lsin, tugmaning yozuvi ustida qora chiqadi
      belgi: "EN", // markaziy chipdagi yozuv, 2-3 belgi
      oylar: [
        ["Birinchi oy", "O’zingiz haqingizda gapirasiz", "Tanishish, oila, ish va kundalik gaplar. Birinchi darsdanoq juftlikda gaplashamiz."],
        ["Ikkinchi oy", "Safarda adashmaysiz", "Aeroport, mehmonxona, kafe va yo’l so’rash. Har hafta bitta vaziyatni o’ynab ko’ramiz."],
        ["Uchinchi oy", "Suhbatni o’zingiz boshlaysiz", "Fikr aytish, bahslashish, hikoya qilish. Oxirgi dars boshidan oxirigacha ingliz tilida."],
      ],
      shartlar: [["Boshlanishi", "11-yanvar, dushanba"], ["Kunlari", "Dushanba, chorshanba, juma"], ["Vaqti", "19:00 dan 20:30 gacha"], ["Ustoz", "Malika Karimova"]],
      narx: "690 000 so’m",
      narxIzoh: "bir oyga, kitoblar bilan",
      band: [2, 3, 8, 11], // jadval ulangach band joylar o‘sha yerdan olinadi
      darajaSavol: "Hozir qanday bilasiz?",
      darajalar: ["Noldan", "Biroz bilaman", "Gaplasha olaman"],
      savollar: [
        ["Hech narsa bilmasam ham bo’ladimi?", "Ha. Kurs alifbo va salomlashishdan boshlanadi. Arizada “Noldan” ni belgilang."],
        ["Darsga kela olmay qolsam-chi?", "Oldindan yozib qo’ying, dars mavzusi va vazifani yuboramiz. Savollaringizni keyingi darsda ko’rib chiqamiz."],
        ["Qachon to’layman?", "Qo’ng’iroq qilib joyingizni tasdiqlaganimizdan keyin. Ariza yuborish bepul."],
      ],
      telefon: "+998 90 000 00 00",
      manzil: "Toshkent, Namuna ko’chasi, 12, 2-qavat",
    },

    dasturlash: {
      nom: "Kodxona",
      fan: "Dasturlash",
      sarlavha: "Birinchi saytingizni o’zingiz yozing",
      izoh: "Uch oy, haftada uch dars, oxirida o’z loyihangiz. Guruhda atigi 12 kishi.",
      rang: "#3d8bff",
      belgi: "{ }",
      oylar: [
        ["Birinchi oy", "Birinchi sahifangiz ochiladi", "HTML va CSS. Oy oxirida o’zingiz haqingizdagi sahifa internetda turadi."],
        ["Ikkinchi oy", "Sahifa javob beradigan bo’ladi", "JavaScript, tugmalar, formalar va kichik o’yin. Xatoni o’zingiz topishni o’rganasiz."],
        ["Uchinchi oy", "O’z loyihangizni topshirasiz", "G’oyadan tayyor saytgacha. Loyihangizni guruh oldida ko’rsatasiz."],
      ],
      shartlar: [["Boshlanishi", "12-yanvar, seshanba"], ["Kunlari", "Seshanba, payshanba, shanba"], ["Vaqti", "18:30 dan 20:30 gacha"], ["Ustoz", "Jasur Aliyev"]],
      narx: "890 000 so’m",
      narxIzoh: "bir oyga, kompyuter bilan",
      band: [1, 6, 7],
      darajaSavol: "Kod yozib ko’rganmisiz?",
      darajalar: ["Hech qachon", "Biroz", "Yozib turaman"],
      savollar: [
        ["Kompyuterim bo’lmasa-chi?", "Sinfda har bir joyda kompyuter bor. Uyda mashq qilish uchun oddiy noutbuk yetadi."],
        ["Matematikani yaxshi bilishim kerakmi?", "Yo’q. Bu kurs uchun maktab arifmetikasi yetarli."],
        ["Qachon to’layman?", "Qo’ng’iroq qilib joyingizni tasdiqlaganimizdan keyin. Ariza yuborish bepul."],
      ],
      telefon: "+998 90 000 00 00",
      manzil: "Toshkent, Namuna ko’chasi, 12, 2-qavat",
    },

    dizayn: {
      nom: "Shakl",
      fan: "Grafik dizayn",
      sarlavha: "Dizaynni kasbingizga aylantiring",
      izoh: "Uch oy, haftada uch dars, oxirida tayyor portfolio. Guruhda atigi 12 kishi.",
      rang: "#ff4d8d",
      belgi: "Aa",
      oylar: [
        ["Birinchi oy", "Ko’zingiz o’zgaradi", "Kompozitsiya, rang va harf. Har darsdan keyin bitta plakat."],
        ["Ikkinchi oy", "Bitta brendni noldan yasaysiz", "Logotip, ranglar va qadoq. Har bir qarorni so’z bilan himoya qilasiz."],
        ["Uchinchi oy", "Portfoliongiz tayyor bo’ladi", "Oltita ishni tanlab, mijozga ko’rsatadigan holatga keltiramiz."],
      ],
      shartlar: [["Boshlanishi", "11-yanvar, dushanba"], ["Kunlari", "Dushanba, chorshanba, juma"], ["Vaqti", "15:00 dan 17:00 gacha"], ["Ustoz", "Nodira Yusupova"]],
      narx: "790 000 so’m",
      narxIzoh: "bir oyga, dasturlar bilan",
      band: [4, 5, 9, 10],
      darajaSavol: "Dizayn qilib ko’rganmisiz?",
      darajalar: ["Hech qachon", "O’zim uchun", "Buyurtma olganman"],
      savollar: [
        ["Rasm chiza olmasam-chi?", "Bo’ladi. Kursda qo’lda chizish emas, joylashtirish va tanlash o’rgatiladi."],
        ["Qaysi dasturda ishlaymiz?", "Figma va Illustrator. Ikkalasini birinchi haftada birga o’rnatamiz."],
        ["Qachon to’layman?", "Qo’ng’iroq qilib joyingizni tasdiqlaganimizdan keyin. Ariza yuborish bepul."],
      ],
      telefon: "+998 90 000 00 00",
      manzil: "Toshkent, Namuna ko’chasi, 12, 2-qavat",
    },
  },
};
