import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("HelloBlockchainModule", (m) => {
  const hello = m.contract("HelloBlockchain");
  m.call(hello, "setMessage", ["Halo dari Hardhat node lokal"]);
  return { hello };
});
