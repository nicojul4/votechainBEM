const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  const electionTitle =
    process.env.ELECTION_TITLE || "Pemilu Raya BEM Pradita University 2026";

  console.log("Deploying VoteChainBEM...");
  console.log("Network :", hre.network.name);
  console.log("Deployer:", deployer.address);

  const VoteChainBEM = await hre.ethers.getContractFactory("VoteChainBEM");
  const contract = await VoteChainBEM.deploy(electionTitle);
  await contract.waitForDeployment();

  const contractAddress = await contract.getAddress();
  console.log("VoteChainBEM deployed to:", contractAddress);

  if (hre.network.name === "localhost" || process.env.SEED_DEMO === "true") {
    console.log("Seeding 2 pasangan calon demo...");
    await (
      await contract.addCandidate(
        "Paslon 01 - Andi & Budi",
        "Mewujudkan BEM Pradita yang Transparan, Inovatif, dan Kolaboratif"
      )
    ).wait();
    await (
      await contract.addCandidate(
        "Paslon 02 - Citra & Dimas",
        "Pradita Muda Berkarya: Akselerasi Riset, Karier, dan Kepemimpinan"
      )
    ).wait();
    console.log("2 pasangan calon demo berhasil ditambahkan.");
  }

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
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
