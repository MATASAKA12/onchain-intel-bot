import { provider } from "../services/ethers.service.js";
import { sendAlert } from "../services/telegram.service.js";

export async function watchETH(wallet) {
  let last = await provider.getBalance(wallet);
  setInterval(async () => {
    const now = await provider.getBalance(wallet);
    if (now !== last) {
  await sendAlert(`⚠️ ETH movement detected\nWallet: ${wallet}`);
}

  }, 15000);
}
