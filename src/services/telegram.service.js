import axios from "axios";

const BOT = process.env.TELEGRAM_BOT_TOKEN;
const CHAT = process.env.TELEGRAM_CHAT_ID;

export async function sendAlert(message) {
  if (!BOT || !CHAT) {
    console.log("⚠️ Telegram not configured - skipping alert");
    return false;
  }

  try {
    await axios.post(
      `https://api.telegram.org/bot${BOT}/sendMessage`,
      {
        chat_id: CHAT,
        text: message,
        parse_mode: "Markdown"
      }
    );
    console.log("✅ Telegram alert sent");
    return true;
  } catch (error) {
    console.error("❌ Telegram error:", error.response?.data || error.message);
    return false;
  }
}

export async function sendTelegramAlert(text) {
  return sendAlert(text);
}

/* ==============================
   🔥 HIGH RISK ALERT (ADDED)
   ============================== */
export async function sendHighRiskAlert({
  token,
  risk,
  confidence,
  signals
}) {
  const message =
    `🚨 *HIGH RISK TOKEN DETECTED*\n\n` +
    `🪙 *Token:* \`${token}\`\n` +
    `⚠️ *Risk Score:* ${risk}\n` +
    `📈 *Confidence:* ${confidence}%\n\n` +
    `🔎 *Signals:*\n` +
    formatSignals(signals) +
    `\n⏰ *Time:* ${new Date().toISOString()}`;

  return sendAlert(message);
}

/* ==============================
   SIGNAL FORMATTER (INTERNAL)
   ============================== */
function formatSignals(signals = {}) {
  return Object.entries(signals)
    .map(([key, value]) => {
      const icon = value === true ? "✅" : value === false ? "❌" : "ℹ️";
      return `${icon} *${key}:* \`${value}\``;
    })
    .join("\n");
}

export async function sendStartupNotification(block) {
  const message =
    `🤖 *On-Chain Intel Bot Started*\n\n` +
    `⛓️ Connected to blockchain\n` +
    `📦 Current Block: \`${block}\`\n` +
    `⏰ Time: ${new Date().toISOString()}\n\n` +
    `✅ Bot is now monitoring for signals...`;

  return sendAlert(message);
}
