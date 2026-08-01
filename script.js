let radarChart;

function loadAlgorithm(algo){

    const nameEl = document.getElementById("algoName");
    nameEl.textContent = algo.name;
    nameEl.style.color = algo.color;

    document.getElementById("algoDescription").textContent = algo.description;

    const countEl = document.getElementById("chainCountDisplay");
    if(countEl) countEl.textContent = `Blockchains Implementing ${algo.name}`;

    const advList = document.getElementById("algoAdvantages");
    if(advList) {
        advList.innerHTML = "";
        if(algo.advantages) {
            algo.advantages.forEach(adv => {
                advList.innerHTML += `<li style="margin-bottom:8px;">${adv}</li>`;
            });
        }
    }

    const disList = document.getElementById("algoDisadvantages");
    if(disList) {
        disList.innerHTML = "";
        if(algo.disadvantages) {
            algo.disadvantages.forEach(dis => {
                disList.innerHTML += `<li style="margin-bottom:8px;">${dis}</li>`;
            });
        }
    }

    document.getElementById("blockTime").textContent =
    algo.blockTime;

    document.getElementById("tps").textContent =
    algo.tps;

    const stepList=document.getElementById("steps");

    stepList.innerHTML="";

    algo.steps.forEach(step=>{

    const li=document.createElement("li");

    li.textContent=step;

    stepList.appendChild(li);

    });

    const tri = algo.trilemma;

    document.getElementById("scaleBar").style.width =
    tri.scalability * 20 + "%";

    document.getElementById("securityBar").style.width =
    tri.security * 20 + "%";

    document.getElementById("decentralBar").style.width =
    tri.decentralisation * 20 + "%";

    document.getElementById("scaleValue").textContent =
    tri.scalability + "/5";

    document.getElementById("securityValue").textContent =
    tri.security + "/5";

    document.getElementById("decentralValue").textContent =
    tri.decentralisation + "/5";

    document.getElementById("attackText").textContent =
    algo.attack;

    const container = document.getElementById("chainCards");

    let html = "";

    algo.chains.forEach(id => {

        const chain = blockchains[id];

        if (!chain) return;

        html += `

        <div class="chain-card">

            <h3>${chain.name}</h3>

            <p><strong>Coin:</strong> ${chain.coin}</p>

            <p><strong>Consensus:</strong> ${algo.short}</p>

            <p><strong>Layer:</strong> ${chain.layer}</p>

            <p>${chain.reason}</p>

        </div>

        `;

    });

    container.innerHTML = html;

    updateRadarChart(algo);
}

function updateRadarChart(algo) {
    const data = [
        algo.trilemma.scalability,
        algo.trilemma.security,
        algo.trilemma.decentralisation
    ];

    if (radarChart) {
        radarChart.data.datasets[0].label = algo.short;
        radarChart.data.datasets[0].data = data;
        radarChart.data.datasets[0].borderColor = algo.color;
        radarChart.data.datasets[0].pointBackgroundColor = algo.color;
        radarChart.data.datasets[0].backgroundColor = algo.color + "55";
        radarChart.update();
        return;
    }

    const ctx = document.getElementById("radarChart").getContext("2d");
    radarChart = new Chart(ctx, {
        type: "radar",
        data: {
            labels: [
                "Scalability",
                "Security",
                "Decentralisation"
            ],
            datasets: [{
                label: algo.short,
                data: data,
                backgroundColor: algo.color + "55",
                borderColor: algo.color,
                borderWidth: 3,
                pointBackgroundColor: algo.color,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    min: 0,
                    max: 5,
                    ticks: {
                        stepSize: 1,
                        color: "#cbd5e1"
                    },
                    angleLines: {
                        color: "#475569"
                    },
                    grid: {
                        color: "#475569"
                    },
                    pointLabels: {
                        color: "#ffffff",
                        font: {
                            size: 15
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function renderStaticLayerSection() {
    const container = document.getElementById("layer1Chains");
    const l1Chains = [
        { name: "Bitcoin",            coin: "BTC",  consensus: "PoW"  },
        { name: "Ethereum",           coin: "ETH",  consensus: "PoS"  },
        { name: "Cardano",            coin: "ADA",  consensus: "PoS"  },
        { name: "Litecoin",           coin: "LTC",  consensus: "PoW"  },
        { name: "Dogecoin",           coin: "DOGE", consensus: "PoW"  },
        { name: "Avalanche",          coin: "AVAX", consensus: "PoS"  },
        { name: "VeChain",            coin: "VET",  consensus: "PoA"  },
        { name: "Hyperledger Fabric", coin: "—",    consensus: "PBFT" },
        { name: "Zilliqa",            coin: "ZIL",  consensus: "PBFT" },
        { name: "Chia",               coin: "XCH",  consensus: "PoC"  },
    ];
    let html = "";
    l1Chains.forEach(c => {
        html += `
        <div style="display:flex; justify-content:space-between; align-items:center;
                    padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.05);">
            <span style="color:#e2e8f0; font-size:14px;">${c.name}</span>
            <span style="background:rgba(96,165,250,0.15); color:#60a5fa;
                         font-size:11px; padding:2px 8px; border-radius:999px;
                         border:1px solid rgba(96,165,250,0.25);">${c.consensus}</span>
        </div>`;
    });
    if (container) container.innerHTML = html;
}

function renderStaticL2Section() {
    const container = document.getElementById("layer2Chains");
    const l2Chains = [
        { name: "Arbitrum",     coin: "ARB",   builds: "Ethereum" },
        { name: "Optimism",     coin: "OP",    builds: "Ethereum" },
        { name: "zkSync Era",   coin: "ZK",    builds: "Ethereum" },
        { name: "Polygon zkEVM",coin: "POL",   builds: "Ethereum" },
        { name: "Starknet",     coin: "STRK",  builds: "Ethereum" },
    ];
    let html = "";
    l2Chains.forEach(c => {
        html += `
        <div style="display:flex; justify-content:space-between; align-items:center;
                    padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.05);">
            <span style="color:#e2e8f0; font-size:14px;">${c.name}</span>
            <span style="background:rgba(167,139,250,0.15); color:#a78bfa;
                         font-size:11px; padding:2px 8px; border-radius:999px;
                         border:1px solid rgba(167,139,250,0.25);">on ${c.builds}</span>
        </div>`;
    });
    if (container) container.innerHTML = html;
}

function renderStaticLanguageTable() {
    const tbody = document.getElementById("languageTableBody");
    const tableData = [
        { name: "Ethereum", consensus: "PoS", language: "Solidity" },
        { name: "Cardano", consensus: "PoS", language: "Plutus" },
        { name: "Hyperledger Fabric", consensus: "PBFT", language: "Chaincode (Go, Java, JS)" },
        { name: "Zilliqa", consensus: "PBFT", language: "Scilla" },
        { name: "VeChain", consensus: "PoA", language: "Solidity" },
        { name: "Chia", consensus: "PoC", language: "Chialisp" }
    ];
    
    let html = "";
    tableData.forEach(chain => {
        html += `
        <tr>
            <td style="padding:14px; text-align:left; border:1px solid rgba(255,255,255,.05); border-radius:8px; background:#1f2937; color:#94a3b8;">${chain.name}</td>
            <td style="padding:14px; text-align:left; border:1px solid rgba(255,255,255,.05); border-radius:8px; background:#1f2937; color:#94a3b8;">${chain.consensus}</td>
            <td style="padding:14px; text-align:left; border:1px solid rgba(255,255,255,.05); border-radius:8px; background:#1f2937; color:#94a3b8;">${chain.language}</td>
        </tr>
        `;
    });
    if (tbody) tbody.innerHTML = html;
}

// Ensure they render on page load
document.addEventListener("DOMContentLoaded", () => {
    renderStaticLayerSection();
    renderStaticL2Section();
    renderStaticLanguageTable();
});

// Search functionality
document.addEventListener("DOMContentLoaded", () => {
    const searchBox = document.getElementById("searchBox");
    if(searchBox) {
        searchBox.addEventListener("input", function(e) {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll(".chain-card");
            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if(text.includes(term)){
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }
});

function createButtons(){

    const container=document.getElementById("algorithmButtons");

    container.innerHTML="";

    for(const key in algorithms){

        const algo=algorithms[key];

        const btn=document.createElement("button");

        btn.textContent=algo.short;

        btn.classList.add("algo-btn");

        btn.onclick = () => {

            document.querySelectorAll(".algo-btn")
                .forEach(button =>
                    button.classList.remove("active")
                );

            btn.classList.add("active");

            loadAlgorithm(algo);

        };

        container.appendChild(btn);
        if(key==="pow")
          btn.classList.add("active");

    }

}

function generateCompatibilityMatrix(){

    const table=document.getElementById("compatibilityMatrix");

    const chains=Object.values(blockchains);

    let html="<tr><th></th>";

    // Header Row

    chains.forEach(chain=>{

        html+=`<th>${chain.name}</th>`;

    });

    html+="</tr>";

    // Rows

    chains.forEach(chain1=>{

        html+=`<tr><th>${chain1.name}</th>`;

        chains.forEach(chain2=>{

            if(chain1.name===chain2.name){

                html+=`<td class="self">—</td>`;

            }

            else if(chain1.consensus===chain2.consensus){

                html+=`<td class="same">✔</td>`;

            }

            else{

                html+=`<td class="diff">✖</td>`;

            }

        });

        html+="</tr>";

    });

    table.innerHTML=html;

}

createButtons();
loadAlgorithm(algorithms.pow);
generateCompatibilityMatrix();

document.getElementById("algoCount").textContent =
Object.keys(algorithms).length;

document.getElementById("chainCount").textContent =
Object.keys(blockchains).length;
