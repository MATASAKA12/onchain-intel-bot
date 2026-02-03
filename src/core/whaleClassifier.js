export function classifyWhale(profile) {
  if (!profile) return { isWhale: false };

  if (profile.ethBalance > 500 && profile.txCount > 1000) {
    return { isWhale: true, type: "SMART_MONEY" };
  }

  if (profile.ethBalance > 1000 && profile.contractInteractions < 5) {
    return { isWhale: true, type: "DORMANT_WHALE" };
  }

  return { isWhale: false };
}