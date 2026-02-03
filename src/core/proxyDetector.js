import { ethers } from "ethers";

// EIP-1967 admin slot
const ADMIN_SLOT =
  "0xb53127684a568b3173ae13b9f8a6016e019c321a7f9f9d4c6e8e1c5d8e5f7a";

export async function detectProxyAdmin(tokenAddress, provider) {
  try {
    const raw = await provider.getStorage(tokenAddress, ADMIN_SLOT);

    if (raw === "0x" || raw === ethers.ZeroHash) {
      return { isProxy: false, admin: null };
    }

    const admin = ethers.getAddress(`0x${raw.slice(26)}`);
    return { isProxy: true, admin };

  } catch {
    return { isProxy: false, admin: null };
  }
}
