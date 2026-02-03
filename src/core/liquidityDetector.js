import { Contract } from "ethers";

/**
 * Minimal Uniswap V2 Pair ABI
 * (only what we actually use)
 */
const UNISWAP_V2_PAIR_ABI = [
  "function getReserves() view returns (uint112 reserve0, uint112 reserve1, uint32 blockTimestampLast)",
  "function totalSupply() view returns (uint256)"
];

const ADD_LIQUIDITY_SIG = "0xf305d719"; // addLiquidityETH

export function detectLiquidity(tx) {
  return tx.data?.startsWith(ADD_LIQUIDITY_SIG);
}

/**
 * Fetch liquidity + LP decentralization data
 */
export async function getLiquidityContext(pairAddress, provider) {
  if (!pairAddress) {
    return { pair: null, liquidityUSD: Infinity, lpProviders: Infinity };
  }

  const pair = new Contract(pairAddress, UNISWAP_V2_PAIR_ABI, provider);

  const [reserves] = await Promise.all([
    pair.getReserves()
  ]);

  // NOTE: This is a rough estimate (ETH side * 2)
  const liquidityUSD = Number(reserves.reserve1) / 1e18 * 2;

  // Placeholder until full LP holder scan is added
  const lpProviders = 1;

  return {
    pair,
    liquidityUSD,
    lpProviders
  };
}

// Default target (optional)
export const TARGET_PAIR =
  "0xD1DbB2E56533C55C3A637D13C53aeEf65c5D5703";
