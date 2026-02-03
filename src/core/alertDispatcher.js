import { sendHighRiskAlert } from "../services/telegram.js";
import { broadcast } from "../dashboard/socket.js";

export async function dispatchAlert({ token, risk, confidence, signals }) {
  // Send to Telegram
  await sendHighRiskAlert({ token, risk, confidence, signals });

  // Broadcast to dashboard
  broadcast({ token, risk, confidence, signals, ts: Date.now() });
}

