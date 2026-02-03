import { getTxHistory } from "../services/basescan.service.js";

export async function profileWallet(address) {
  const txs = await getTxHistory(address);
  return {
    txCount: txs.length,
    firstSeen: txs[0]?.timeStamp || null
  };
}
