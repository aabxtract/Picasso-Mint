import { ethers } from "hardhat";

async function main() {
  const nftMinter = await ethers.deployContract("NFTMinter");

  await nftMinter.waitForDeployment();

  const contractAddress = await nftMinter.getAddress();
  console.log(`NFTMinter deployed to: ${contractAddress}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
