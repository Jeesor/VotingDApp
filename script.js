// Contract Info (ใส่ของจริงหลัง Deploy)
const contractAddress = "0x3DEedD4D7576A3791A294532dA87b0B4eeaeac76";
const contractABI =  [
  {
    "inputs": [],
    "name": "endVote",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "startVote",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string[]",
        "name": "candidateNames",
        "type": "string[]"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "candidate",
        "type": "string"
      }
    ],
    "name": "voteForCandidate",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "candidateCount",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "candidateList",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "state",
    "outputs": [
      {
        "internalType": "enum Voting.State",
        "name": "",
        "type": "uint8"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "candidate",
        "type": "string"
      }
    ],
    "name": "totalVotesFor",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
] ;

let provider, signer, contract;

// Connect Wallet
async function connectWallet() {
  if (window.ethereum) {
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    contract = new ethers.Contract(contractAddress, contractABI, signer);
    document.getElementById("walletAddress").innerText = await signer.getAddress();
  } else {
    alert("Please install MetaMask!");
  }
}

// Start Vote
async function startVote() {
  await contract.startVote();
  alert("Voting started!");
}

// End Vote
async function endVote() {
  await contract.endVote();
  alert("Voting ended!");
}

// Vote for Candidate
async function vote() {
  const candidate = document.getElementById("candidateName").value;
  await contract.voteForCandidate(candidate);
  alert("Vote submitted!");
}

// Get Result
async function getResult() {
  const candidate = document.getElementById("resultCandidate").value;
  const votes = await contract.totalVotesFor(candidate);
  document.getElementById("voteResult").innerText = `${candidate}: ${votes} votes`;
}
