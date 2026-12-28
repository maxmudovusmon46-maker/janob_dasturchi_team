(() => {
  const SAYT = window.SAYT, kursId = SAYT.tanlangan, K = SAYT.kurslar[kursId];
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const tinch = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Matn va suratlar ---- */
  document.title = `${K.nom}: ${K.fan.toLowerCase()} kursi`;
  $('meta[name="description"]').content = `${K.sarlavha}. ${K.izoh}`;
  $$("[data-nom]").forEach((e) => (e.textContent = K.nom));
  for (const id of ["sarlavha", "izoh", "narx", "narxIzoh", "darajaSavol", "manzil", "telefon"]) $("#" + id).textContent = K[id];
  $("#telefon").href = "tel:" + K.telefon.replace(/[^\d+]/g, "");
  $$("[data-rasm]").forEach((e) => { const [u, a] = K.rasmlar[e.dataset.rasm]; e.innerHTML = `<img src="${u}" alt="${a}"${e.dataset.rasm === "bosh" ? ' fetchpriority="high"' : ' loading="lazy"'}>`; });
  $("#oylar").innerHTML = K.oylar.map(([a, b, c]) => `<li><p>${a}</p><h3>${b}</h3><p>${c}</p></li>`).join("");
  $("#usullar").innerHTML = K.usullar.map(([n, m, u]) => `<li><img src="${u}" alt="" loading="lazy" width="600" height="600"><h3>${n}</h3><p>${m}</p></li>`).join("");
  $("#shartlar").innerHTML = K.shartlar.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  $("#darajalar").innerHTML = K.darajalar.map((d, i) => `<label><input type="radio" name="daraja" value="${d}"${i ? "" : " checked"}><span>${d}</span></label>`).join("");
  $("#savollar").innerHTML = K.savollar.map(([s, j]) => `<details><summary>${s}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p>${j}</p></details>`).join("");
  $("#namuna").hidden = !SAYT.namuna;

  /* ---- Palma barglari ---- */
  const barg = (urug) => {
    const P = (t) => { const a = 1 - t; return [a * a * 20 + 2 * a * t * 150 + t * t * 560, a * a * 640 + 2 * a * t * 270 + t * t * 60]; };
    let s = "", q = urug; const rnd = () => (q = (q * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i <= 30; i++) for (const tom of [-1, 1]) {
      const t = 0.12 + (i / 30) * 0.88, [x, y] = P(t), [x2, y2] = P(Math.min(1.02, t + 0.02)), [x1, y1] = P(t - 0.02);
      const burchak = Math.atan2(y2 - y1, x2 - x1) + tom * (1.02 - t * 0.72 + (rnd() - 0.5) * 0.12);
      const u = (70 + 215 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.1)), 0.9)) * (0.92 + rnd() * 0.16), en = 8.5 + 5 * Math.sin(Math.PI * t);
      const c = Math.cos(burchak), n = Math.sin(burchak), eg = tom * u * 0.09;
      const N = (a, b) => `${(x + c * a - n * b).toFixed(1)} ${(y + n * a + c * b).toFixed(1)}`;
      s += `<path d="M${N(0, 0)}Q${N(u * 0.38, en - eg)} ${N(u, eg)}Q${N(u * 0.42, -en - eg)} ${N(0, 0)}z" fill="url(#g${urug}${tom > 0 ? "a" : "b"})"/><path d="M${N(0, 0)}Q${N(u * 0.4, -eg)} ${N(u * 0.96, eg)}" class="tomir"/>`;
    }
    return `<svg viewBox="-160 -170 900 840" aria-hidden="true"><defs><linearGradient id="g${urug}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4d5f43"/><stop offset="1" stop-color="#1a2820"/></linearGradient><linearGradient id="g${urug}b" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2c3d2e"/><stop offset="1" stop-color="#142019"/></linearGradient></defs>${s}<path d="M20 640Q150 270 560 60" class="band-shox"/></svg>`;
  };
  $$(".barg").forEach((e, i) => (e.innerHTML = barg(11 + i * 7)));
  if (!tinch) {
    const el = $$("[data-chuq]"); let kut = false;
    const sil = () => { kut = false; el.forEach((e) => { const r = e.parentElement.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) e.style.translate = `0 ${((r.top + r.height / 2 - innerHeight / 2) * +e.dataset.chuq).toFixed(1)}px`; }); };
    addEventListener("scroll", () => { if (!kut) { kut = true; requestAnimationFrame(sil); } }, { passive: true });
    sil();
  }

  /* ---- Shamlar ---- */
  let band = [...K.band], tanlangan = null;
  const boylar = [88, 62, 104, 74, 96, 58, 70, 100, 60, 92, 66, 84];
  $("#joylar").innerHTML = boylar.map((b, i) => `<button type="button" style="--b:${b}px;--k:${(i * 0.37) % 1}s"><span class="sham" aria-hidden="true"><i class="alanga"></i><i class="mum"></i></span><b>${i + 1}</b></button>`).join("");
  const tugma = $$("#joylar button"), ism = $("#ism"), tel = $("#tel");
  function holat() {
    const n = 12 - band.length;
    $("#sanoq").textContent = n ? `Guruhda 12 ta joy bor, ${n} tasi bo’sh. Yonib turgan shamlar band.` : "Bu guruhda bo’sh joy qolmadi. Qo’ng’iroq qiling, keyingi guruhga yozamiz.";
    $$("[data-bosh]").forEach((e) => (e.textContent = n ? `${n} ta bo’sh joy` : "Bo’sh joy qolmadi"));
    tugma.forEach((b, i) => {
      const x = band.includes(i + 1), m = i === tanlangan;
      b.disabled = x; b.classList.toggle("yoniq", x || m); b.classList.toggle("meniki", m);
      b.setAttribute("aria-pressed", m); b.setAttribute("aria-label", `${i + 1}-joy, ${x ? "band" : "bo’sh"}`);
    });
    $("#joyNomi").textContent = tanlangan === null ? "Joyni tanlang va yozib qoldiring" : `${tanlangan + 1}-joy sizniki bo’ladi`;
    $("#ismim").textContent = tanlangan === null ? "" : ism.value.trim() || `${tanlangan + 1}-joy`;
    $(".tokcha").classList.toggle("yorug", tanlangan !== null);
  }
  tugma.forEach((b, i) => b.addEventListener("click", () => { tanlangan = tanlangan === i ? null : i; $("#joyXato").textContent = ""; holat(); }));
  holat();

  // Google jadvaldan band joylarni o'qish. O'qib bo'lmasa, malumot.js dagi ro'yxat qoladi
  if (SAYT.jadval) fetch(`${SAYT.jadval}?kurs=${encodeURIComponent(kursId)}`).then((j) => j.json())
    .then((j) => { if (Array.isArray(j.band)) { band = j.band.map(Number); if (band.includes(tanlangan + 1)) tanlangan = null; holat(); } }).catch(() => {});

  /* ---- Ariza ---- */
  const xato = (id, m) => {
    $(`#${id}Xato`).textContent = m;
    if (m) $("#" + id).setAttribute("aria-invalid", "true"); else $("#" + id).removeAttribute("aria-invalid");
  };
  ism.addEventListener("input", () => { xato("ism", ""); holat(); });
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
    $("#joyXato").textContent = tanlangan === null ? "Avval bo’sh joyni tanlang: yonmagan shamni bosing." : "";
    if (tanlangan === null) { $("#joylar").scrollIntoView({ block: "center", behavior: tinch ? "auto" : "smooth" }); return tugma.find((x) => !x.disabled)?.focus({ preventScroll: true }); }
    const yomon = $("#ariza [aria-invalid]");
    if (yomon) return yomon.focus();

    const joy = tanlangan + 1;
    if (SAYT.jadval) {
      b.disabled = true; b.textContent = "Yuborilmoqda"; tugma.forEach((x) => (x.disabled = true));
      let j = null;
      try {
        // text/plain: Google skript boshqa turdagi so'rovni saytdan qabul qilmaydi
        j = await (await fetch(SAYT.jadval, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ kurs: kursId, ism: i, telefon: tel.value, joy, daraja: f.get("daraja"), sayt: f.get("sayt") }) })).json();
      } catch {}
      b.disabled = false; b.textContent = "Joyni band qilish"; holat();
      if (j?.sabab === "band") {
        band = (j.band || [...band, joy]).map(Number); tanlangan = null; holat();
        $("#joyXato").textContent = `${joy}-joyni hozirgina band qilishdi. Boshqasini tanlang, yozganlaringiz saqlanib turibdi.`;
        return $("#joylar").scrollIntoView({ block: "center", behavior: tinch ? "auto" : "smooth" });
      }
      if (!j?.ok) { $("#yuborXato").textContent = "Ariza ketmadi. Internetni tekshirib, tugmani qayta bosing."; return; }
    }
    const h = document.createElement("h3"), p = document.createElement("p");
    h.textContent = `${i}, ${joy}-joy ${SAYT.jadval ? "sizniki" : "tanlandi"}`;
    p.textContent = SAYT.jadval
      ? `Ariza yetib keldi. ${tel.value} raqamiga qo’ng’iroq qilib, joyingizni tasdiqlaymiz.`
      : "Bu namunaviy sahifa, ariza hech qayerga ketmadi. Google jadval ulangach shu yerda tasdiq chiqadi.";
    tugma.forEach((x) => (x.disabled = true));
    $("#tayyor").replaceChildren(h, p);
    $("#ariza").hidden = true; $("#tayyor").hidden = false;
    $("#tayyor").focus({ preventScroll: true });
  });

  /* ---- Pastki tugma: birinchi ekrandan keyin, joy tanlashgacha ---- */
  const korinadi = new Set();
  const io = new IntersectionObserver((r) => { r.forEach((e) => korinadi[e.isIntersecting ? "add" : "delete"](e.target)); $("#doimiy").classList.toggle("yoq", korinadi.size > 0); });
  ["#bosh .amal", "#joy", ".narx-ichi .btn", ".aloqa"].forEach((s) => io.observe($(s)));
})();
