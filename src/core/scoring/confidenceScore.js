export function calculateConfidence(signals) {
  const verifiedSignals = {
    ownerVerified: signals.ownerUnknown === false,
    proxyVerified: signals.proxyControlled !== undefined,
    multisigVerified: signals.multisigControlled !== undefined,
    liquidityVerified: typeof signals.liquidityUSD === "number",
    lpVerified: typeof signals.lpProviders === "number",
    whaleVerified: signals.devIsWhale !== undefined
  };

  const verifiedCount = Object.values(verifiedSignals).filter(Boolean).length;
  const totalPossible = Object.keys(verifiedSignals).length;

  return Math.round((verifiedCount / totalPossible) * 100);
}
