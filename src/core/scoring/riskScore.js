export function calculateRisk(
  signals,
  {
    liquidityUSD = Infinity,
    lpProviders = Infinity
  } = {}
) {
  let score = 0;

  // 🔐 Ownership & control
  if (signals.ownerNotRenounced) score += 4;
  if (signals.ownerUnknown) score += 3;
  if (signals.proxyControlled) score += 2;
  if (signals.multisigControlled) score -= 1; // safer

  // 🧪 Launch & behavior
  if (signals.preLPTransfer) score += 4;
  if (signals.devDumpPattern) score += 4;
  if (signals.multiWalletSplit) score += 3;

  // 🐋 Wallet influence
  if (signals.devIsWhale) score += 2;

  // 💧 Liquidity risk (SAFE)
  if (liquidityUSD < 300_000) score += 2;
  if (lpProviders < 10) score += 2;
  //ruppull siginal
  if (signals.lpRugPull) score += 5;


  // Clamp score between 0–10
  return Math.min(Math.max(score, 0), 10);
}

