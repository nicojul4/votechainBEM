const { spawn } = require("child_process");
const path = require("path");

const rpcUrl = "http://127.0.0.1:8545";
const hardhatCli = require.resolve("hardhat/internal/cli/cli.js");

async function isNodeReady() {
  try {
    const response = await fetch(rpcUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", method: "eth_chainId", params: [], id: 1 }),
      signal: AbortSignal.timeout(1000),
    });
    const result = await response.json();
    return response.ok && result.result === "0x7a69";
  } catch {
    return false;
  }
}

async function waitForNode(timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await isNodeReady()) return true;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return false;
}

async function main() {
  if (!(await isNodeReady())) {
    console.log("Starting Hardhat node in the background...");
    const node = spawn(process.execPath, [hardhatCli, "node"], {
      cwd: path.join(__dirname, ".."),
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    });
    node.unref();

    if (!(await waitForNode())) {
      throw new Error("Hardhat node did not start at http://127.0.0.1:8545 within 30 seconds.");
    }
    console.log("Hardhat node is ready at http://127.0.0.1:8545");
  } else {
    console.log("Using existing Hardhat node at http://127.0.0.1:8545");
  }

  const deploy = spawn(process.execPath, [hardhatCli, "run", "scripts/deploy.js", "--network", "localhost"], {
    cwd: path.join(__dirname, ".."),
    stdio: "inherit",
    env: process.env,
    windowsHide: true,
  });

  deploy.on("error", (error) => {
    console.error("Failed to run deployment:", error);
    process.exitCode = 1;
  });
  deploy.on("exit", (code, signal) => {
    if (signal) {
      console.error(`Deployment stopped by signal ${signal}`);
      process.exitCode = 1;
    } else {
      process.exitCode = code ?? 1;
    }
  });
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
