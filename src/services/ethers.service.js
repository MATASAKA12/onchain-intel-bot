import { JsonRpcProvider } from "ethers";
import { RPC_URL } from "../config/rpc.js";

export const provider = new JsonRpcProvider(RPC_URL);
