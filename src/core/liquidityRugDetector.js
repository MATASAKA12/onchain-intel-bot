import { Contract } from "ethers";

const REMOVE_LIQUIDITY_SIG = "0xbaa2abde"; // removeLiquidityETH

export function detectLPRug(tx) {
  return tx.data?.startsWith(REMOVE_LIQUIDITY_SIG);
}

export async function monitorLiquidity(pair, provider, previousLiquidity) {
  const reserves = await pair.getReserves();
  const currentLiquidity =
    Number(reserves._reserve1) / 1e18 * 2;

  const dropPercent =
    ((previousLiquidity - currentLiquidity) / previousLiquidity) * 100;

  return {
    currentLiquidity,
    rugPullLikely: dropPercent > 40,
    dropPercent: Math.round(dropPercent)
  };
}
