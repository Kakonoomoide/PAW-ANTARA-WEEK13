const bot = require("../config/telegram");

const registerStartHandler = require("./handlers/start.handler");
const registerStokHandler = require("./handlers/stok.handler");

function startBot() {
  if (!bot) {
    console.warn(
      "⚠️  Bot Telegram gak jalan (TELEGRAM_BOT_TOKEN belum diset di .env)",
    );
    return;
  }

  registerStartHandler(bot);
  registerStokHandler(bot);

  bot.on("polling_error", (err) => {
    console.error("Polling error:", err.message);
  });

  console.log(
    "🤖 Bot Telegram aktif (long polling) - mode admin: notifikasi order + cek stok",
  );

  // --- MODE WEBHOOK (uncomment blok ini & comment polling_error + log di atas kalo mau pake webhook) ---
  // const webhookBaseUrl = (process.env.WEBHOOK_URL || "").replace(/\/+$/, "");
  // if (!webhookBaseUrl) {
  //   console.warn("⚠️  WEBHOOK_URL belum diset di .env, webhook Telegram gak bisa didaftarin");
  //   return;
  // }
  //
  // const webhookPath = "/api/telegram/webhook";
  // const webhookOptions = process.env.TELEGRAM_WEBHOOK_SECRET
  //   ? { secret_token: process.env.TELEGRAM_WEBHOOK_SECRET }
  //   : {};
  //
  // // Catatan: di node-telegram-bot-api nama method-nya `setWebHook` (H besar)
  // bot
  //   .setWebHook(`${webhookBaseUrl}${webhookPath}`, webhookOptions)
  //   .then(() => {
  //     console.log(`🤖 Bot Telegram aktif (webhook) -> ${webhookBaseUrl}${webhookPath}`);
  //   })
  //   .catch((err) => {
  //     console.error("Gagal set webhook Telegram:", err.message);
  //   });
}

module.exports = startBot;
