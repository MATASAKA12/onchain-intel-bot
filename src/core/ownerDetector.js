import { ethers } from "ethers";

const ABI = ["function owner() view returns (address)"];

export async function startOwnerDetection(tokenAddress, provider) {
  if (!tokenAddress || !provider) {
    throw new Error("startOwnerDetection requires tokenAddress and provider");
  }
  return getOwner(tokenAddress, provider);
}

export async function getOwner(tokenAddress, provider) {
  if (!tokenAddress) {
    throw new Error("Token address is required");
  }

  if (!provider) {
    throw new Error("Provider is required");
  }

  const contract = new ethers.Contract(tokenAddress, ABI, provider);

  try {
    const owner = await contract.owner();

    if (owner === ethers.ZeroAddress) {
      return { status: "RENOUNCED", owner: null };
    }

    return { status: "OWNED", owner };

  } catch (err) {
    return { status: "NO_OWNER_FUNCTION", owner: null };
  }
}
