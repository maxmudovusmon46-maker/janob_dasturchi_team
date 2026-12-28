(() => {
  const SAYT = window.SAYT;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  // Namunada boshqa kursni ko'rish: manzil oxiriga #dasturlash yoki ?kurs=dasturlash
  const kursmi = (k) => SAYT.namuna && Object.hasOwn(SAYT.kurslar, k);
  const kursId = [location.hash.slice(1), new URLSearchParams(location.search).get("kurs")].find(kursmi) || SAYT.tanlangan;
  addEventListener("hashchange", () => { const k = location.hash.slice(1); if (kursmi(k) && k !== kursId) { scrollTo(0, 0); location.reload(); } });
  const K = SAYT.kurslar[kursId];
  const tinch = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Matn va rang ---- */
  document.documentElement.style.setProperty("--olov", K.rang);
  document.title = `${K.nom}: ${K.fan.toLowerCase()} kursi`;
  $('meta[name="description"]').content = K.izoh;
  $$("[data-nom]").forEach((e) => (e.textContent = K.nom));
  for (const id of ["sarlavha", "izoh", "narx", "narxIzoh", "darajaSavol", "manzil", "telefon"]) $("#" + id).textContent = K[id];
  $("#telefon").href = "tel:" + K.telefon.replace(/[^\d+]/g, "");
  $("#dastur").innerHTML = K.oylar.map(([a, b, c]) => `<section class="oy" data-kadr="oy"><div class="oy-matn"><p>${a}</p><h2>${b}</h2><p>${c}</p></div></section>`).join("");
  $("#shartlar").innerHTML = K.shartlar.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  $("#darajalar").innerHTML = K.darajalar.map((d, i) => `<label><input type="radio" name="daraja" value="${d}"${i ? "" : " checked"}><span>${d}</span></label>`).join("");
  $("#savollar").innerHTML = K.savollar.map(([s, j]) => `<details><summary>${s}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><p>${j}</p></details>`).join("");
  $("#namuna").hidden = !SAYT.namuna;
  $("#turlar").innerHTML = Object.entries(SAYT.kurslar).filter(([k]) => k !== kursId).map(([k, q]) => `<a href="#${k}">${q.fan}</a>`).join(", ");

  /* ---- Joylar ---- */
  let band = [...K.band], tanlangan = null, yuborildi = false;
  $("#joylar").innerHTML = Array.from({ length: 12 }, (_, i) => `<button type="button">${i + 1}</button>`).join("");
  const tugma = $$("#joylar button");
  let S = null;

  function holat() {
    const n = 12 - band.length;
    $("#sanoq").textContent = n ? `Guruhda 12 ta joy bor, ${n} tasi bo’sh. Yonib turganlari band, raqamlilarini bosing.` : "Bu guruhda bo’sh joy qolmadi. Qo’ng’iroq qiling, keyingi guruhga yozamiz.";
    tugma.forEach((b, i) => { const x = band.includes(i + 1); b.disabled = x; b.setAttribute("aria-label", `${i + 1}-joy, ${x ? "band" : "bo’sh"}`); });
    $$("[data-bosh]").forEach((e) => (e.textContent = n ? `${n} ta bo’sh joy` : "Bo’sh joy qolmadi"));
    $("#joy").classList.toggle("otirdi", tanlangan !== null);
    $("#ariza").hidden = tanlangan === null || yuborildi;
    $("#tayyor").hidden = !yuborildi;
    S?.holat(band, tanlangan);
  }
  function tanla(i) {
    if (i !== null) { $("#joyXato").textContent = ""; $("#joyNomi").textContent = `${i + 1}-joy yondi`; }
    tanlangan = i;
    S?.usti(-1);
    S?.ismYoz(i === null ? "" : $("#ism").value.trim());
    holat();
    if (i !== null) $("#joyNomi").focus({ preventScroll: true });
  }
  tugma.forEach((b, i) => {
    b.addEventListener("click", () => tanla(i));
    const us = (v) => () => { if (tanlangan === null) S?.usti(v); };
    b.addEventListener("pointerenter", us(i)); b.addEventListener("focus", us(i));
    b.addEventListener("pointerleave", us(-1)); b.addEventListener("blur", us(-1));
  });
  $("#boshqa").addEventListener("click", () => { const i = tanlangan; tanla(null); tugma[i].focus({ preventScroll: true }); });

  // Google jadvaldan band joylarni o'qish. O'qib bo'lmasa, malumot.js dagi ro'yxat qoladi
  if (SAYT.jadval) fetch(`${SAYT.jadval}?kurs=${encodeURIComponent(kursId)}`).then((j) => j.json())
    .then((j) => { if (Array.isArray(j.band)) { band = j.band.map(Number); holat(); } }).catch(() => {});

  /* ---- Ariza ---- */
  const ism = $("#ism"), tel = $("#tel");
  const xato = (id, m) => {
    $(`#${id}Xato`).textContent = m;
    if (m) $("#" + id).setAttribute("aria-invalid", "true"); else $("#" + id).removeAttribute("aria-invalid");
  };
  ism.addEventListener("input", () => { xato("ism", ""); S?.ismYoz(ism.value.trim()); });
  tel.addEventListener("input", () => {
    xato("tel", "");
    if (tel.selectionStart !== tel.value.length) return; // o'rtasini tuzatayotganda tegmaymiz
    let q = tel.value.replace(/\D/g, "");
    if (q.startsWith("998")) q = q.slice(3); else if ("998".startsWith(q)) q = "";
    tel.value = "+998 " + [q.slice(0, 2), q.slice(2, 5), q.slice(5, 7), q.slice(7, 9)].filter(Boolean).join(" ");
  });

  $("#ariza").addEventListener("submit", async (e) => {
    e.preventDefault();
    const b = $("#yubor");
    if (b.disabled) return;
    const f = new FormData(e.target), i = ism.value.trim(), t = tel.value.replace(/\D/g, "");
    xato("ism", i.length < 2 ? "Ismingizni yozing" : "");
    xato("tel", t.length !== 12 ? "Raqam to’liq emas. Namuna: +998 90 123 45 67" : "");
    $("#yuborXato").textContent = "";
    const yomon = $("#ariza [aria-invalid]");
    if (yomon) return yomon.focus();

    const joy = tanlangan + 1;
    if (SAYT.jadval) {
      b.disabled = $("#boshqa").disabled = true; b.textContent = "Yuborilmoqda";
      let j = null;
      try {
        // text/plain: Google skript boshqa turdagi so'rovni saytdan qabul qilmaydi
        j = await (await fetch(SAYT.jadval, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ kurs: kursId, ism: i, telefon: tel.value, joy, daraja: f.get("daraja"), sayt: f.get("sayt") }) })).json();
      } catch {}
      b.disabled = $("#boshqa").disabled = false; b.textContent = "Joyni band qilish";
      if (j?.sabab === "band") {
        band = (j.band || [...band, joy]).map(Number);
        tanla(null);
        $("#joyXato").textContent = `${joy}-joyni hozirgina band qilishdi. Boshqasini tanlang, yozganlaringiz saqlanib turibdi.`;
        return;
      }
      if (!j?.ok) { $("#yuborXato").textContent = "Ariza ketmadi. Internetni tekshirib, tugmani qayta bosing."; return; }
    }
    yuborildi = true;
    const h = document.createElement("h2"), p = document.createElement("p");
    h.textContent = `${i}, ${joy}-joy ${SAYT.jadval ? "sizniki" : "tanlandi"}`;
    p.textContent = SAYT.jadval
      ? `Ariza yetib keldi. ${tel.value} raqamiga qo’ng’iroq qilib, joyingizni tasdiqlaymiz.`
      : "Bu namunaviy sahifa, ariza hech qayerga ketmadi. Google jadval ulangach shu yerda tasdiq chiqadi.";
    $("#tayyor").replaceChildren(h, p);
    holat();
    $("#tayyor").focus({ preventScroll: true });
  });

  /* ---- Pastki tugma: birinchi ekrandan keyin, joy tanlashgacha ---- */
  {
    const korinadi = new Set();
    const io = new IntersectionObserver((r) => { r.forEach((e) => korinadi[e.isIntersecting ? "add" : "delete"](e.target)); $("#doimiy").classList.toggle("yoq", korinadi.size > 0); });
    ["#bosh .amal", "#joy", ".shart .btn", ".aloqa"].forEach((s) => io.observe($(s)));
  }

  /* ---- 3D ---- */
  try { if (window.THREE) S = window.plataYasa($("#uch"), K); } catch (e) { console.warn("3D ochilmadi:", e); }
  if (!S) document.body.classList.add("oddiy");
  holat();
  if (!S) return;

  const { kamera } = S;
  let W = 0, B = 0, tik = false;
  // az: burilish, el: balandlik, d: masofa, z: qarash nuqtasi, ox/oy: ekranda surilish, q: chip quvvati, n: burchak nuri
// c/e/p/u: matn soyasi chapda, o'ngda, pastda, tepada
  const kadr = (az, el, d, z, ox, oy, q, n, c = 0, e = 0, p = 0, u = 0) => ({ az, el, d, z, ox, oy, q, n, c, e, p, u });
  const kadrlar = () => {
    const a = W / B, keng = (m) => Math.max(m, (m * 1.62) / a); // tor ekranda uzoqlashadi
    return tik
      ? { bosh: kadr(0, 0.92, 21, 0.6, 0, -0.22, 0, 1, 0, 0, 0, 1), oy: [kadr(0.35, 0.75, 16, 0, 0, 0.21, 0.33, 0.5, 0, 0, 1), kadr(-0.4, 0.6, 13.5, 0, 0, 0.21, 0.67, 0.5, 0, 0, 1), kadr(0.25, 0.95, 11, 0, 0, 0.21, 1, 0.5, 0, 0, 1)],
          shart: kadr(0.5, 0.55, 13, 0, 0, 0.31, 1, 0.4, 0, 0, 1), joy: kadr(0, 1.3, 31, 0, 0, -0.055, 0.12, 0.45), tanla: kadr(0, 1.02, 11.5, 0, 0, 0.35, 1, 0.45, 0, 0, 1) }
      : { bosh: kadr(0, 0.9, keng(16.4), 0.42, 0, -0.205, 0, 1), oy: [kadr(0.38, 0.72, 9.6, 0, 0.25, 0, 0.33, 0.45, 0, 1), kadr(-0.42, 0.5, 7.8, 0, 0.25, 0, 0.67, 0.45, 0, 1), kadr(0.24, 0.92, 6.4, 0, 0.25, 0, 1, 0.45, 0, 1)],
          shart: kadr(0.6, 0.46, 6.4, 0, -0.24, 0, 1, 0.6, 1), joy: kadr(0, 1.22, keng(16.8), 0.42, 0, -0.115, 0.12, 0.6), tanla: kadr(0.16, 0.98, 6.6, 0, 0.23, 0, 1, 0.45, 0, 1) };
  };  const bekat = $$("[data-kadr]");
  let Q = null, nuqtalar = [];
  function olcham() {
    const w = document.documentElement.clientWidth, b = $("#uch").clientHeight;
    if (w !== W || b !== B) { W = w; B = b; tik = W / B < 0.85; document.body.classList.toggle("tik", tik); S.olcham(W, B, tik); Q = kadrlar(); holat(); }
    let n = 0;
    nuqtalar = bekat.map((e) => {
      const t = e.getBoundingClientRect(), y = t.top + scrollY, k = e.dataset.kadr;
      return { y: k === "joy" ? y + B * 0.72 : y + t.height / 2, k: k === "oy" ? Q.oy[n++] : Q[k] };
    });
  }
  const silliq = (t) => t * t * t * (t * (6 * t - 15) + 10);
  const v = new THREE.Vector3(), nish = new THREE.Vector3(), joyB = $("#joy"), oyMatn = $$(".oy-matn");
  let h = null, sx = 0, sy = 0, mx = 0, my = 0, oldin = 0;

  function kadrChiz(vaqt) {
    requestAnimationFrame(kadrChiz);
    const dt = Math.min(0.05, (vaqt - oldin) / 1000 || 0.016); oldin = vaqt;
    if (joyB.getBoundingClientRect().bottom < 0) return; // sahna ko'rinmaydi, chizmaymiz
    const orta = scrollY + B / 2;
    let i = 0;
    while (i < nuqtalar.length - 2 && orta > nuqtalar[i + 1].y) i++;
    const A = nuqtalar[i], Z = nuqtalar[i + 1];
    let t = silliq(Math.min(1, Math.max(0, (orta - A.y) / (Z.y - A.y))));
    if (tinch) t = Math.round(t);
    const oxirgi = i === nuqtalar.length - 2, otirdi = tanlangan !== null && oxirgi && t > 0.4;
    const m = {};
    for (const n in A.k) m[n] = otirdi ? Q.tanla[n] : A.k[n] + (Z.k[n] - A.k[n]) * t;
    if (!h) h = tinch ? { ...m } : { ...m, d: m.d * 1.35, el: m.el - 0.3, n: 0 };
    const tez = tinch ? 1 : 1 - Math.exp(-dt * 3.4);
    for (const n in h) h[n] += (m[n] - h[n]) * tez;
    sx += (mx - sx) * tez; sy += (my - sy) * tez;
    const az = h.az + sx * 0.12, el = Math.min(1.5, h.el + sy * 0.05);
    nish.set(0, 0, h.z);
    kamera.position.set(h.d * Math.sin(az) * Math.cos(el), h.d * Math.sin(el), h.z + h.d * Math.cos(az) * Math.cos(el));
    kamera.lookAt(nish);
    kamera.setViewOffset(W, B, h.ox * W, h.oy * B, W, B);
    kamera.updateMatrixWorld();
    S.quvvat = h.q; S.nur = h.n; S.soya = [h.c, h.e, h.p, h.u];
    S.chiz(tinch ? 1.3 : vaqt / 1000, tez, h.d);

    const tanlash = oxirgi && t > 0.8 && tanlangan === null;
    joyB.classList.toggle("yigildi", tanlash);
    if (oxirgi) S.joylar.forEach((q, k) => {
      v.copy(q.tepa).project(kamera);
      tugma[k].style.transform = `translate(${((v.x + 1) / 2) * W}px, ${((1 - v.y) / 2) * B}px) translate(-50%, -50%)`;
    });
    // telefonda matn chip ustiga chiqqanda so'nadi
    if (tik) oyMatn.forEach((e) => { const y = e.getBoundingClientRect().top / B; e.style.opacity = Math.min(1, Math.max(0, (y - 0.34) / 0.14)); });
    else if (oyMatn[0].style.opacity) oyMatn.forEach((e) => (e.style.opacity = ""));
  }
  addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" && !tinch) { mx = 0.5 - e.clientX / W; my = e.clientY / B - 0.5; } }, { passive: true });
  addEventListener("resize", olcham);
  new ResizeObserver(olcham).observe(document.body);
  document.fonts?.load('600 100px "Host Grotesk"').then(() => { S.ismYoz(tanlangan === null ? "" : ism.value.trim()); S.raqamlar(); olcham(); });
  olcham();

  // "Joy tanlash" plata to'liq ochilgan nuqtaga olib boradi
  $$('a[href="#joy"]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    scrollTo({ top: joyB.offsetTop + B * 0.32, behavior: tinch ? "auto" : "smooth" });
    if (a.classList.contains("skip")) tugma.find((b) => !b.disabled)?.focus({ preventScroll: true });
  }));
  requestAnimationFrame(kadrChiz);
})();
