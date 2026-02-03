import axios from "axios";

export async function getTxHistory(address) {
  const res = await axios.get("https://api.basescan.org/api", {
    params: {
      module: "account",
      action: "txlist",
      address,
      apikey: process.env.BASESCAN_API_KEY
    }
  });
  return res.data.result || [];
}
