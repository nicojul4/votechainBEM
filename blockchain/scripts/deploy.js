const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  const electionTitle =
    process.env.ELECTION_TITLE || "Pemilu Raya BEM Pradita University 2026";
  const isRemote = hre.network.name !== "localhost" && hre.network.name !== "hardhat";

  console.log("Deploying VoteChainBEM...");
  console.log("Network :", hre.network.name);
  console.log("Deployer:", deployer.address);

  const VoteChainBEM = await hre.ethers.getContractFactory("VoteChainBEM");
  const contract = await VoteChainBEM.deploy(electionTitle);
  await contract.waitForDeployment();
  if (isRemote) {
    await contract.deploymentTransaction().wait(2);
  }

  const contractAddress = await contract.getAddress();
  console.log("VoteChainBEM deployed to:", contractAddress);

  // Simpan ABI & address terlebih dahulu agar selalu sinkron meski seeding di-skip/terhenti
  const artifact = await hre.artifacts.readArtifact("VoteChainBEM");
  const outDir = path.join(__dirname, "..", "..", "frontend", "src", "lib");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "contractInfo.json");

  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        address: contractAddress,
        network: hre.network.name,
        chainId: Number(hre.network.config.chainId || 31337),
        abi: artifact.abi,
      },
      null,
      2
    )
  );
  console.log("ABI & contract address disimpan ke:", outPath);

  if (hre.network.name === "localhost" || process.env.SEED_DEMO === "true") {
    console.log("Seeding 2 pasangan calon demo...");
    if (isRemote) await sleep(3000);
    const tx1 = await contract.addCandidate(
      "Paslon 01 - Andi & Budi",
      "Mewujudkan BEM Pradita yang Transparan, Inovatif, dan Kolaboratif"
    );
    await tx1.wait(isRemote ? 2 : 1);

    if (isRemote) await sleep(3000);
    const tx2 = await contract.addCandidate(
      "Paslon 02 - Citra & Dimas",
      "Pradita Muda Berkarya: Akselerasi Riset, Karier, dan Kepemimpinan"
    );
    await tx2.wait(isRemote ? 2 : 1);
    console.log("2 pasangan calon demo berhasil ditambahkan.");
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
