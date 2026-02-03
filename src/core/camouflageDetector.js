export function camouflageScore(signals) {
  let score = 0;
  if (signals.sameFunder) score++;
  if (signals.timeCorrelation) score++;
  if (signals.gasPattern) score++;
  return score;
}
