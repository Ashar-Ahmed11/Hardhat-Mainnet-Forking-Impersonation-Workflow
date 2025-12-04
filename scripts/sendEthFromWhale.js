// scripts/sendEthFromWhale.js

const { ethers, network } = require("hardhat");

async function main() {
  // Replace with your MetaMask address
  const myAddress = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199";

  // ETH whale address
  const whaleAddress = "0x28C6c06298d514Db089934071355E5743bf21d60";

  console.log("Impersonating whale:", whaleAddress);

  // 1️⃣ Fund whale first from default Hardhat account
  const [funder] = await ethers.getSigners();

  await funder.sendTransaction({
    to: whaleAddress,
    value: ethers.parseEther("1"), // fund 1 ETH for gas
  });

  console.log("Whale funded with 1 ETH for gas");

  // 2️⃣ Impersonate the whale
  await network.provider.request({
    method: "hardhat_impersonateAccount",
    params: [whaleAddress],
  });

  const whale = await ethers.getSigner(whaleAddress);

  // 3️⃣ Send 10 ETH to your wallet
  console.log(`Sending 10 ETH from whale to ${myAddress}...`);

  const tx = await whale.sendTransaction({
    to: myAddress,
    value: ethers.parseEther("10"),
  });

  await tx.wait();

  console.log("Transfer complete!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
