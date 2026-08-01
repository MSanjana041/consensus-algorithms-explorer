const algorithms = {

    // =====================================================
    // Proof of Work
    // =====================================================

    pow: {

        id: "pow",

        short: "PoW",

        name: "Proof of Work",

        family: "Proof",

        color: "#F7931A",

        mechanism: "Computational Mining",

        description:
            "Proof of Work (PoW) is the original blockchain consensus mechanism introduced by Bitcoin. Miners compete to solve complex cryptographic puzzles, and the first miner to find a valid solution earns the right to create the next block and receive a reward.",

        blockTime: "~10 minutes",

        tps: 7,

        trilemma: {
            scalability: 2,
            security: 5,
            decentralisation: 5
        },

        attack:
            "PoW is highly resistant to Sybil attacks because influence depends on computational power rather than identity. A successful 51% attack requires controlling most of the network's hash rate, making attacks extremely expensive on large networks.",

        advantages: [
            "Very secure",
            "Highly decentralised",
            "Battle-tested for over a decade"
        ],

        disadvantages: [
            "High energy consumption",
            "Low TPS",
            "Slow confirmation time"
        ],

        steps: [

            "Users broadcast transactions to the network.",

            "Nodes verify basic transaction validity.",

            "Miners collect valid transactions into a candidate block.",

            "Each miner repeatedly hashes the block header using different nonce values until a valid hash below the difficulty target is found.",

            "The winning miner broadcasts the newly mined block.",

            "Other nodes independently verify the proof and transactions.",

            "If valid, the block is appended to the blockchain and the miner receives the block reward."

        ],

        chains: [

            "bitcoin",

            "litecoin",

            "dogecoin"

        ]

    },

    // =====================================================
    // Proof of Stake
    // =====================================================

    pos: {

        id: "pos",

        short: "PoS",

        name: "Proof of Stake",

        family: "Proof",

        color: "#3ECF8E",

        mechanism: "Validator Staking",

        description:
            "Proof of Stake replaces energy-intensive mining with validators who lock cryptocurrency as stake. Validators are selected to propose and verify blocks based on protocol rules and their economic stake.",

        blockTime: "~12 seconds",

        tps: 30,

        trilemma: {
            scalability: 4,
            security: 4,
            decentralisation: 4
        },

        attack:
            "Validators risk losing their staked cryptocurrency through slashing if they behave maliciously. Sybil attacks are discouraged because influence depends on stake rather than creating many identities.",

        advantages: [
            "Energy efficient",
            "Faster transactions",
            "Lower hardware requirements"
        ],

        disadvantages: [
            "Large stakeholders may gain more influence",
            "Requires staking assets",
            "More complex protocol"
        ],

        steps: [

            "Users submit transactions.",

            "Validators verify pending transactions.",

            "The protocol selects a validator to propose the next block.",

            "Other validators verify and vote on the proposed block.",

            "Once consensus is reached, the block is finalized.",

            "Honest validators receive rewards while malicious validators may be penalized."

        ],

        chains: [

            "ethereum",

            "cardano",

            "polkadot",

            "avalanche"

        ]

    }

    ,

// =====================================================
// Proof of Authority
// =====================================================

poa: {

    id: "poa",

    short: "PoA",

    name: "Proof of Authority",

    family: "Authority",

    color: "#06B6D4",

    mechanism: "Identity-Based Validation",

    description:
        "Proof of Authority (PoA) is a consensus mechanism where a small group of trusted validators create and validate new blocks. Validators are chosen based on their verified identities and reputation rather than computational power or cryptocurrency stake.",

    blockTime: "~5 seconds",

    tps: 1000,

    trilemma: {
        scalability: 5,
        security: 4,
        decentralisation: 2
    },

    attack:
        "PoA is resistant to Sybil attacks because validators must reveal and verify their identities. However, if several validators collude, they may compromise the network since only a limited number participate in consensus.",

    advantages: [

        "Very fast transaction processing",

        "Low energy consumption",

        "Simple validator management",

        "Suitable for enterprise and private blockchains"

    ],

    disadvantages: [

        "Lower decentralisation",

        "Requires trusted validators",

        "Less suitable for fully public permissionless systems"

    ],

    steps: [

        "Validators are approved based on verified identities.",

        "Users submit transactions to the network.",

        "Validators verify transaction validity.",

        "One validator is selected to create the next block.",

        "Other validators confirm the block.",

        "The verified block is added to the blockchain."

    ],

    chains: [

        "vechain",

        "palm",

    ]

},

// =====================================================
// Practical Byzantine Fault Tolerance (PBFT)
// =====================================================

pbft: {

    id: "pbft",

    short: "PBFT",

    name: "Practical Byzantine Fault Tolerance",

    family: "Byzantine Fault Tolerance",

    color: "#6366F1",

    mechanism: "Message Passing and Voting",

    description:
        "Practical Byzantine Fault Tolerance (PBFT) is a consensus algorithm designed for distributed systems where some nodes may fail or behave maliciously. Instead of mining or staking, validators exchange multiple rounds of messages to agree on the next block. Consensus is reached when at least two-thirds of the validators agree.",

    blockTime: "~1 second",

    tps: 3000,

    trilemma: {

        scalability: 4,

        security: 5,

        decentralisation: 2

    },

    attack:
        "PBFT can tolerate malicious or faulty nodes as long as fewer than one-third of validators are compromised. It is naturally resistant to Sybil attacks because participants are usually permissioned and known to the network.",

    advantages: [

        "Fast transaction finality",

        "High throughput",

        "Low energy consumption",

        "Strong Byzantine fault tolerance"

    ],

    disadvantages: [

        "Requires many communication messages",

        "Does not scale well to hundreds or thousands of validators",

        "Usually used in permissioned blockchains"

    ],

    steps: [

        "A client submits a transaction request.",

        "The primary (leader) node proposes the transaction.",

        "Validators exchange PRE-PREPARE messages.",

        "Validators exchange PREPARE messages to verify the proposal.",

        "Validators exchange COMMIT messages.",

        "If at least two-thirds agree, the block is finalized.",

        "Every validator updates its copy of the ledger."

    ],

    chains: [

        "hyperledger",

        "zilliqa"

    ]

},

// =====================================================
// Proof of Burn (PoB)
// =====================================================

pob: {

    id: "pob",

    short: "PoB",

    name: "Proof of Burn",

    family: "Economic",

    color: "#EF4444",

    mechanism: "Coin Burning",

    description:
        "Proof of Burn (PoB) is a consensus mechanism in which participants permanently destroy (burn) a portion of their cryptocurrency by sending it to an unusable wallet address. Burning coins demonstrates a long-term commitment to the network and increases the participant's probability of being selected to create future blocks.",

    blockTime: "~5 minutes",

    tps: 10,

    trilemma: {

        scalability: 2,

        security: 4,

        decentralisation: 3

    },

    attack:
        "Because validators must permanently destroy cryptocurrency to participate, launching attacks becomes economically expensive. Sybil attacks are discouraged since creating multiple identities provides no advantage without burning additional coins. However, adoption is limited because participants may be unwilling to destroy valuable assets.",

    advantages: [

        "Very energy efficient",

        "Encourages long-term commitment",

        "No expensive mining hardware required",

        "Reduces circulating coin supply"

    ],

    disadvantages: [

        "Coins are permanently destroyed",

        "Limited adoption",

        "Lower transaction throughput than modern PoS systems",

        "Economic cost may discourage participation"

    ],

    steps: [

        "A participant decides to become a validator.",

        "The participant sends a chosen amount of cryptocurrency to a verifiable burn address.",

        "The burned coins become permanently inaccessible.",

        "The protocol records the burn as proof of commitment.",

        "Validators who have burned more coins receive a higher probability of creating new blocks.",

        "The selected validator proposes the next block, which is verified by other network participants."

    ],

    chains: [

        "slimcoin"

    ]

}

,

// =====================================================
// Proof of Capacity (PoC)
// Also known as Proof of Space
// =====================================================

poc: {

    id: "poc",

    short: "PoC",

    name: "Proof of Capacity (Proof of Space)",

    family: "Storage-Based",

    color: "#10B981",

    mechanism: "Hard Disk Storage",

    description:
        "Proof of Capacity (PoC), also known as Proof of Space, is a consensus mechanism where participants dedicate unused hard disk space instead of computational power. Before mining begins, the hard drive is filled with cryptographic data called plots. During mining, the network searches these plots to determine which participant earns the right to create the next block.",

    blockTime: "~18 seconds",

    tps: 20,

    trilemma: {

        scalability: 3,

        security: 4,

        decentralisation: 4

    },

    attack:
        "PoC is resistant to Sybil attacks because influence depends on the amount of storage allocated rather than the number of identities. A 51% attack would require controlling a majority of the network's storage capacity, which becomes increasingly expensive as the network grows.",

    advantages: [

        "Very energy efficient",

        "Uses inexpensive hard drives",

        "Lower electricity consumption than Proof of Work",

        "Encourages wider participation"

    ],

    disadvantages: [

        "Requires significant disk space",

        "Plotting can take considerable time",

        "Large storage farms may gain an advantage",

        "Lower adoption compared to PoW and PoS"

    ],

    steps: [

        "Participants allocate free hard disk space.",

        "The storage is precomputed and filled with cryptographic plots.",

        "When a new block is to be created, the network searches the stored plots.",

        "The participant with the best matching plot is selected.",

        "The selected participant creates the next block.",

        "Other nodes verify the block before adding it to the blockchain."

    ],

    chains: [

        "chia"

    ]
}

,

// =====================================================
// Proof of Elapsed Time (PoET)
// =====================================================

poet: {

    id: "poet",

    short: "PoET",

    name: "Proof of Elapsed Time",

    family: "Hardware-Based",

    color: "#F59E0B",

    mechanism: "Trusted Execution Environment (Intel SGX)",

    description:
        "Proof of Elapsed Time (PoET) is a consensus algorithm developed by Intel for permissioned blockchain networks. Instead of competing through mining or staking, each validator is assigned a random waiting time inside a secure hardware environment (Intel SGX). The validator whose timer expires first earns the right to create the next block.",

    blockTime: "~15 seconds",

    tps: 1000,

    trilemma: {

        scalability: 4,

        security: 4,

        decentralisation: 2

    },

    attack:
        "PoET relies on trusted hardware (Intel SGX) to prevent validators from cheating by manipulating waiting times. Sybil attacks are limited because participants must possess trusted hardware and are usually permissioned. However, security depends on the integrity of Intel SGX.",

    advantages: [

        "Very energy efficient",

        "Fair random validator selection",

        "Low computational overhead",

        "Suitable for enterprise blockchains"

    ],

    disadvantages: [

        "Requires Intel SGX hardware",

        "Not suitable for fully public networks",

        "Relies on trusted hardware manufacturer",

        "Lower decentralisation"

    ],

    steps: [

        "Each validator requests a random waiting time from Intel SGX.",

        "The trusted hardware securely generates the waiting period.",

        "Validators wait without performing intensive computations.",

        "The validator whose timer finishes first creates the next block.",

        "Other validators verify that the waiting time was genuine.",

        "The verified block is added to the blockchain."

    ],

    chains: [

        "sawtooth"

    ]

}

,

// =====================================================
// Bitcoin-NG
// =====================================================

bitcoinng: {

    id: "bitcoinng",

    short: "Bitcoin-NG",

    name: "Bitcoin-NG",

    family: "Hybrid Proof of Work",

    color: "#F97316",

    mechanism: "Key Blocks and Micro Blocks",

    description:
        "Bitcoin-NG (Next Generation) is a blockchain consensus protocol that improves the scalability of Proof of Work. Instead of using one block for both leader election and transaction confirmation, Bitcoin-NG separates these tasks into Key Blocks and Micro Blocks. Key Blocks are mined using Proof of Work to elect a leader, while the elected leader creates Micro Blocks to process transactions quickly until the next leader is elected.",

    blockTime: "Key Block: ~10 min | Micro Block: ~seconds",

    tps: 2000,

    trilemma: {

        scalability: 4,

        security: 5,

        decentralisation: 4

    },

    attack:
        "Bitcoin-NG inherits the security of Proof of Work because leaders are still elected through mining. A 51% attack would still require majority hash power. Temporary leaders could misbehave by delaying transactions, but they cannot rewrite previously confirmed history without controlling the mining power.",

    advantages: [

        "Much higher transaction throughput than Bitcoin",

        "Low confirmation latency",

        "Maintains Proof of Work security",

        "Separates mining from transaction processing"

    ],

    disadvantages: [

        "More complex protocol",

        "Requires protocol changes",

        "Not widely deployed in production",

        "Leader has temporary control until the next Key Block"

    ],

    steps: [

        "Miners compete to mine a Key Block using Proof of Work.",

        "The miner who finds the Key Block becomes the temporary leader.",

        "The leader immediately begins producing Micro Blocks without additional mining.",

        "Micro Blocks contain normal user transactions.",

        "Network nodes verify every Micro Block.",

        "When another Key Block is mined, leadership transfers to the new miner.",

        "The process repeats continuously."

    ],

    chains: [

        "bitcoinng"

    ]

}

};

// =====================================================
// BLOCKCHAINS
// =====================================================

const blockchains = {

    // =====================================================
    // Bitcoin
    // =====================================================

    bitcoin: {

        name: "Bitcoin",

        coin: "BTC",

        consensus: "pow",

        layer: "L1",

        language: "Bitcoin Script",

        website: "https://bitcoin.org",

        reason: "Designed for maximum security and decentralisation using Proof of Work."

    },

    // =====================================================
    // Litecoin
    // =====================================================

    litecoin: {

        name: "Litecoin",

        coin: "LTC",

        consensus: "pow",

        layer: "L1",

        language: "Bitcoin Script",

        website: "https://litecoin.org",

        reason: "Uses Proof of Work with the Scrypt hashing algorithm to achieve faster block generation than Bitcoin."

    },

    // =====================================================
    // Dogecoin
    // =====================================================

    dogecoin: {

        name: "Dogecoin",

        coin: "DOGE",

        consensus: "pow",

        layer: "L1",

        language: "Script",

        website: "https://dogecoin.com",

        reason: "Uses Proof of Work with AuxPoW (merged mining) alongside Litecoin for efficient mining."

    },

    // =====================================================
    // Ethereum
    // =====================================================

    ethereum: {

        name: "Ethereum",

        coin: "ETH",

        consensus: "pos",

        layer: "L1",

        language: "Solidity",

        website: "https://ethereum.org",

        reason: "Migrated to Proof of Stake to reduce energy consumption while supporting smart contracts and decentralized applications."

    },

    // =====================================================
    // Cardano
    // =====================================================

    cardano: {

        name: "Cardano",

        coin: "ADA",

        consensus: "pos",

        layer: "L1",

        language: "Plutus (Haskell)",

        website: "https://cardano.org",

        reason: "Uses the Ouroboros Proof of Stake protocol to provide energy-efficient and research-driven blockchain security."

    },

    // =====================================================
    // Polkadot
    // =====================================================

    polkadot: {

        name: "Polkadot",

        coin: "DOT",

        consensus: "pos",

        layer: "L1",

        language: "Rust (Substrate)",

        website: "https://polkadot.network",

        reason: "Uses Nominated Proof of Stake (NPoS) to secure multiple interconnected parachains."

    },

    // =====================================================
    // Avalanche
    // =====================================================

    avalanche: {

        name: "Avalanche",

        coin: "AVAX",

        consensus: "pos",

        layer: "L1",

        language: "Solidity (EVM)",

        website: "https://avax.network",

        reason: "Uses Avalanche consensus with Proof of Stake to achieve high throughput, low latency, and rapid transaction finality."

    },

    // =====================================================
    // Bitcoin-NG
    // =====================================================

    bitcoinng: {

        name: "Bitcoin-NG",

        coin: "Research Prototype",

        consensus: "bitcoinng",

        layer: "L1",

        language: "Not Applicable",

        website: "",

        reason: "A research protocol that improves Proof of Work scalability by separating leader election (Key Blocks) from transaction processing (Micro Blocks)."

    }

    ,

// =====================================================
// VeChain
// =====================================================

vechain: {

    name: "VeChain",

    coin: "VET",

    consensus: "poa",

    layer: "L1",

    language: "Solidity",

    website: "https://www.vechain.org",

    reason: "Uses Proof of Authority to provide fast, low-cost transactions for enterprise supply chain and business applications."

},

// =====================================================
// Palm Network
// =====================================================

palm: {

    name: "Palm Network",

    coin: "PALM",

    consensus: "poa",

    layer: "L1",

    language: "Solidity",

    website: "https://palm.io",

    reason: "Uses Proof of Authority to provide low-cost, energy-efficient NFT and digital asset transactions."

},

// =====================================================
// Hyperledger Fabric
// =====================================================

hyperledger: {

    name: "Hyperledger Fabric",

    coin: "None",

    consensus: "pbft",

    layer: "L1",

    language: "Chaincode (Go, Java, JS)",

    website: "https://www.hyperledger.org/projects/fabric",

    reason: "Enterprise permissioned blockchain using Byzantine Fault Tolerance for fast and secure transaction finality."

},

// =====================================================
// Hyperledger Sawtooth
// =====================================================

sawtooth: {

    name: "Hyperledger Sawtooth",

    coin: "None",

    consensus: "poet",

    layer: "L1",

    language: "Python, Go, JavaScript",

    website: "https://www.hyperledger.org/projects/sawtooth",

    reason: "Uses Proof of Elapsed Time (PoET) with Intel SGX for fair, energy-efficient consensus in enterprise environments."

},

// =====================================================
// Zilliqa
// =====================================================

zilliqa: {

    name: "Zilliqa",

    coin: "ZIL",

    consensus: "pbft",

    layer: "L1",

    language: "Scilla",

    website: "https://www.zilliqa.com",

    reason: "Combines sharding with PBFT-based consensus to improve scalability while maintaining security."

},

// =====================================================
// Slimcoin
// =====================================================

slimcoin: {

    name: "Slimcoin",

    coin: "SLM",

    consensus: "pob",

    layer: "L1",

    language: "None",

    website: "",

    reason: "Experimental cryptocurrency demonstrating Proof of Burn as its primary consensus mechanism."

},

// =====================================================
// Chia
// =====================================================

chia: {

    name: "Chia",

    coin: "XCH",

    consensus: "poc",

    layer: "L1",

    language: "Chialisp",

    website: "https://www.chia.net",

    reason: "Uses Proof of Space and Time to reduce energy consumption while maintaining blockchain security."

    }

    ,

// =====================================================
// BNB Chain
// =====================================================

bnb: {

    name: "BNB Chain",

    coin: "BNB",

    consensus: "poa",

    layer: "L1",

    language: "Solidity",

    website: "https://www.bnbchain.org",

    reason: "Uses Proof of Staked Authority (PoSA), a hybrid of PoA and PoS, to achieve high performance and low transaction fees."

    }

};