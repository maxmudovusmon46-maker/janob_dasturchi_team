(() => {
  const O = window.OSHXONA;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const taomTop = (id) => O.menyu.find((t) => t.id === id);
  const som = (n) => n.toString().replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0so’m";
  const soat = (v) => `${Math.floor(v)}:${String(Math.floor((v % 1) * 60)).padStart(2, "0")}`;
  // Mijoz qayerda bo‘lmasin, Toshkent vaqti (UTC+5)
  const hozirgi = () => { const d = new Date(); return ((d.getUTCHours() + 5) % 24) + d.getUTCMinutes() / 60; };
  const ochiqmi = (v) => v >= O.ochilish && v < O.yopilish;
  const tayyormi = (t, v) => v >= t.vaqt[0] && v < t.vaqt[1];

  /* ---- Umumiy ma’lumotlar ---- */
  const joy = `${O.lat},${O.lng}`;
  const google = `https://www.google.com/maps/dir/?api=1&destination=${joy}`;
  const yandex = `https://yandex.uz/maps/?rtext=~${joy}&rtt=auto`;
  document.title = `${O.nom}, ${O.shahar}: menyu, narxlar va manzil`;
  $$("[data-nom]").forEach((e) => (e.textContent = O.nom));
  $$("[data-tel]").forEach((e) => (e.href = "tel:" + O.telefon.replace(/[^\d+]/g, "")));
  $("[data-teltext]").textContent = O.telefon;
  $$("[data-google]").forEach((e) => (e.href = google));
  $$("[data-yandex]").forEach((e) => (e.href = yandex));
  $("[data-qayer]").textContent = `${O.manzil}. ${O.orientir}.`;
  $("[data-toliqmanzil]").textContent = `${O.shahar}, ${O.manzil}`;
  $("[data-orientir]").textContent = O.orientir;
  $("[data-ish]").textContent = `Har kuni ${soat(O.ochilish)} dan ${soat(O.yopilish)} gacha`;
  $("#namuna").hidden = !O.namuna;
  $("#mualliflar").textContent = O.rasmMualliflari;
  $("#qulaylik").innerHTML = O.qulayliklar.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("");
  const profillar = [["Google Maps", O.googleProfil], ["Yandex Maps", O.yandexProfil]].filter((p) => p[1]);
  $("#sharh").innerHTML = profillar.length
    ? "Mijozlar sharhlari: " + profillar.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join(", ")
    : "";

  /* ---- Hozir nima tayyor ---- */
  const surgich = $("#surgich");
  const uzun = O.yopilish - O.ochilish;
  const foiz = (v) => ((v - O.ochilish) / uzun) * 100;
  surgich.min = O.ochilish;
  surgich.max = O.yopilish - 0.25;
  // Rasmdagi likopni dumaloq qilib kesadi
  const likop = (t, dangasa) => {
    const k = t.kesim;
    const s = k ? `position:absolute;max-width:none;object-fit:fill;width:${1e4 / (k[2] - k[0])}%;height:${1e4 / (k[3] - k[1])}%;left:${(-100 * k[0]) / (k[2] - k[0])}%;top:${(-100 * k[1]) / (k[3] - k[1])}%` : "";
    return `<div class="likop"><img src="${t.rasm}" alt="${t.nom}" style="${s}"${dangasa ? ' loading="lazy"' : ""}></div>`;
  };
  const jadvalTaom = O.menyu.filter((t) => t.tur !== "yonida" && t.id !== "non");
  $("#yollar").innerHTML = jadvalTaom
    .map((t) => `<div class="qator" data-id="${t.id}"><span style="left:${foiz(t.vaqt[0])}%;width:${foiz(t.vaqt[1]) - foiz(t.vaqt[0])}%">${t.nom}</span></div>`)
    .join("");
  const belgilar = [];
  for (let s = O.ochilish; s <= O.yopilish; s += 3) belgilar.push(s);
  $("#soatlar").innerHTML = belgilar.map((s) => `<span>${soat(s)}</span>`).join("");

  let tanlangan = null; // null = haqiqiy vaqt
  let oxirgiRasm = "";
  function kunniChiz() {
    const jonli = tanlangan === null;
    const real = hozirgi();
    const v = jonli ? real : tanlangan;
    const ochiq = ochiqmi(v);
    const korsat = ochiq ? v : O.ochilish;
    const payt = O.kun.find((k) => korsat >= k.dan && korsat < k.gacha) || O.kun[0];
    const t = taomTop(payt.taom);

    $("#sarlavha").textContent = ochiq ? payt.sarlavha : `Soat ${soat(O.ochilish)} da issiq ${t.nom.toLowerCase()}`;
    $("#holat").textContent = !ochiq
      ? `Hozir ${soat(real)}, yopiqmiz`
      : jonli ? `Hozir ${soat(v)}, ochiqmiz. ${soat(O.yopilish)} gacha kutamiz` : `Soat ${soat(v)} da kelsangiz`;
    $("#hozirNarx").textContent = `${t.nom}, ${som(t.narx)}`;
    $("#hozirIzoh").textContent = t.izoh;
    if (oxirgiRasm !== t.rasm) {
      const r = $("#hozirRasm");
      r.innerHTML = likop(t);
      if (oxirgiRasm) r.firstElementChild.classList.add("yangi");
      oxirgiRasm = t.rasm;
    }
    surgich.value = korsat;
    const x = foiz(korsat);
    $("#igna").style.left = x + "%";
    $("#ignaVaqt").textContent = soat(korsat);
    $("#ignaVaqt").style.translate = `${-Math.min(100, Math.max(0, x))}% 0`;
    surgich.setAttribute("aria-valuetext", `${soat(korsat)}, ${payt.sarlavha}`);
    $$(".qator").forEach((q) => q.classList.toggle("tayyor", tayyormi(taomTop(q.dataset.id), korsat)));
    $("#hozirga").hidden = jonli;
    $("#surish").hidden = !jonli;
  }
  surgich.addEventListener("input", () => { tanlangan = +surgich.value; kunniChiz(); });
  $("#hozirga").addEventListener("click", () => { tanlangan = null; kunniChiz(); surgich.focus({ preventScroll: true }); });

  /* ---- Dasturxon holati ---- */
  let savat = {};
  try { savat = JSON.parse(localStorage.getItem("dasturxon")) || {}; } catch {}
  for (const id in savat) if (!taomTop(id) || !(savat[id] > 0)) delete savat[id];
  const jami = () => Object.entries(savat).reduce((s, [id, n]) => s + taomTop(id).narx * n, 0);
  const sanoq = (t) => {
    const n = savat[t.id];
    return n
      ? `<div class="sanoq"><button data-kam="${t.id}" aria-label="${t.nom}: bitta kam">−</button><output>${n}</output><button data-kop="${t.id}" aria-label="${t.nom}: bitta ko’p">+</button></div>`
      : `<div class="sanoq"><button class="qosh" data-kop="${t.id}" aria-label="${t.nom}ni dasturxonga qo’shish">Qo’shish</button></div>`;
  };

  /* ---- Menyu ---- */
  let filtr = "hammasi";
  const filtrlar = [["hammasi", "Hammasi"], ["hozir", "Hozir tayyor"], ["arzon", "20 000 so’mgacha"], ...Object.entries(O.turlar)];
  $("#filtr").innerHTML = filtrlar.map(([k, n]) => `<button data-f="${k}" aria-pressed="${k === filtr}">${n}</button>`).join("");
  $("#filtr").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    filtr = b.dataset.f;
    $$("#filtr button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    menyuniChiz();
  });
  function menyuniChiz() {
    const v = hozirgi();
    const ochiq = ochiqmi(v);
    const royxat = O.menyu.filter((t) =>
      filtr === "hammasi" ? true : filtr === "hozir" ? ochiq && tayyormi(t, v) : filtr === "arzon" ? t.narx <= 20000 : t.tur === filtr);
    $("#taomlar").innerHTML = royxat.length
      ? royxat.map((t) => {
          const bor = ochiq && tayyormi(t, v);
          return `<article class="taom">
            <div class="taom-rasm">${likop(t, true)}<span class="belgi${bor ? " bor" : ""}">${bor ? "Hozir tayyor" : `${soat(t.vaqt[0])} dan ${soat(t.vaqt[1])} gacha`}</span></div>
            <div class="taom-nom"><h3>${t.nom}</h3><span class="narx">${som(t.narx)}</span></div>
            <p class="mayda">${t.vazn}. Kutish ${t.kutish} daqiqa</p>
            <p>${t.izoh}</p>
            <details><summary>Tarkibi</summary><p>${t.tarkib}.</p></details>
            <div data-sanoq="${t.id}">${sanoq(t)}</div>
          </article>`;
        }).join("")
      : `<p class="bosh">Oshxona hozir yopiq. ${soat(O.ochilish)} da ochamiz, ungacha to’liq menyuni ko’rib turing.</p>`;
  }

  /* ---- Chek ---- */
  const matn = () =>
    `Assalomu alaykum! ${O.nom} uchun dasturxon:\n` +
    Object.entries(savat).map(([id, n]) => `${taomTop(id).nom} x ${n}`).join("\n") +
    `\nJami: ${som(jami())}`;
  function chekniChiz() {
    const ids = Object.keys(savat);
    const dona = ids.reduce((s, id) => s + savat[id], 0);
    $("#chek").innerHTML = ids.length
      ? `<ul>${ids.map((id) => { const t = taomTop(id); return `<li><span>${t.nom}</span>${sanoq(t)}<b>${som(t.narx * savat[id])}</b></li>`; }).join("")}</ul>
         <p class="jami"><span>Jami</span><span>${som(jami())}</span></p>
         <p class="mayda">${kishi} kishiga bo’lsangiz, har biriga ${som(Math.round(jami() / kishi / 100) * 100)}</p>
         <div class="yol"><a class="btn asosiy" target="_blank" rel="noopener" href="https://t.me/${O.telegram}?text=${encodeURIComponent(matn())}">Telegramdan yuborish</a>
         <button class="btn hoshiya" id="nusxa">Ro’yxatni nusxalash</button></div>
         <button class="matnli" id="tozala">Dasturxonni yig’ishtirish</button>`
      : `<p><b>Dasturxon hali bo’sh.</b></p><p>Menyudan taom qo’shing yoki kishilar sonini tanlab, “Dasturxon tuzib ber” tugmasini bosing. Ro’yxat shu telefonda saqlanib turadi.</p>`;
    $("#pastkiMatn").textContent = `${dona} ta taom, ${som(jami())}`;
    pastkini();
  }
  const korinadi = new Set(); // birinchi ekran yoki dasturxon ko‘rinib tursa, pastki panel yashirinadi
  const pastkini = () => { $("#pastki").hidden = korinadi.size > 0 || !Object.keys(savat).length; };
  const kuzatuv = new IntersectionObserver((r) => {
    r.forEach((e) => korinadi[e.isIntersecting ? "add" : "delete"](e.target));
    pastkini();
  });
  kuzatuv.observe($("#hozir"));
  kuzatuv.observe($("#dasturxon"));

  function yangila() {
    try { localStorage.setItem("dasturxon", JSON.stringify(savat)); } catch {}
    $$("[data-sanoq]").forEach((e) => (e.innerHTML = sanoq(taomTop(e.dataset.sanoq))));
    chekniChiz();
  }

  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const id = b.dataset.kop || b.dataset.kam;
    if (id) {
      const kop = !!b.dataset.kop;
      const idish = b.closest("#chek") ? "#chek" : "#taomlar";
      savat[id] = (savat[id] || 0) + (kop ? 1 : -1);
      if (savat[id] < 1) delete savat[id];
      yangila();
      // qayta chizilgach fokus yo‘qolmasin
      ($(`${idish} [data-${kop ? "kop" : "kam"}="${id}"]`) || $(`${idish} [data-kop="${id}"]`))?.focus({ preventScroll: true });
    } else if (b.id === "tozala") {
      savat = {};
      yangila();
    } else if (b.id === "nusxa") {
      try { await navigator.clipboard.writeText(matn()); b.textContent = "Nusxalandi"; }
      catch { b.textContent = "Nusxalanmadi, Telegramdan yuboring"; }
    }
  });

  /* ---- Necha kishi ---- */
  let kishi = 4;
  const kishiniQoy = (n) => { kishi = Math.min(30, Math.max(1, n)); $("#kishi").textContent = kishi; chekniChiz(); };
  $("#kishiKam").addEventListener("click", () => kishiniQoy(kishi - 1));
  $("#kishiKop").addEventListener("click", () => kishiniQoy(kishi + 1));
  $("#terib").addEventListener("click", () => {
    const v = tanlangan ?? hozirgi();
    const payt = ochiqmi(v) ? v : 12; // yopiq paytda tushlik uchun tuzamiz
    const kunlik = O.kun.find((k) => payt >= k.dan && payt < k.gacha);
    let asosiylar = O.menyu.filter((t) => t.asosiy && tayyormi(t, payt));
    asosiylar.sort((a, b) => (b.id === kunlik?.taom) - (a.id === kunlik?.taom));
    asosiylar = asosiylar.slice(0, kishi > 2 ? 2 : 1);
    savat = {};
    if (asosiylar.length) for (let i = 0; i < kishi; i++) {
      const t = asosiylar[i % asosiylar.length];
      savat[t.id] = (savat[t.id] || 0) + (t.birKishiga || 1);
    }
    const qosh = (id, n) => { if (taomTop(id) && tayyormi(taomTop(id), payt)) savat[id] = n; };
    qosh("somsa", asosiylar.length ? kishi : kishi * 2);
    qosh("achichuk", Math.ceil(kishi / 2));
    qosh("non", Math.ceil(kishi / 3));
    qosh("choy", Math.ceil(kishi / 3));
    yangila();
    if (innerWidth <= 760) $("#chek").scrollIntoView({ block: "start" });
  });

  /* ---- Xarita ---- */
  const xaritalar = {
    yandex: `https://yandex.uz/map-widget/v1/?ll=${O.lng}%2C${O.lat}&z=16&pt=${O.lng}%2C${O.lat}%2Cpm2rdm`,
    google: `https://maps.google.com/maps?q=${joy}&z=16&output=embed`,
  };
  $("#xarita").src = xaritalar.yandex;
  $$("[data-xarita]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-xarita]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    $("#xarita").src = xaritalar[b.dataset.xarita];
  }));

  /* ---- Qidiruv tizimlari uchun (faqat haqiqiy ma’lumot kiritilganda) ---- */
  if (!O.namuna) {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Restaurant", name: O.nom, telephone: O.telefon, servesCuisine: "Uzbek",
      address: { "@type": "PostalAddress", streetAddress: O.manzil, addressLocality: O.shahar, addressCountry: "UZ" },
      geo: { "@type": "GeoCoordinates", latitude: O.lat, longitude: O.lng },
      openingHours: `Mo-Su ${soat(O.ochilish).padStart(5, "0")}-${soat(O.yopilish).padStart(5, "0")}`,
      hasMenu: { "@type": "Menu", hasMenuItem: O.menyu.map((t) => ({ "@type": "MenuItem", name: t.nom, description: t.izoh, offers: { "@type": "Offer", price: t.narx, priceCurrency: "UZS" } })) },
    });
    document.head.append(s);
  }

  /* ---- Parallaks: masalliqlar va likoplar sichqoncha va varaqlashga qarab siljiydi ---- */
  const suzuvchi = [...$$("[data-chuq]")].map((e) => ({ e, ota: e.closest("section"), c: +e.dataset.chuq, b: +(e.dataset.burch || 0) }));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let mx = 0, my = 0, x = 0, y = 0, sy = scrollY, yuryapti = false;
    const chiz = () => {
      x += (mx - x) * 0.08; y += (my - y) * 0.08; sy += (scrollY - sy) * 0.14;
      const farq = scrollY - sy;
      const orinlar = suzuvchi.map((s) => s.ota.getBoundingClientRect());
      suzuvchi.forEach((s, i) => {
        const o = orinlar[i];
        if (o.bottom < -300 || o.top > innerHeight + 300) return;
        const yol = o.top + farq + (s.ota.id === "hozir" ? 0 : o.height / 2 - innerHeight / 2);
        const siljish = Math.max(-500, Math.min(500, yol));
        s.e.style.transform = `translate3d(${x * s.c * 60}px, ${y * s.c * 60 + siljish * s.c * 0.3}px, 0) rotate(${s.b - siljish * s.c * 0.05}deg)`;
      });
      yuryapti = Math.abs(mx - x) + Math.abs(my - y) > 0.002 || Math.abs(farq) > 0.5;
      if (yuryapti) requestAnimationFrame(chiz);
    };
    const boshla = () => { if (!yuryapti) { yuryapti = true; requestAnimationFrame(chiz); } };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      mx = 0.5 - e.clientX / innerWidth; my = 0.5 - e.clientY / innerHeight; boshla();
    }, { passive: true });
    addEventListener("scroll", boshla, { passive: true });
    addEventListener("resize", boshla);
    boshla();
  } else suzuvchi.forEach((s) => (s.e.style.transform = `rotate(${s.b}deg)`));
  const tepa = () => $(".top").classList.toggle("yopishgan", scrollY > 40);
  addEventListener("scroll", tepa, { passive: true });
  tepa();

  $("#yonLikop").innerHTML = likop(taomTop("achichuk") || O.menyu[0]);
  $("#dxLikop").innerHTML = likop(taomTop("manti") || O.menyu[0], true);
  kunniChiz();
  menyuniChiz();
  chekniChiz();
  let oxirgiSoat = Math.floor(hozirgi());
  setInterval(() => {
    if (tanlangan === null) kunniChiz();
    const s = Math.floor(hozirgi());
    if (s !== oxirgiSoat) { oxirgiSoat = s; menyuniChiz(); }
  }, 30000);
})();
