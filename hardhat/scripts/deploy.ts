import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying with account:", deployer.address);

  const SupplyChain = await ethers.getContractFactory("HassanMustafaSupplyChain");
  const supplyChain = await SupplyChain.deploy(deployer.address);

  await supplyChain.waitForDeployment();

  const address = await supplyChain.getAddress();

  console.log("HassanMustafaSupplyChain deployed to:", address);
  console.log("Deployer is admin + default manufacturer role holder.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});