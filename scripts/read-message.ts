import { network } from "hardhat";

// Membaca nilai message dari HelloBlockchain yang sudah di-deploy via Ignition.
const address = (process.env.HELLO_ADDRESS ??
  "0x5FbDB2315678afecb367f032d93F642f64180aa3") as `0x${string}`;

const { viem } = await network.connect();
const hello = await viem.getContractAt("HelloBlockchain", address);
console.log("HelloBlockchain:", address);
console.log("message():", await hello.read.message());
