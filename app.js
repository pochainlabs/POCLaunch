import { BrowserProvider, ContractFactory, isAddress, parseUnits } from "https://esm.sh/ethers@6.16.0";

const POC_TESTNET = {
  chainId: 1148,
  chainHexId: "0x47c",
  chainName: "POC Testnet",
  rpcUrl: "https://testnet-rpc.pochain.io",
  explorerUrl: "https://testnet.pocscan.com",
  nativeCurrency: {
    name: "POC",
    symbol: "POC",
    decimals: 18
  }
};

const DEPLOY_GAS_LIMIT = 2000000n;
const DEPLOY_MAX_FEE_PER_GAS = 2000000000n;
const DEPLOY_MAX_PRIORITY_FEE_PER_GAS = 1000000000n;

const memeTokenAbi = [
  {
    inputs: [
      { internalType: "string", name: "name_", type: "string" },
      { internalType: "string", name: "symbol_", type: "string" },
      { internalType: "uint256", name: "supply_", type: "uint256" },
      { internalType: "uint8", name: "decimals_", type: "uint8" },
      { internalType: "address", name: "owner_", type: "address" }
    ],
    stateMutability: "nonpayable",
    type: "constructor"
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "owner", type: "address" },
      { indexed: true, internalType: "address", name: "spender", type: "address" },
      { indexed: false, internalType: "uint256", name: "value", type: "uint256" }
    ],
    name: "Approval",
    type: "event"
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "from", type: "address" },
      { indexed: true, internalType: "address", name: "to", type: "address" },
      { indexed: false, internalType: "uint256", name: "value", type: "uint256" }
    ],
    name: "Transfer",
    type: "event"
  },
  {
    inputs: [
      { internalType: "address", name: "", type: "address" },
      { internalType: "address", name: "", type: "address" }
    ],
    name: "allowance",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [
      { internalType: "address", name: "spender", type: "address" },
      { internalType: "uint256", name: "value", type: "uint256" }
    ],
    name: "approve",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [{ internalType: "address", name: "", type: "address" }],
    name: "balanceOf",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [],
    name: "decimals",
    outputs: [{ internalType: "uint8", name: "", type: "uint8" }],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [],
    name: "name",
    outputs: [{ internalType: "string", name: "", type: "string" }],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [],
    name: "symbol",
    outputs: [{ internalType: "string", name: "", type: "string" }],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [],
    name: "totalSupply",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [
      { internalType: "address", name: "to", type: "address" },
      { internalType: "uint256", name: "value", type: "uint256" }
    ],
    name: "transfer",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [
      { internalType: "address", name: "from", type: "address" },
      { internalType: "address", name: "to", type: "address" },
      { internalType: "uint256", name: "value", type: "uint256" }
    ],
    name: "transferFrom",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "nonpayable",
    type: "function"
  }
];

const memeTokenBytecode =
  "0x60a06040523480156200001157600080fd5b5060405162000ac138038062000ac18339810160408190526200003491620001ca565b6001600160a01b038116620000805760405162461bcd60e51b815260206004820152600e60248201526d1bdddb995c881c995c5d5a5c995960921b604482015260640160405180910390fd5b60006200008e86826200030b565b5060016200009d85826200030b565b5060ff821660805260028390556001600160a01b0381166000818152600360209081526040808320879055518681527fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef910160405180910390a35050505050620003d7565b634e487b7160e01b600052604160045260246000fd5b600082601f8301126200012a57600080fd5b81516001600160401b038082111562000147576200014762000102565b604051601f8301601f19908116603f0116810190828211818310171562000172576200017262000102565b81604052838152602092508660208588010111156200019057600080fd5b600091505b83821015620001b4578582018301518183018401529082019062000195565b6000602085830101528094505050505092915050565b600080600080600060a08688031215620001e357600080fd5b85516001600160401b0380821115620001fb57600080fd5b6200020989838a0162000118565b965060208801519150808211156200022057600080fd5b506200022f8882890162000118565b94505060408601519250606086015160ff811681146200024e57600080fd5b60808701519092506001600160a01b03811681146200026c57600080fd5b809150509295509295909350565b600181811c908216806200028f57607f821691505b602082108103620002b057634e487b7160e01b600052602260045260246000fd5b50919050565b601f82111562000306576000816000526020600020601f850160051c81016020861015620002e15750805b601f850160051c820191505b818110156200030257828155600101620002ed565b5050505b505050565b81516001600160401b0381111562000327576200032762000102565b6200033f816200033884546200027a565b84620002b6565b602080601f8311600181146200037757600084156200035e5750858301515b600019600386901b1c1916600185901b17855562000302565b600085815260208120601f198616915b82811015620003a85788860151825594840194600190910190840162000387565b5085821015620003c75787850151600019600388901b60f8161c191681555b5050505050600190811b01905550565b6080516106ce620003f3600039600061010a01526106ce6000f3fe608060405234801561001057600080fd5b50600436106100935760003560e01c8063313ce56711610066578063313ce5671461010357806370a082311461013457806395d89b4114610154578063a9059cbb1461015c578063dd62ed3e1461016f57600080fd5b806306fdde0314610098578063095ea7b3146100b657806318160ddd146100d957806323b872dd146100f0575b600080fd5b6100a061019a565b6040516100ad91906104fc565b60405180910390f35b6100c96100c4366004610567565b610228565b60405190151581526020016100ad565b6100e260025481565b6040519081526020016100ad565b6100c96100fe366004610591565b610295565b60405160ff7f00000000000000000000000000000000000000000000000000000000000000001681526020016100ad565b6100e26101423660046105cd565b60036020526000908152604090205481565b6100a0610387565b6100c961016a366004610567565b610394565b6100e261017d3660046105ef565b600460209081526000928352604080842090915290825290205481565b600080546101a790610622565b80601f01602080910402602001604051908101604052809291908181526020018280546101d390610622565b80156102205780601f106101f557610100808354040283529160200191610220565b820191906000526020600020905b81548152906001019060200180831161020357829003601f168201915b505050505081565b3360008181526004602090815260408083206001600160a01b038716808552925280832085905551919290917f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925906102839086815260200190565b60405180910390a35060015b92915050565b6001600160a01b0383166000908152600460209081526040808320338452909152812054828110156103035760405162461bcd60e51b8152602060048201526012602482015271185b1b1bddd85b98d948195e18d95959195960721b60448201526064015b60405180910390fd5b6000198114610371576103168382610672565b6001600160a01b038616600081815260046020908152604080832033808552908352928190208590555193845290927f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925910160405180910390a35b61037c8585856103aa565b506001949350505050565b600180546101a790610622565b60006103a13384846103aa565b50600192915050565b6001600160a01b0382166103f45760405162461bcd60e51b81526020600482015260116024820152701a5b9d985b1a59081c9958da5c1a595b9d607a1b60448201526064016102fa565b6001600160a01b03831660009081526003602052604090205481111561044e5760405162461bcd60e51b815260206004820152600f60248201526e62616c616e636520746f6f206c6f7760881b60448201526064016102fa565b6001600160a01b03831660009081526003602052604081208054839290610476908490610672565b90915550506001600160a01b038216600090815260036020526040812080548392906104a3908490610685565b92505081905550816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef836040516104ef91815260200190565b60405180910390a3505050565b60006020808352835180602085015260005b8181101561052a5785810183015185820160400152820161050e565b506000604082860101526040601f19601f8301168501019250505092915050565b80356001600160a01b038116811461056257600080fd5b919050565b6000806040838503121561057a57600080fd5b6105838361054b565b946020939093013593505050565b6000806000606084860312156105a657600080fd5b6105af8461054b565b92506105bd6020850161054b565b9150604084013590509250925092565b6000602082840312156105df57600080fd5b6105e88261054b565b9392505050565b6000806040838503121561060257600080fd5b61060b8361054b565b91506106196020840161054b565b90509250929050565b600181811c9082168061063657607f821691505b60208210810361065657634e487b7160e01b600052602260045260246000fd5b50919050565b634e487b7160e01b600052601160045260246000fd5b8181038181111561028f5761028f61065c565b8082018082111561028f5761028f61065c56fea26469706673582212201f19262dc82b767d415afb04999065136cfdce778751851380723b5c4cb72b9464736f6c63430008180033";

const state = {
  account: "",
  currentChainId: null,
  deployment: null,
  isConnecting: false,
  isDeploying: false,
  isWalletMenuOpen: false,
  softDisconnected: false
};

const elements = {
  form: document.querySelector("#deploy-form"),
  connectWallet: document.querySelector("#connect-wallet"),
  walletMenu: document.querySelector("#wallet-menu"),
  copyAddress: document.querySelector("#copy-address"),
  disconnectWallet: document.querySelector("#disconnect-wallet"),
  deployToken: document.querySelector("#deploy-token"),
  tokenName: document.querySelector("#token-name"),
  tokenSymbol: document.querySelector("#token-symbol"),
  tokenSupply: document.querySelector("#token-supply"),
  tokenDecimals: document.querySelector("#token-decimals"),
  statusPill: document.querySelector("#status-pill"),
  statusBox: document.querySelector("#status-box"),
  errorBox: document.querySelector("#error-box"),
  deployLinks: document.querySelector("#deploy-links"),
  txLink: document.querySelector("#tx-link"),
  contractLink: document.querySelector("#contract-link")
};

const DISCONNECT_STORAGE_KEY = "poclaunch_soft_disconnect";

function hasProvider() {
  return typeof window !== "undefined" && Boolean(window.ethereum);
}

function shortenAddress(address) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function getExplorerTxUrl(hash) {
  return `${POC_TESTNET.explorerUrl}/tx/${hash}`;
}

function getExplorerAddressUrl(address) {
  return `${POC_TESTNET.explorerUrl}/address/${address}`;
}

function formatError(error) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (typeof error === "object" && error) {
    return (
      error.shortMessage ||
      error.reason ||
      error.info?.error?.message ||
      error.message ||
      "Unknown wallet error"
    );
  }

  return "Unknown wallet error";
}

function setStatus(message) {
  elements.statusBox.textContent = message;
}

function setError(message) {
  if (message) {
    elements.errorBox.textContent = message;
    elements.errorBox.classList.remove("hidden");
  } else {
    elements.errorBox.textContent = "";
    elements.errorBox.classList.add("hidden");
  }
}

function setDeployment(deployment) {
  state.deployment = deployment;

  if (!deployment) {
    elements.deployLinks.classList.add("hidden");
    return;
  }

  elements.txLink.href = getExplorerTxUrl(deployment.txHash);
  elements.contractLink.href = getExplorerAddressUrl(deployment.contractAddress);
  elements.deployLinks.classList.remove("hidden");
}

function setWalletMenuOpen(isOpen) {
  state.isWalletMenuOpen = isOpen && Boolean(state.account);
  elements.walletMenu.classList.toggle("hidden", !state.isWalletMenuOpen);
}

function normalizeInputs() {
  elements.tokenSymbol.value = elements.tokenSymbol.value.trim().toUpperCase();
  elements.tokenSupply.value = formatSupplyInput(elements.tokenSupply.value);
}

function formatSupplyInput(value) {
  const sanitized = value.replace(/,/g, "").replace(/[^\d.]/g, "");
  const parts = sanitized.split(".");

  if (parts.length > 2) {
    return formatSupplyInput(`${parts[0]}.${parts.slice(1).join("")}`);
  }

  const integerPart = parts[0] || "";
  const decimalPart = parts[1];
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  if (decimalPart === undefined) {
    return formattedInteger;
  }

  return `${formattedInteger}.${decimalPart}`;
}

function getNormalizedSupplyValue() {
  return elements.tokenSupply.value.replace(/,/g, "").trim();
}

function updateControls() {
  const isCorrectChain = state.currentChainId === POC_TESTNET.chainId;

  elements.connectWallet.disabled = state.isConnecting || state.isDeploying;
  elements.deployToken.disabled = state.isDeploying || state.isConnecting;

  if (state.isConnecting) {
    elements.connectWallet.textContent = "Connecting...";
  } else if (state.account) {
    elements.connectWallet.textContent = `${shortenAddress(state.account)} v`;
  } else {
    elements.connectWallet.textContent = "Connect Wallet";
  }

  elements.deployToken.textContent = state.isDeploying ? "Deploying..." : "Deploy Token";

  elements.statusPill.className = "status-pill";

  if (state.account && isCorrectChain) {
    elements.statusPill.textContent = "POC Ready";
    elements.statusPill.classList.add("online");
  } else if (state.account) {
    elements.statusPill.textContent = "Auto Switch";
    elements.statusPill.classList.add("warn");
  } else {
    elements.statusPill.textContent = "Not Connected";
    elements.statusPill.classList.add("idle");
  }

  if (!state.account) {
    setWalletMenuOpen(false);
  }
}

async function syncWallet() {
  if (!hasProvider()) {
    setStatus("Install MetaMask or another injected wallet to use POCLaunch.");
    updateControls();
    return;
  }

  try {
    state.softDisconnected = window.localStorage.getItem(DISCONNECT_STORAGE_KEY) === "true";

    const [accounts, chainIdHex] = await Promise.all([
      window.ethereum.request({ method: "eth_accounts" }),
      window.ethereum.request({ method: "eth_chainId" })
    ]);

    const walletAccounts = Array.isArray(accounts) ? accounts : [];
    state.account = state.softDisconnected ? "" : walletAccounts[0] || "";
    state.currentChainId = typeof chainIdHex === "string" ? Number.parseInt(chainIdHex, 16) : null;

    if (state.softDisconnected) {
      setStatus("Wallet disconnected in POCLaunch.");
    } else if (state.account && state.currentChainId === POC_TESTNET.chainId) {
      setStatus("Wallet connected. You're ready to deploy.");
    } else if (state.account) {
      setStatus("Wallet connected. POCLaunch will switch network automatically when needed.");
    }
  } catch (error) {
    setError(formatError(error));
  }

  updateControls();
}

async function ensureCorrectChain() {
  if (!hasProvider()) {
    throw new Error("No injected wallet detected. Please install MetaMask first.");
  }

  const currentChainHex = await window.ethereum.request({ method: "eth_chainId" });
  state.currentChainId =
    typeof currentChainHex === "string" ? Number.parseInt(currentChainHex, 16) : null;

  if (state.currentChainId === POC_TESTNET.chainId) {
    return;
  }

  try {
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: POC_TESTNET.chainHexId }]
    });
    state.currentChainId = POC_TESTNET.chainId;
  } catch (error) {
    const code = typeof error === "object" && error && "code" in error ? Number(error.code) : undefined;

    if (code === 4902) {
      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: POC_TESTNET.chainHexId,
            chainName: POC_TESTNET.chainName,
            rpcUrls: [POC_TESTNET.rpcUrl],
            blockExplorerUrls: [POC_TESTNET.explorerUrl],
            nativeCurrency: POC_TESTNET.nativeCurrency
          }
        ]
      });
      state.currentChainId = POC_TESTNET.chainId;
    } else {
      throw error;
    }
  }
}

async function connectWallet() {
  if (!hasProvider()) {
    setError("No injected wallet detected. Please install MetaMask first.");
    return;
  }

  state.isConnecting = true;
  setError("");
  updateControls();

  try {
    state.softDisconnected = false;
    window.localStorage.removeItem(DISCONNECT_STORAGE_KEY);

    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    const walletAccounts = Array.isArray(accounts) ? accounts : [];
    state.account = walletAccounts[0] || "";

    if (!state.account) {
      throw new Error("Wallet connection was not completed.");
    }

    setStatus("Wallet connected. Checking network...");
    await ensureCorrectChain();
    setStatus("Wallet connected. POC network ready.");
  } catch (error) {
    setError(formatError(error));
  } finally {
    state.isConnecting = false;
    updateControls();
  }
}

async function copyWalletAddress() {
  if (!state.account) {
    return;
  }

  try {
    await navigator.clipboard.writeText(state.account);
    setStatus("Wallet address copied.");
    setWalletMenuOpen(false);
  } catch (error) {
    setError(formatError(error));
  }
}

function disconnectWallet() {
  state.account = "";
  state.currentChainId = null;
  state.softDisconnected = true;
  setDeployment(null);
  window.localStorage.setItem(DISCONNECT_STORAGE_KEY, "true");
  setWalletMenuOpen(false);
  setError("");
  setStatus("Disconnected in POCLaunch. To fully revoke access, remove this site in your wallet.");
  updateControls();
}

function validateForm() {
  const tokenName = elements.tokenName.value.trim();
  const tokenSymbol = elements.tokenSymbol.value.trim().toUpperCase();
  const totalSupply = getNormalizedSupplyValue();
  const decimalsString = elements.tokenDecimals.value.trim();
  const decimals = Number.parseInt(decimalsString, 10);

  if (!tokenName || !tokenSymbol || !totalSupply || !decimalsString) {
    throw new Error("Please complete token name, symbol, supply and decimals.");
  }

  if (Number.isNaN(decimals) || decimals < 0 || decimals > 18) {
    throw new Error("Decimals must be an integer between 0 and 18.");
  }

  if (!/^\d+(\.\d+)?$/.test(totalSupply)) {
    throw new Error("Total supply must be a positive numeric value.");
  }

  return {
    tokenName,
    tokenSymbol,
    totalSupply,
    decimals
  };
}

async function deployToken(event) {
  event.preventDefault();
  setError("");
  setDeployment(null);
  normalizeInputs();

  if (!hasProvider()) {
    setError("No injected wallet detected. Please install MetaMask first.");
    return;
  }

  let formValues;

  try {
    formValues = validateForm();
  } catch (error) {
    setError(formatError(error));
    return;
  }

  state.isDeploying = true;
  updateControls();

  try {
    if (!state.account) {
      setStatus("Connecting wallet...");
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      const walletAccounts = Array.isArray(accounts) ? accounts : [];
      state.account = walletAccounts[0] || "";
    }

    if (!state.account || !isAddress(state.account)) {
      throw new Error("Wallet account is invalid. Reconnect and try again.");
    }

    setStatus("Switching to POC network...");
    await ensureCorrectChain();

    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const scaledSupply = parseUnits(formValues.totalSupply, formValues.decimals);
    const factory = new ContractFactory(memeTokenAbi, memeTokenBytecode, signer);

    setStatus("Broadcasting deployment transaction...");

    const contract = await factory.deploy(
      formValues.tokenName,
      formValues.tokenSymbol,
      scaledSupply,
      formValues.decimals,
      state.account,
      {
        gasLimit: DEPLOY_GAS_LIMIT,
        maxFeePerGas: DEPLOY_MAX_FEE_PER_GAS,
        maxPriorityFeePerGas: DEPLOY_MAX_PRIORITY_FEE_PER_GAS,
        type: 2
      }
    );

    const deployTx = contract.deploymentTransaction();

    if (!deployTx) {
      throw new Error("Unable to access deployment transaction.");
    }

    setStatus("Transaction sent. Waiting for confirmation...");
    await contract.waitForDeployment();

    const contractAddress = await contract.getAddress();

    setDeployment({
      txHash: deployTx.hash,
      contractAddress
    });

    setStatus("Token deployed successfully.");
  } catch (error) {
    setError(formatError(error));
    setStatus("Deploy failed. Please check the form and wallet confirmation.");
  } finally {
    state.isDeploying = false;
    updateControls();
  }
}

function setupParticleField() {
  const canvas = document.querySelector("#particle-field");
  const context = canvas.getContext("2d");

  if (!context) {
    return;
  }

  const pointer = { x: -1000, y: -1000 };
  let width = 0;
  let height = 0;
  let animationFrame = 0;
  let particles = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = window.devicePixelRatio || 1;

    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    particles = Array.from({ length: 82 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      radius: Math.random() * 2.2 + 0.8,
      alpha: Math.random() * 0.55 + 0.15
    }));
  }

  function draw() {
    context.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const particle = particles[i];

      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -30 || particle.x > width + 30) {
        particle.vx *= -1;
      }

      if (particle.y < -30 || particle.y > height + 30) {
        particle.vy *= -1;
      }

      const pointerDistance = Math.hypot(pointer.x - particle.x, pointer.y - particle.y);

      if (pointerDistance < 120) {
        const force = (120 - pointerDistance) / 1200;
        particle.vx -= (pointer.x - particle.x) * force * 0.01;
        particle.vy -= (pointer.y - particle.y) * force * 0.01;
      }

      particle.vx *= 0.995;
      particle.vy *= 0.995;

      context.beginPath();
      context.fillStyle = `rgba(108, 247, 255, ${particle.alpha})`;
      context.shadowBlur = 18;
      context.shadowColor = "rgba(108, 247, 255, 0.55)";
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }

    context.shadowBlur = 0;

    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);

        if (distance < 120) {
          context.beginPath();
          context.strokeStyle = `rgba(255, 79, 216, ${(1 - distance / 120) * 0.24})`;
          context.lineWidth = 1;
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
    }

    animationFrame = window.requestAnimationFrame(draw);
  }

  resize();
  draw();

  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  window.addEventListener("pointerleave", () => {
    pointer.x = -1000;
    pointer.y = -1000;
  });

  window.addEventListener("beforeunload", () => {
    window.cancelAnimationFrame(animationFrame);
  });
}

function registerWalletEvents() {
  if (!hasProvider()) {
    updateControls();
    return;
  }

  window.ethereum.on?.("accountsChanged", (accounts) => {
    const walletAccounts = Array.isArray(accounts) ? accounts : [];
    state.account = state.softDisconnected ? "" : walletAccounts[0] || "";
    setDeployment(null);
    setStatus(state.account ? "Wallet updated." : "Wallet disconnected.");
    updateControls();
  });

  window.ethereum.on?.("chainChanged", (chainIdHex) => {
    state.currentChainId =
      typeof chainIdHex === "string" ? Number.parseInt(chainIdHex, 16) : null;
    setDeployment(null);

    if (state.account && state.currentChainId === POC_TESTNET.chainId) {
      setStatus("POC network ready.");
    } else if (state.account) {
      setStatus("Wrong network detected. POCLaunch will switch automatically on deploy.");
    }

    updateControls();
  });
}

elements.connectWallet.addEventListener("click", () => {
  if (state.account) {
    setWalletMenuOpen(!state.isWalletMenuOpen);
    return;
  }

  connectWallet();
});
elements.copyAddress.addEventListener("click", copyWalletAddress);
elements.disconnectWallet.addEventListener("click", disconnectWallet);
elements.form.addEventListener("submit", deployToken);

document.addEventListener("click", (event) => {
  if (!state.isWalletMenuOpen) {
    return;
  }

  if (elements.walletMenu.contains(event.target) || elements.connectWallet.contains(event.target)) {
    return;
  }

  setWalletMenuOpen(false);
});

[elements.tokenName, elements.tokenSymbol, elements.tokenSupply, elements.tokenDecimals].forEach((input) => {
  input.addEventListener("input", () => {
    normalizeInputs();
    setDeployment(null);
    updateControls();
  });
});

setupParticleField();
normalizeInputs();
updateControls();
registerWalletEvents();
syncWallet();
