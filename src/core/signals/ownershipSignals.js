export function ownershipSignals({ ownerInfo, proxyInfo, multisig }) {
  return {
    ownerNotRenounced: ownerInfo.status === "OWNED",
    ownerUnknown: ownerInfo.status === "NO_OWNER_FUNCTION",
    proxyControlled: proxyInfo.isProxy,
    multisigControlled: multisig?.isMultisig ?? false
  };
}
