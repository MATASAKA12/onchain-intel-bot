import "dotenv/config";
import { provider } from "./services/ethers.service.js";
import { sendStartupNotification } from "./services/telegram.js"; // ✅ ADD

import { startOwnerDetection, getOwner } from "./core/ownerDetector.js";
import { detectProxyAdmin } from "./core/proxyDetector.js";
import { detectMultisig } from "./core/multisigDetector.js";

import { ownershipSignals } from "./core/signals/ownershipSignals.js";
import { analyzeToken } from "./core/analyzer.js";
import { calculateRisk } from "./core/scoring/riskScore.js";
import { calculateConfidence } from "./core/scoring/confidenceScore.js";

import { profileWallet } from "./core/walletProfiler.js";
import { watchETH } from "./core/movementWatcher.js";
import { classifyWhale } from "./core/whaleClassifier.js";
import { dispatchAlert } from "./core/alertDispatcher.js";

import { getLiquidityContext } from "./core/liquidityDetector.js";
import { monitorLiquidity } from "./core/liquidityRugDetector.js";

// ==============================
// CONSTANTS
// ==============================
const TOKEN = "0xAE4a37d554C6D6F3E398546d8566B25052e0169C";
const PAIR  = "0xD1DbB2E56533C55C3A637D13C53aeEf65c5D5703";

// ==============================
// MAIN EXECUTION FLOW
// ==============================
async function main() {
  console.log("🚀 On-chain Intel Bot started");

  // ───────────────────────────
  // RPC CHECK
  // ───────────────────────────
  const block = await provider.getBlockNumber();
  console.log("⛓️ Connected | Block:", block);

  // ✅ TELEGRAM STARTUP CONFIRMATION
  await sendStartupNotification(block);

  // ───────────────────────────
  // OWNER DETECTION
  // ───────────────────────────
  const ownerInfo = await getOwner(TOKEN, provider);
  console.log("👤 Owner info:", ownerInfo);

  // ───────────────────────────
  // LIQUIDITY CONTEXT
  // ───────────────────────────
  const liquidityContext = await getLiquidityContext(PAIR, provider);

  await monitorLiquidity(
    liquidityContext.pair,
    provider,
    liquidityContext.liquidityUSD
  );

  // ───────────────────────────
  // PROXY DETECTION
  // ───────────────────────────
  const proxyInfo = await detectProxyAdmin(TOKEN, provider);
  if (proxyInfo.isProxy) {
    console.log("🧠 Proxy admin detected:", proxyInfo.admin);
  }

  // ───────────────────────────
  // MULTISIG DETECTION
  // ───────────────────────────
  let multisig = null;
  if (proxyInfo.admin) {
    multisig = await detectMultisig(proxyInfo.admin, provider);
    if (multisig.isMultisig) {
      console.log("🧾 Multisig control:", multisig);
    }
  }

  // ───────────────────────────
  // OWNERSHIP SIGNALS
  // ───────────────────────────
  const ownership = ownershipSignals({
    ownerInfo,
    proxyInfo,
    multisig
  });

  // ───────────────────────────
  // WALLET + WHALE ANALYSIS
  // ───────────────────────────
  let whaleSignal = { devIsWhale: false };

  if (ownerInfo.status === "OWNED") {
    const profile = await profileWallet(ownerInfo.owner);
    console.log("📊 Wallet profile:", profile);

    const whale = classifyWhale(profile);
    whaleSignal.devIsWhale = whale.isWhale;

    await watchETH(ownerInfo.owner);
  }

  // ───────────────────────────
  // FINAL SIGNAL SET
  // ───────────────────────────
  const signals = {
    ...ownership,
    ...whaleSignal,
    preLPTransfer: false,
    devDumpPattern: true,
    multiWalletSplit: false
  };

  // ───────────────────────────
  // ANALYSIS
  // ───────────────────────────
  const { risk, confidence } = analyzeToken(signals, liquidityContext);

  console.log("⚠️ Risk Score:", risk);
  console.log("📈 Confidence:", confidence, "%");

  if (risk >= 7 && confidence >= 70) {
    await dispatchAlert({
      token: TOKEN,
      risk,
      confidence,
      signals
    });
  }

  // ───────────────────────────
  // BACKGROUND MONITOR
  // ───────────────────────────
  await startOwnerDetection(TOKEN, provider);
}

// ==============================
// TEST OWNER
// ==============================
async function runTest() {
  const ownerInfo = await getOwner(PAIR, provider);
  console.log("🧪 Test token owner:", ownerInfo);
}

await runTest();
await main();
