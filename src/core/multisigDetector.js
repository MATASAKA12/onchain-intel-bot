import { ethers } from "ethers";

const SAFE_ABI = [
  "function getOwners() view returns (address[])",
  "function getThreshold() view returns (uint256)"
];

export async function detectMultisig(address, provider) {
  try {
    const contract = new ethers.Contract(address, SAFE_ABI, provider);
    const owners = await contract.getOwners();
    const threshold = await contract.getThreshold();

    return {
      isMultisig: true,
      owners,
      threshold
    };
  } catch {
    return { isMultisig: false };
  }
}
