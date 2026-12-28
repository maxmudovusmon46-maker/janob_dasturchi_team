/* USMON.UZ Telegram boti (Vercel funksiyasi).
   Kerakli yagona sozlama: Vercel → Settings → Environment Variables → BOT_TOKEN
   Ulash: brauzerda /api/bot sahifasini bir marta ochish.
   Narx va xizmatlar xizmat/malumot.js dan olinadi. */
const crypto = require("crypto");
global.window = global.window || {};
require("../xizmat/malumot.js");
const S = global.window.SAYT;

const SAYT = "https://janobdasturchiteam.vercel.app";
const MANZIL = `${SAYT}/api/bot`;
const BUYRUQLAR = [["start", "Boshlash"], ["narxlar", "Xizmatlar va narxlar"], ["aloqa", "Biz bilan bog’lanish"]];

const TOKEN = () => (process.env.BOT_TOKEN || "").trim();
// Telegramdan boshqa hech kim botga soxta xabar yubora olmasligi uchun tokendan yasalgan maxfiy kalit
const kalit = () => crypto.createHash("sha256").update("usmon.uz:" + TOKEN()).digest("hex");

async function tg(usul, malumot) {
  const j = await (await fetch(`https://api.telegram.org/bot${TOKEN()}/${usul}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(malumot || {}),
  })).json();
  if (!j.ok) console.error(usul, j.error_code, j.description);
  return j;
}
const yoz = (chat, text, tugmalar) => tg("sendMessage", { chat_id: chat, text, ...(tugmalar && { reply_markup: { inline_keyboard: tugmalar } }) });

const saytTugma = { text: "Saytni ochish va narxni hisoblash", web_app: { url: SAYT } };
const xizmatlar = () => S.xizmatlar.map((x) => [{ text: `${x.nom}: ${x.narx}$, ${x.kun} kun`, callback_data: "x:" + x.id }]);
const chat = { text: `To’g’ridan-to’g’ri yozish`, url: `https://t.me/${S.telegram}` };

// Egasining ID raqami webhook manzilida saqlanadi, shuning uchun baza kerak emas
const webhook = (ega) => tg("setWebhook", {
  url: ega ? `${MANZIL}?ega=${ega}` : MANZIL, secret_token: kalit(), allowed_updates: ["message", "callback_query"],
});

const kim = (u) => [u.first_name, u.last_name].filter(Boolean).join(" ") + (u.username ? ` (@${u.username})` : "");
// Birinchi qatordagi #m raqam javob kimga borishini bildiradi
const egaga = (ega, u, matn) => yoz(ega, `#m${u.id}\n${kim(u)}\n\n${matn}`);

async function xabar(m, ega) {
  const u = m.from, id = m.chat.id, matn = (m.text || "").trim();
  if (m.chat.type !== "private" || !u || u.is_bot) return;

  // Egasi birinchi marta yozganda bot uni eslab qoladi
  if (!ega && (u.username || "").toLowerCase() === S.telegram.toLowerCase()) {
    const j = await webhook(u.id);
    return yoz(id, j.ok
      ? "Assalomu alaykum! Siz botning egasisiz, sizni eslab qoldim.\n\nEndi mijozlar yozsa, xabari shu yerga keladi. Javob berish uchun o’sha xabarga Reply qilib yozing, javobingiz mijozga boradi."
      : "Sizni egasi sifatida saqlab bo’lmadi. Birozdan keyin yana /start bosing.");
  }

  if (ega && String(u.id) === String(ega) && !matn.startsWith("/")) {
    const kimga = /^#m(\d+)/.exec(m.reply_to_message?.text || "")?.[1];
    if (!kimga) return yoz(id, "Mijozga javob berish uchun uning xabariga Reply qilib yozing.");
    const j = await tg("copyMessage", { chat_id: kimga, from_chat_id: id, message_id: m.message_id });
    return yoz(id, j.ok ? "Mijozga yuborildi." : "Yuborilmadi. Mijoz botni to’xtatgan bo’lishi mumkin.");
  }

  const buyruq = /^\/([a-z]+)/i.exec(matn)?.[1]?.toLowerCase();
  if (buyruq === "narxlar") return yoz(id, "Qaysi xizmat kerak? Bosing, ichida nima borligini ko’rasiz.", [...xizmatlar(), [saytTugma]]);
  if (buyruq === "aloqa") return yoz(id, `Telefon: ${S.telefon}\nTelegram: @${S.telegram}\n\nYoki savolingizni shu yerga yozing.`, [[chat]]);
  if (buyruq) return yoz(id, `Assalomu alaykum, ${u.first_name}! Bu ${S.brend}.\n\nBiznesingiz uchun Telegram bot, landing sahifa va saytlar yasaymiz. Kerakli xizmatni tanlang yoki savolingizni shu yerga yozing.`, [[saytTugma], ...xizmatlar(), [chat]]);

  // Oddiy xabar: egasiga yetkazamiz
  let yetdi = false;
  if (ega) {
    if (matn) yetdi = (await egaga(ega, u, matn.slice(0, 3800))).ok;
    else {
      yetdi = (await tg("copyMessage", { chat_id: ega, from_chat_id: id, message_id: m.message_id })).ok;
      if (yetdi) await egaga(ega, u, "Yuqoridagi faylni yubordi. Javobni shu xabarga Reply qiling.");
    }
  }
  return yetdi
    ? yoz(id, "Xabaringiz yetib bordi, tez orada shu yerda javob beramiz.")
    : yoz(id, "Xabarni yetkaza olmadim. Iltimos, to’g’ridan-to’g’ri yozing:", [[chat]]);
}

async function bosildi(q, ega) {
  await tg("answerCallbackQuery", { callback_query_id: q.id });
  const id = q.message?.chat?.id, [tur, nom] = (q.data || "").split(":"), x = S.xizmatlar.find((a) => a.id === nom);
  if (!id) return;
  if (tur === "x" && x) {
    return yoz(id, `${x.nom}\n${x.narx}$, ${x.kun} kunda tayyor\n\n${x.izoh}\n\n${x.kiradi.map((k) => "• " + k).join("\n")}`,
      [[{ text: "Buyurtma berish", callback_data: "b:" + x.id }], [{ text: "Boshqa xizmatlar", callback_data: "r:" }]]);
  }
  if (tur === "b" && x) {
    const yetdi = ega && (await egaga(ega, q.from, `YANGI BUYURTMA: ${x.nom}, ${x.narx}$`)).ok;
    return yetdi
      ? yoz(id, `Zo’r! ${x.nom} bo’yicha so’rovingiz yetib bordi.\n\nBiznesingiz nima bilan shug’ullanishini va telefon raqamingizni shu yerga yozing, siz bilan bog’lanamiz.`)
      : yoz(id, "Buyurtmani yetkaza olmadim. Iltimos, to’g’ridan-to’g’ri yozing:", [[chat]]);
  }
  return yoz(id, "Qaysi xizmat kerak?", [...xizmatlar(), [saytTugma]]);
}

// Brauzerda ochilganda botni ulaydi. Allaqachon ulangan bo'lsa, hech narsani buzmaydi
async function ula(almashtir) {
  if (!TOKEN()) return [503, "BOT_TOKEN hali kiritilmagan.\n\nVercel → Settings → Environment Variables bo’limiga BOT_TOKEN qo’shing va loyihani Redeploy qiling."];
  const men = await tg("getMe");
  if (!men.ok) return [502, "Token noto’g’ri. BotFather bergan tokenni tekshirib, Vercel’da BOT_TOKEN ni qayta kiriting va Redeploy qiling."];
  const eski = (await tg("getWebhookInfo")).result?.url || "";
  if (eski && !eski.startsWith(MANZIL) && !almashtir) return [409, `Diqqat: @${men.result.username} boshqa dasturga ulangan (${new URL(eski).host}).\nUni uzib, shu saytga ulash uchun manzil oxiriga ?almashtir=1 qo’shib oching.`];
  const ega = eski.startsWith(MANZIL) ? /[?&]ega=(\d+)/.exec(eski)?.[1] : undefined;
  const j = await webhook(ega);
  if (!j.ok) return [502, "Telegram botni ulashga ruxsat bermadi. Birozdan keyin sahifani yangilang."];
  await tg("setMyCommands", { commands: BUYRUQLAR.map(([command, description]) => ({ command, description })) });
  return [200, `Bot ulandi: @${men.result.username}\n\n${ega ? "Egasi saqlangan, hammasi tayyor." : `Oxirgi qadam: @${S.telegram} akkauntidan botga /start yuboring, shunda bot egasini taniydi.`}`];
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    const [kod, matn] = await ula(req.query?.almashtir === "1").catch((e) => (console.error(e.message), [500, "Xatolik. Birozdan keyin sahifani yangilang."]));
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.status(kod).send(matn);
  }
  if (!TOKEN() || req.headers["x-telegram-bot-api-secret-token"] !== kalit()) return res.status(403).send("");
  const a = req.body || {}, ega = /^\d+$/.test(req.query?.ega || "") ? req.query.ega : undefined;
  try {
    if (a.message) await xabar(a.message, ega);
    else if (a.callback_query) await bosildi(a.callback_query, ega);
  } catch (e) { console.error(e.message); }
  return res.status(200).send("ok"); // xato bo'lsa ham 200: Telegram bir xabarni qayta-qayta yubormasin
};
