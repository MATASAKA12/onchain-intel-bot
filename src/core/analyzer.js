import { calculateRisk } from "./scoring/riskScore.js";
import { calculateConfidence } from "./scoring/confidenceScore.js";
import { sendAlert } from "../services/telegram.service.js";

export function analyzeToken(
  tokenSignals,
  liquidityContext = {}
) {
  const totalSignals = Object.keys(tokenSignals).length;
  const hitSignals = Object.values(tokenSignals).filter(Boolean).length;

  const risk = calculateRisk(tokenSignals, liquidityContext);
  const confidence = calculateConfidence(tokenSignals);


  if (risk >= 7 && confidence >= 70) {
    sendAlert(
      `🚨 HIGH RISK TOKEN DETECTED
Risk: ${risk}/10
Confidence: ${confidence}%`
    );
  }

  return { risk, confidence };
}


