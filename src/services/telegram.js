import axios from "axios";

function getTelegramConfig() {
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  if (!BOT_TOKEN || !CHAT_ID) {
    console.log("⚠️ Telegram not configured - set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID");
    return null;
  }

  return {
    BOT_TOKEN,
    CHAT_ID,
    TELEGRAM_API: `https://api.telegram.org/bot${BOT_TOKEN}`
  };
}

/**
 * Send a message to Telegram
 */
export async function sendMessage(text, options = {}) {
  const config = getTelegramConfig();
  if (!config) return false;

  try {
    const response = await axios.post(`${config.TELEGRAM_API}/sendMessage`, {
      chat_id: config.CHAT_ID,
      text,
      parse_mode: options.parseMode || "Markdown",
      disable_web_page_preview: options.disablePreview || false
    });

    console.log("✅ Telegram message sent");
    return response.data;
  } catch (error) {
    console.error("❌ Telegram error:", error.response?.data || error.message);
    return false;
  }
}

/**
 * Send an alert message
 */
export async function sendAlert(message) {
  return sendMessage(message);
}

/**
 * Send startup notification
 */
export async function sendStartupNotification(block) {
  const message = 
`🤖 *On-Chain Intel Bot Started*

⛓️ Connected to blockchain
📦 Current Block: \`${block}\`
⏰ Time: ${new Date().toISOString()}

✅ Bot is now monitoring for signals...`;

  return sendMessage(message);
}

/**
 * Send high risk token alert
 */
export async function sendHighRiskAlert({ token, risk, confidence, signals }) {
  const signalList = Object.entries(signals)
    .filter(([_, value]) => value === true)
    .map(([key]) => `• ${key}`)
    .join("\n");

  const message = 
`🚨 *HIGH RISK TOKEN DETECTED*

📍 *Token:* \`${token}\`
⚠️ *Risk Score:* ${risk}/10
📊 *Confidence:* ${confidence}%

*Active Signals:*
${signalList || "None"}

⏰ ${new Date().toISOString()}`;

  return sendMessage(message);
}

/**
 * Send liquidity alert
 */
export async function sendLiquidityAlert({ token, type, details }) {
  const message = 
`💧 *LIQUIDITY ALERT*

📍 *Token:* \`${token}\`
📋 *Type:* ${type}
📝 *Details:* ${details}

⏰ ${new Date().toISOString()}`;

  return sendMessage(message);
}

/**
 * Send approval warning
 */
export async function sendApprovalAlert({ token, owner, approvals }) {
  const message = 
`⚠️ *PRE-LP APPROVAL DETECTED*

📍 *Token:* \`${token}\`
👤 *Owner:* \`${owner}\`
🔐 *Approvals:* 
\`\`\`
${JSON.stringify(approvals, null, 2)}
\`\`\`

⏰ ${new Date().toISOString()}`;

  return sendMessage(message);
}

