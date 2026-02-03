import { ethers } from "ethers";

/**
 * Checks if a token owner has approved dangerous spenders
 */
export async function checkApprovals(
  token,
  owner,
  spenders = [],
  provider
) {
  const abi = [
    "function allowance(address owner, address spender) view returns (uint256)"
  ];

  const contract = new ethers.Contract(token, abi, provider);

  const approvals = {};
  let approvedToPair = false;

  for (const spender of spenders) {
    try {
      const allowance = await contract.allowance(owner, spender);
      const isApproved = allowance > 0n;

      approvals[spender] = allowance.toString();

      if (isApproved) {
        approvedToPair = true;
      }
    } catch (err) {
      approvals[spender] = "error";
    }
  }

  return {
    approvedToPair,
    approvals
  };
}

