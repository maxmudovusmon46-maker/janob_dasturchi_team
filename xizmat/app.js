(() => {
  const S = window.SAYT;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const tinch = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const som = (n) => n.toString().replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0so’m";
  const pul = (x) => `${x.toString().replace(/\B(?=(\d{3})+$)/g, "\u00a0")}$`;
  const qisq = (x, a, b) => Math.min(b, Math.max(a, x));

  /* ---- Matnlar ---- */
  $$("[data-brend]").forEach((e) => (e.textContent = S.brend));
  document.title = `${S.brend}: Telegram bot, landing sahifa va sayt`;
  $("#namuna").hidden = !S.namuna;
  $("#ishlarR").innerHTML = S.ishlar.map((i) => `<a class="ish nurli"${i.havola ? ` href="${i.havola}"` : ""} data-nom="${i.nom}"><span class="ish-rasm"><img src="${i.rasm}" alt="${i.nom}: ${i.tur}, birinchi ekran" loading="lazy" width="1280" height="960"></span><span class="ish-matn"><b>${i.nom}</b><span>${i.tur}</span><span>${i.izoh}</span></span>${i.havola ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>` : ""}</a>`).join("");
  $("#tartib").innerHTML = S.tartib.map(([a, b], i) => `<li><i>${i + 1}</i><div><h3>${a}</h3><p>${b}</p></div></li>`).join("");
  $("#savollar").innerHTML = S.savollar.map(([a, b]) => `<details><summary>${a}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></summary><p>${b}</p></details>`).join("");

  /* ---- Ish shu sahifaning o'zida, jonli oynada ochiladi ---- */
  const dl = $("#korish"), fr = $("#korish iframe");
  $("#ishlarR").addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !dl.showModal) return;
    e.preventDefault();
    $("#korishNom").textContent = fr.title = a.dataset.nom;
    fr.src = a.getAttribute("href");
    dl.showModal();
    document.documentElement.style.overflow = "hidden";
  });
  dl.addEventListener("close", () => { fr.removeAttribute("src"); document.documentElement.style.overflow = ""; });
  dl.addEventListener("click", (e) => { if (e.target === dl || e.target.closest("button, a")) dl.close(); });

  /* ---- Halqalar ---- */
  let mx = 0, sx = 0, boshi = null;
  const R1 = (w) => qisq(w * 0.39, 210, 590);
  halqaYasa($("#tong"), (t, w) => {
    if (boshi === null) boshi = t;
    const k = tinch ? 9 : t - boshi, kir = 1 - Math.pow(1 - qisq((k - 0.25) / 2.6, 0, 1), 3), s = tinch ? 0 : scrollY / innerHeight;
    sx += (mx - sx) * 0.05;
    const R = R1(w) * (0.94 + 0.06 * kir + s * 0.05);
    return { cx: w / 2, cy: $("#ufq").offsetTop + 50 + R1(w) - s * 26, R, nur: kir,
      a: Math.PI - (Math.PI / 2) * kir + (tinch ? 0 : Math.sin(t * 0.45) * 0.16 * kir) - s * 0.75 - sx * 0.5,
      kuch: 1.02 * qisq(k / 0.9, 0, 1), keng: 0.4 + 0.42 * kir };
  }, tinch);
  halqaYasa($("#quyosh"), (t, w, h) => ({ cx: w / 2, cy: h / 2, R: Math.min(w * 0.46, h * 0.4), a: tinch ? 1.2 : t * 0.35 - sx, kuch: 1.05, keng: 1.05 }), tinch);

  /* ---- Sichqoncha nuri ---- */
  const kr = $("#kursor");
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX / innerWidth - 0.5;
    if (!tinch) { kr.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; kr.classList.add("bor"); }
    $$(".nurli").forEach((k) => { const r = k.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) { k.style.setProperty("--x", e.clientX - r.left + "px"); k.style.setProperty("--y", e.clientY - r.top + "px"); } });
  }, { passive: true });

  /* ---- Jonli bot ---- */
  const taomlar = [["Kruassan va qahva", 38000], ["Tuxumli non", 29000], ["Asalli blinchik", 34000]];
  const oqim = $("#xabarlar"), tug = $("#tugmalar");
  let navbat = 0, tushum = 0, raqam = 0, tur = 0;
  const kut = (ms) => new Promise((r) => setTimeout(r, tinch ? 0 : ms));
  const yoz = (matn, kim) => { const e = document.createElement("p"); e.className = kim; e.textContent = matn; oqim.append(e); oqim.scrollTop = 1e6; return e; };
  async function bot(matn, variant) {
    const n = tur; tug.replaceChildren();
    const y = yoz("", "bot yozyapti"); y.innerHTML = "<i></i><i></i><i></i>"; y.setAttribute("aria-hidden", "true");
    await kut(650); y.remove();
    if (n !== tur) return;
    yoz(matn, "bot");
    tug.replaceChildren(...variant.map(([m, f, asosiy]) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = m; if (asosiy) b.className = "asosiy";
      b.addEventListener("click", () => { const fokus = document.activeElement === b; if (!asosiy) yoz(m, "men"); Promise.resolve(f()).then(() => fokus && tug.querySelector("button")?.focus({ preventScroll: true })); });
      return b;
    }));
    oqim.scrollTop = 1e6;
  }
  const boshla = () => bot("Xayrli tun! Ertalabki nonushtaga nima olib boraylik?", taomlar.map((t) => [`${t[0]}, ${som(t[1])}`, () => nechta(t)]));
  const nechta = (t) => bot("Nechta?", [1, 2, 4].map((n) => [`${n} ta`, () => qachon(t, n)]));
  const qachon = (t, n) => bot("Soat nechada yetkazamiz?", ["07:30", "08:00", "09:00"].map((v) => [v, () => tayyor(t, n, v)]));
  async function tayyor(t, n, v) {
    const jami = t[1] * n; raqam++;
    const p = bot(`Qabul qilindi! ${n} ta ${t[0].toLowerCase()}, soat ${v}. Jami ${som(jami)}.`, [
      ["Yana buyurtma berish", () => { tur++; oqim.replaceChildren(); return boshla(); }],
      ["Menga ham shunday bot kerak", () => { const r = $("#reja-bot"); r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); $("#narx").scrollIntoView({ behavior: tinch ? "auto" : "smooth" }); }, true]]);
    await kut(900);
    const li = document.createElement("li");
    li.innerHTML = `<i>${raqam}</i><p><b>${n} ta ${t[0].toLowerCase()}</b><span>Soat ${v} ga, 03:${14 + raqam} da keldi</span></p><strong>${som(jami)}</strong>`;
    $("#buyurtmalar").prepend(li);
    while ($("#buyurtmalar").children.length > 4) $("#buyurtmalar").lastChild.remove();
    $("#uyqu").textContent = "Buyurtma tushdi. Siz hali ham uxlayapsiz";
    $(".panel").classList.remove("keldi"); void $(".panel").offsetWidth; $(".panel").classList.add("keldi");
    const dan = tushum, ga = (tushum += jami), b = performance.now(), nv = ++navbat;
    const san = (h) => { if (nv !== navbat) return; const q = tinch ? 1 : qisq((h - b) / 900, 0, 1); $("#tushum").textContent = som(Math.round((dan + (ga - dan) * (1 - Math.pow(1 - q, 3))) / 1000) * 1000); if (q < 1) requestAnimationFrame(san); };
    requestAnimationFrame(san);
    return p;
  }
  boshla();

  /* ---- Hisoblagich ---- */
  $("#rejalar").innerHTML = S.xizmatlar.map((x) => `<label class="reja nurli"><input type="radio" id="reja-${x.id}" name="reja" value="${x.id}"${x.tavsiya ? " checked" : ""}><span class="reja-ichi"><b>${x.nom}</b><strong>${pul(x.narx)}</strong><span class="reja-izoh">${x.izoh}</span><span class="royxat">${x.kiradi.map((k) => `<span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3.4 3.4L15 7"/></svg>${k}</span>`).join("")}</span><span class="belgi"></span></span></label>`).join("");
  $("#qosh").innerHTML = S.qoshimcha.map((q, i) => `<label class="qoshim"><input type="checkbox" name="qosh" value="${i}"><span><b>${q.nom}</b><span>${q.narx ? "+" + pul(q.narx) : "kelishiladi"}</span></span></label>`).join("");
  const forma = $("#forma");
  const hisobla = () => {
    const x = S.xizmatlar.find((q) => q.id === forma.elements.reja.value), q = $$('[name="qosh"]:checked').map((e) => S.qoshimcha[e.value]);
    return { x, q, jami: q.reduce((s, e) => s + (e.narx || 0), x.narx), kun: q.reduce((s, e) => s + (e.kun || 0), x.kun) };
  };
  const korsat = () => {
    const h = hisobla();
    $("#tanlandi").textContent = [h.x.nom, ...h.q.map((e) => e.nom)].join(", ");
    $("#jami").textContent = pul(h.jami); $("#kun").textContent = `${h.kun} kunda`;
    $("#alohida").textContent = h.q.some((e) => !e.narx) ? "Til versiyasining narxi yozishmada kelishiladi." : "";
    havolaQoy();
    $$(".reja").forEach((r) => { const t = r.querySelector("input").checked; r.classList.toggle("tanlangan", t); r.querySelector(".belgi").textContent = t ? "Tanlandi" : "Tanlash"; });
    $("#natija").replaceChildren();
  };
  // Tayyor xabar bilan Telegram havolasi. Tanlov o'zgarsa, havola ham yangilanadi
  const xabar = () => {
    const h = hisobla(), n = $("#nima").value.trim();
    return `Assalomu alaykum! ${h.x.nom} kerak.${n ? `\nBiznesim: ${n}` : ""}${h.q.length ? `\nQo’shimcha: ${h.q.map((a) => a.nom).join(", ")}` : ""}\nSaytdagi hisob: ${pul(h.jami)}, ${h.kun} kun.`;
  };
  function havolaQoy() { $("#yubor").href = `https://t.me/${S.telegram}?text=${encodeURIComponent(xabar())}`; }
  forma.addEventListener("change", (e) => { if (e.target.id !== "nima") korsat(); });
  $("#nima").addEventListener("input", havolaQoy);
  forma.addEventListener("submit", (e) => { e.preventDefault(); $("#yubor").click(); });
  $("#yubor").addEventListener("click", (e) => {
    if (!S.namuna) return;
    e.preventDefault();
    const p = document.createElement("p"), b = document.createElement("blockquote");
    p.textContent = "Namuna sahifa, hech kimga ketmadi. Haqiqiy saytda Telegram shu xabar bilan ochiladi:"; b.textContent = xabar();
    $("#natija").replaceChildren(p, b);
  });
  $$("[data-tg]").forEach((e) => { e.href = `https://t.me/${S.telegram}`; e.textContent = `@${S.telegram}`; });
  $$("[data-tel]").forEach((e) => { e.href = "tel:" + S.telefon.replace(/[^\d+]/g, ""); e.textContent = S.telefon; });
  korsat();

  /* ---- Telegram bot ichida ochilganda (Mini App) ---- */
  if (/tgWebApp(Data|Version|Platform)=/.test(location.hash)) {
    const s = document.createElement("script");
    s.src = "https://telegram.org/js/telegram-web-app.js";
    s.onload = () => {
      const W = window.Telegram?.WebApp;
      if (!W) return;
      W.ready(); W.expand();
      // eski Telegram versiyalarida bu imkoniyatlar bo'lmasligi mumkin
      for (const [f, q] of [["setHeaderColor", "#07080b"], ["setBackgroundColor", "#07080b"], ["disableVerticalSwipes"]]) try { W[f]?.(q); } catch {}
      document.addEventListener("click", (e) => {
        const a = e.target.closest('a[href^="https://t.me/"]');
        if (!a || e.defaultPrevented) return;
        e.preventDefault();
        W.openTelegramLink(a.href); // brauzerga chiqmay, to'g'ri chatni ochadi
      });
    };
    document.head.append(s);
  }

  /* ---- Tartib: yo'l aylantirgan sari yonadi ---- */
  const ol = $("#tartib"), li = [...ol.children];
  const yonsin = () => { const r = ol.getBoundingClientRect(), q = qisq((innerHeight * 0.62 - r.top) / r.height, 0, 1); ol.style.setProperty("--q", tinch ? 1 : q); li.forEach((e) => e.classList.toggle("yondi", tinch || e.getBoundingClientRect().top < innerHeight * 0.62)); $(".top").classList.toggle("pastda", scrollY > 30); };
  addEventListener("scroll", yonsin, { passive: true }); addEventListener("resize", yonsin); yonsin();
})();
