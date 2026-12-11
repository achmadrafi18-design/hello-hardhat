import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { network } from "hardhat";

describe("HelloBlockchain", async function () {
  const { viem } = await network.create();
  const publicClient = await viem.getPublicClient();
  const [sender] = await viem.getWalletClients();

  it("mempunyai pesan awal", async function () {
    const hello = await viem.deployContract("HelloBlockchain");
    assert.equal(await hello.read.message(), "Hello, Blockchain!");
  });

  it("setMessage mengubah pesan dan emit MessageChanged", async function () {
    const hello = await viem.deployContract("HelloBlockchain");
    const deploymentBlock = await publicClient.getBlockNumber();

    await hello.write.setMessage(["Halo dari Hardhat"]);

    assert.equal(await hello.read.message(), "Halo dari Hardhat");
    const events = await publicClient.getContractEvents({
      address: hello.address,
      abi: hello.abi,
      eventName: "MessageChanged",
      fromBlock: deploymentBlock,
      strict: true,
    });
    assert.equal(events.length, 1);
    assert.equal(
      events[0].args.sender.toLowerCase(),
      sender.account.address.toLowerCase(),
    );
    assert.equal(events[0].args.newMessage, "Halo dari Hardhat");
  });

  it("menolak pesan kosong dan pesan lama tetap", async function () {
    const hello = await viem.deployContract("HelloBlockchain");
    await assert.rejects(hello.write.setMessage([""]), /empty message/);
    assert.equal(await hello.read.message(), "Hello, Blockchain!");
  });
});
