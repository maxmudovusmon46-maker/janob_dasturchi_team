/* ============================================================
   MASSAJ KURSI MA’LUMOTLARI: faqat shu faylni o‘zgartiring.
   Hozirgi nom, narx, sana, ustoz, manzil, telefon va savollarga
   javoblar NAMUNA. Haqiqiysini kiritgach, namuna: false qiling.
   Google jadvalni ulash: YORIQNOMA.md
   ============================================================ */
window.SAYT = {
  tanlangan: "massaj",
  namuna: true,
  jadval: "", // https://script.google.com/macros/s/..../exec

  kurslar: {
    massaj: {
      nom: "Kaft",
      fan: "Massaj",
      sarlavha: "Massajni kasb qilib o’rganing",
      izoh: "Uch oy, haftada uch dars, har darsda qo’l bilan amaliyot. Guruhda atigi 12 kishi.",
      // Suratlar Unsplash'dan olingan (bepul litsenziya), rasm papkasida. O’z suratingizni qo’ysangiz, shu yerdagi fayl nomini almashtiring
      rasmlar: {
        bosh: ["rasm/bosh.jpg", "Yelka massaji qilinayotgan ayol"],
        dastur: ["rasm/dastur.jpg", "Sochiqlar, sham va massaj moyi"],
      },
      usullar: [
        ["Klassik", "Silash, ishqalash, ezish: butun tananing asosi.", "rasm/klassik.jpg"],
        ["Yuz massaji", "Yengil barmoq harakatlari, peshonadan bo’yingacha.", "rasm/yuz.jpg"],
        ["Aroma", "Moy tanlash, isitish va to’g’ri miqdorda surish.", "rasm/aroma.jpg"],
        ["Issiq tosh", "Tosh haroratini sinash, qo’yish va siljitish.", "rasm/tosh.jpg"],
      ],
      oylar: [
        ["Birinchi oy", "Qo’lingiz to’g’ri bosishni o’rganadi", "Anatomiya asoslari, gigiyena va klassik massajning beshta usuli. Birinchi darsdanoq juftlikda ishlaymiz."],
        ["Ikkinchi oy", "To’liq seansni o’zingiz o’tkazasiz", "Orqa, bo’yin, yelka va oyoq. Harakatlar ketma-ketligi, bosim kuchi va o’z qo’lingizni asrash."],
        ["Uchinchi oy", "Mijoz qabul qilishga tayyor bo’lasiz", "Mijoz bilan suhbat, massaj mumkin bo’lmagan holatlar va ustoz nazoratidagi amaliyot."],
      ],
      shartlar: [["Boshlanishi", "11-yanvar, dushanba"], ["Kunlari", "Dushanba, chorshanba, juma"], ["Vaqti", "18:30 dan 20:30 gacha"], ["Ustoz", "Sardor Rahimov"]],
      narx: "1 200 000 so’m",
      narxIzoh: "bir oyga, moy va sochiqlar bilan",
      band: [2, 5, 8, 11], // jadval ulangach band joylar o‘sha yerdan olinadi
      darajaSavol: "Massaj qilib ko’rganmisiz?",
      darajalar: ["Hech qachon", "Uyda, yaqinlarimga", "Ishlaganman"],
      savollar: [
        ["Tibbiy ma’lumotim bo’lmasa-chi?", "Bo’ladi. Kerakli anatomiyani birinchi oyda noldan o’tamiz. Kurs davolashni emas, klassik massajni o’rgatadi."],
        ["Kimga massaj qilib mashq qilamiz?", "Avval guruhdoshlar bir-biriga, uchinchi oyda esa ustoz nazorati ostida taklif qilingan odamlarga."],
        ["O’zim bilan nima olib kelaman?", "Qulay kiyim. Moy, sochiq va massaj stoli sinfda bor."],
        ["Qachon to’layman?", "Qo’ng’iroq qilib joyingizni tasdiqlaganimizdan keyin. Ariza yuborish bepul."],
      ],
      telefon: "+998 90 000 00 00",
      manzil: "Toshkent, Namuna ko’chasi, 12, 1-qavat",
    },
  },
};
