/* ============================================================
   OSHXONA MA’LUMOTLARI — faqat shu faylni o‘zgartiring.
   Saytning hamma joyi (menyu, xarita, tugmalar) shundan oladi.
   Hozirgi nom, narx, manzil va telefon NAMUNA.
   ============================================================ */
window.OSHXONA = {
  namuna: true, // haqiqiy ma’lumot kiritgach false qiling

  nom: "Qozonboshi",
  shahar: "Toshkent",
  manzil: "Namuna ko’chasi, 12",
  orientir: "Chorsu bozori yaqinida",
  telefon: "+998 90 000 00 00",
  telegram: "oshxona_namuna", // @ belgisisiz

  // Google Maps'da joy ustiga o‘ng tugmani bosib, koordinatani nusxalang
  lat: 41.3265,
  lng: 69.235,
  // Maps'dagi profilingiz havolasi (sharhlar uchun). Bo‘sh bo‘lsa tugma chiqmaydi
  googleProfil: "",
  yandexProfil: "",

  ochilish: 8,
  yopilish: 23,

  qulayliklar: [
    ["To’lov", "Naqd, Uzcard, Humo"],
    ["Mashina", "Oshxona oldida to’xtash joyi bor"],
    ["Katta davra", "10 kishidan oshsa, oldindan qo’ng’iroq qiling"],
    ["Olib ketish", "Hamma taomni idishga solib beramiz"],
  ],

  // Birinchi ekranda qaysi soatda qaysi taom chiqadi
  kun: [
    { dan: 8, gacha: 11, taom: "somsa", sarlavha: "Somsa tandirdan chiqdi" },
    { dan: 11, gacha: 15, taom: "choyxona", sarlavha: "Osh damidan ochildi" },
    { dan: 15, gacha: 18, taom: "qovurma", sarlavha: "Lag’mon cho’zilyapti" },
    { dan: 18, gacha: 23, taom: "shashlik", sarlavha: "Cho’g’ yondi, six tayyor" },
  ],

  turlar: { qozon: "Qozondan", tandir: "Tandirdan", chog: "Cho’g’dan", xamir: "Xamirli", yonida: "Yoniga" },

  // rasm: taomning TEPADAN olingan rasmi eng yaxshi chiqadi, u dumaloq likop bo‘lib ko‘rinadi.
  // kesim: [chap, tepa, o‘ng, past] foizda, rasmdagi likop chegarasi. O‘z rasmingizni qo‘ysangiz, kesimni o‘chiring.
  // vaqt: [tayyor bo‘ladigan soat, tugaydigan soat]; kutish: daqiqa
  menyu: [
    { id: "osh", nom: "To’y oshi", tur: "qozon", narx: 38000, vazn: "400 g", kutish: 3, vaqt: [11, 15], asosiy: true,
      izoh: "Sariq sabzi, no’xat va mayiz bilan. Go’sht ustiga to’g’rab beriladi.",
      tarkib: "Lazer guruch, mol go’shti, sariq sabzi, no’xat, mayiz, piyoz, zira, paxta yog’i",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Toshkent_to%CA%BBy_palovi.jpg/1280px-Toshkent_to%CA%BBy_palovi.jpg", kesim: [8.8, 7, 94, 90] },
    { id: "choyxona", nom: "Choyxona palov", tur: "qozon", narx: 45000, vazn: "450 g", kutish: 5, vaqt: [11, 16], asosiy: true,
      izoh: "Go’shti yirik, sarimsoq va achchiq qalampir butun holda damlanadi.",
      tarkib: "Guruch, qo’y go’shti, dumba, sariq sabzi, sarimsoq, qalampir, zira",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Choyxona_palov_%28Toshkent%29.jpg/1280px-Choyxona_palov_%28Toshkent%29.jpg", kesim: [3.2, 21.5, 95.5, 99.3] },
    { id: "somsa", nom: "Tandir somsa", tur: "tandir", narx: 12000, vazn: "150 g, 1 dona", kutish: 2, vaqt: [8, 17],
      izoh: "Tandir devoriga yopiladi. Tagi qarsildoq, ichi sersuv.",
      tarkib: "Un, mol go’shti, dumba, piyoz, zira, sedana",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/%27Parmuda%27-uzbek_samsa-02.jpg/1280px-%27Parmuda%27-uzbek_samsa-02.jpg", kesim: [18.5, 8, 85.5, 96] },
    { id: "lagmon", nom: "Cho’zma lag’mon", tur: "xamir", narx: 36000, vazn: "450 g", kutish: 12, vaqt: [11, 22], asosiy: true,
      izoh: "Xamir buyurtmadan keyin qo’lda cho’ziladi, qaylasi ustidan solinadi.",
      tarkib: "Un, qo’y go’shti, bulg’or qalampiri, pomidor, selderey, sarimsoq",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Mixed_noodles_with_saut%C3%A9ed_lamb_and_chili_at_Bayingolin_Jinsite%2C_Beijing_%2820210408172244%29.jpg/1280px-Mixed_noodles_with_saut%C3%A9ed_lamb_and_chili_at_Bayingolin_Jinsite%2C_Beijing_%2820210408172244%29.jpg", kesim: [13.6, 11, 86.7, 92.4] },
    { id: "qovurma", nom: "Qovurma lag’mon", tur: "xamir", narx: 40000, vazn: "400 g", kutish: 15, vaqt: [11, 22], asosiy: true,
      izoh: "Baland olovda sabzavot bilan qovuriladi, ukrop sepiladi.",
      tarkib: "Un, mol go’shti, bulg’or qalampiri, karam, piyoz, ukrop",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/%D0%94%D0%B8%D0%B0%D0%BD%D0%B0_%28%D0%BA%D0%B0%D1%84%D0%B5%29%2C_Diana_%28cafe%29.jpg/1280px-%D0%94%D0%B8%D0%B0%D0%BD%D0%B0_%28%D0%BA%D0%B0%D1%84%D0%B5%29%2C_Diana_%28cafe%29.jpg", kesim: [9.4, 7.4, 92.2, 95] },
    { id: "manti", nom: "Manti", tur: "xamir", narx: 32000, vazn: "5 dona, 350 g", kutish: 10, vaqt: [12, 21], asosiy: true,
      izoh: "Go’shti pichoqda to’g’raladi. Bug’da 45 daqiqa pishadi.",
      tarkib: "Un, mol go’shti, dumba, piyoz, qora murch",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Uzbek_Manti_%28bright%29.jpg/1280px-Uzbek_Manti_%28bright%29.jpg", kesim: [8.7, 10, 86.5, 95] },
    { id: "norin", nom: "Norin", tur: "xamir", narx: 42000, vazn: "350 g", kutish: 5, vaqt: [10, 20], asosiy: true,
      izoh: "Mayda kesilgan xamir va qazi. Sho’rvasi alohida piyolada.",
      tarkib: "Un, ot go’shti, qazi, piyoz, qora murch",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/%D0%A2%D0%B0%D1%88%D0%BA%D0%B5%D0%BD%D1%82._%D0%9D%D0%B0%D1%80%D1%8B%D0%BD_%D0%B2_%D0%A5%D0%B0%D0%B4%D1%80%D0%B5.jpg/1280px-%D0%A2%D0%B0%D1%88%D0%BA%D0%B5%D0%BD%D1%82._%D0%9D%D0%B0%D1%80%D1%8B%D0%BD_%D0%B2_%D0%A5%D0%B0%D0%B4%D1%80%D0%B5.jpg", kesim: [7, 26.5, 84, 95.5] },
    { id: "shashlik", nom: "Mol go’shti shashlik", tur: "chog", narx: 22000, vazn: "120 g, 1 six", kutish: 15, vaqt: [16, 23], asosiy: true, birKishiga: 2,
      izoh: "Kechasi ziravorda yotadi, saksovul cho’g’ida pishadi.",
      tarkib: "Mol go’shti, piyoz, kashnich urug’i, zira, sirka",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Homemade_Beef_Shashlik_with_tomato_and_lemon_in_white_plate_03.jpg/1280px-Homemade_Beef_Shashlik_with_tomato_and_lemon_in_white_plate_03.jpg", kesim: [15, 4.8, 88.2, 95.2] },
    { id: "achichuk", nom: "Achichuk", tur: "yonida", narx: 14000, vazn: "200 g", kutish: 3, vaqt: [8, 23],
      izoh: "Pomidor va piyoz, yupqa to’g’ralgan. Oshning eng yaqin do’sti.",
      tarkib: "Pomidor, piyoz, bodring, achchiq qalampir, tuz",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/%27Achchiq-chuchuk%27_-_uzbek_salad.jpg/1280px-%27Achchiq-chuchuk%27_-_uzbek_salad.jpg", kesim: [16.5, 7.5, 85, 92.5] },
    { id: "non", nom: "Tandir non", tur: "tandir", narx: 6000, vazn: "300 g, 1 dona", kutish: 1, vaqt: [8, 23],
      izoh: "Bir davraga sindirib yeyiladi. Issiq holda keladi.",
      tarkib: "Un, suv, xamirturush, tuz, sedana",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Uzbek_bread_%28Nonvoy_non%29.jpg/1280px-Uzbek_bread_%28Nonvoy_non%29.jpg", kesim: [11.5, 54, 34, 82] },
    { id: "choy", nom: "Ko’k choy", tur: "yonida", narx: 8000, vazn: "1 choynak, 800 ml", kutish: 4, vaqt: [8, 23],
      izoh: "Limonli yoki limonsiz, aytganingizdek.",
      tarkib: "95-raqamli ko’k choy, xohishga ko’ra limon",
      rasm: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/%E2%80%9CAtlas%E2%80%9D_naqshli_sopol_choynak-piyola.png/1280px-%E2%80%9CAtlas%E2%80%9D_naqshli_sopol_choynak-piyola.png" },
  ],

  // Hozirgi rasmlar Wikimedia Commons'dan. O‘z rasmingizni qo‘ysangiz, shu qatorni bo‘shating: ""
  rasmMualliflari:
    "Rasmlar: Wikimedia Commons. Jamshid Nurkulov, Panpanchik, N509FZ, К.Артём.1, Екатерина Борисова, Sanjay Acharya (CC BY-SA 4.0), Shuhrataxmedov, Afifa Afrin, Softeis, Amada44 (CC BY-SA 3.0), Ramón / Off-shell (CC BY-SA 2.0), Dubravko Sorić (CC BY 2.0), AIDEPCUL (CC BY 4.0), Shvann (CC0), Evan-Amos. Rasmlar kesilgan.",
};
