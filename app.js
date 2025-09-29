// ETF Daily Master Web App

document.addEventListener("DOMContentLoaded", () => {
    const generateBtn = document.getElementById("generate-report");
    const progressContainer = document.getElementById("progress-container");
    const progressFill = document.getElementById("progress-fill");
    const progressText = document.getElementById("progress-text");
    const reportContainer = document.getElementById("report-container");
    const timestampElem = document.getElementById("timestamp");
    const marketStatusElem = document.getElementById("market-status");

    // Simulated dataset - replace with real fetch if available
    const demoData = {
        currentTime: "29 de setembro de 2025, 16:58",
        marketStatus: "Fechado",
        headlines: [
            { source: "Barron's", title: "Fed Officials Signal Measured Approach to Future Rate Cuts", summary: "Federal Reserve officials emphasized data-dependent policy decisions amid mixed economic signals and persistent inflation concerns." },
            { source: "MarketWatch", title: "Technology Stocks Face Headwinds from Rising Treasury Yields", summary: "Higher Treasury yields continue to pressure growth stocks and tech valuations as investors reassess risk-reward profiles." },
            { source: "Reuters", title: "Dollar Strength Weighs on Commodity Prices and International ETFs", summary: "A stronger U.S. dollar pressured commodity prices and emerging market assets, with gold and oil posting notable declines." }
        ],
        topGainers: [
            { ticker: "SQQQ", change: +8.2, leveraged: true },
            { ticker: "SOXS", change: +9.0, leveraged: true },
            { ticker: "TLT", change: +1.8, leveraged: false },
            { ticker: "GLD", change: +1.2, leveraged: false },
            { ticker: "XLP", change: +0.8, leveraged: false }
        ],
        topLosers: [
            { ticker: "TQQQ", change: -8.4, leveraged: true },
            { ticker: "SOXL", change: -9.1, leveraged: true },
            { ticker: "SMH", change: -3.7, leveraged: false },
            { ticker: "QQQ", change: -2.8, leveraged: false },
            { ticker: "MGK", change: -2.4, leveraged: false }
        ],
        fearGreed: {
            value: 28,
            description: "Extreme Fear",
            subIndicators: [
                { name: "Market Momentum", status: "Extreme Fear", emoji: "🔴" },
                { name: "Stock Price Strength", status: "Fear", emoji: "🔴" },
                { name: "Stock Price Breadth", status: "Extreme Fear", emoji: "🔴" },
                { name: "Put and Call Options", status: "Fear", emoji: "🔴" },
                { name: "Junk Bond Demand", status: "Extreme Fear", emoji: "🔴" },
                { name: "Market Volatility (VIX)", status: "Fear", emoji: "🔴" },
                { name: "Safe Haven Demand", status: "Extreme Fear", emoji: "🔴" }
            ]
        },
        portfolio: [
            { block: "Alt Hedge (IBIT)", status: "🔴", risk: "Risco Alto", commentary: "Bitcoin ETF mantém alta correlação com tech stocks, oferecendo pouca diversificação em ambiente risk-off." },
            { block: "Equity Core (SPY, RSP, MGK, MOAT)", status: "🔴", risk: "Risco Crescente", commentary: "Núcleo equity sob pressão generalizada de yields altos." },
            { block: "Fixed Income (TLT, BNDI, SRLN)", status: "🟢", risk: "Risco Diminuindo", commentary: "Segmento se destaca em flight-to-quality." },
            { block: "Commodities (GLD, XLE)", status: "🟡", risk: "Risco Moderado", commentary: "Commodities divididos: GLD beneficia de safe-haven demand." }
        ],
        conclusion: "Mercado em extremo medo com sentimento negativo na maioria dos indicadores. Recomenda-se defensividade e preferência por renda fixa de qualidade e ouro."
    };

    function updateTimestampAndStatus() {
        timestampElem.textContent = `As of ${demoData.currentTime} America/São_Paulo`;
        marketStatusElem.textContent = `Mercado: ${demoData.marketStatus}`;
    }

    function createHeadlineSection() {
        const section = document.createElement("section");
        section.className = "report-section";

        section.innerHTML = `<h2>📰 Manchetes & Contexto Macro</h2>`;
        demoData.headlines.forEach(h => {
            const p = document.createElement("p");
            p.innerHTML = `<strong>${h.source}</strong>: "${h.title}" - ${h.summary}`;
            section.appendChild(p);
        });

        const analystComment = document.createElement("div");
        analystComment.className = "analyst-comment";
        analystComment.textContent = "Comentário do analista: Ambiente de grande incerteza macroeconômica com ênfase nas decisões do Fed e volatilidade nas ações de tecnologia.";
        section.appendChild(analystComment);

        return section;
    }

    function createTopMoversSection() {
        const section = document.createElement("section");
        section.className = "report-section";

        section.innerHTML = `<h2>2.1) Top 5 Altas/Baixas (Incluindo Alavancados)</h2>`;

        const gainersTable = document.createElement("table");
        gainersTable.className = "table";
        gainersTable.innerHTML = `<thead><tr><th>🟢 Top 5 Altas (Gainers)</th><th>Change</th><th>Tipo</th></tr></thead>`;
        const gainedRows = demoData.topGainers.map(g => `<tr><td>${g.ticker}</td><td class="positive">${g.change.toFixed(2)}%</td><td>${g.leveraged ? 'Alavancado' : 'Regular'}</td></tr>`).join("");
        gainersTable.innerHTML += `<tbody>${gainedRows}</tbody>`;

        const losersTable = document.createElement("table");
        losersTable.className = "table";
        losersTable.innerHTML = `<thead><tr><th>🔴 Top 5 Baixas (Losers)</th><th>Change</th><th>Tipo</th></tr></thead>`;
        const loserRows = demoData.topLosers.map(g => `<tr><td>${g.ticker}</td><td class="negative">${g.change.toFixed(2)}%</td><td>${g.leveraged ? 'Alavancado' : 'Regular'}</td></tr>`).join("");
        losersTable.innerHTML += `<tbody>${loserRows}</tbody>`;

        section.appendChild(gainersTable);
        section.appendChild(losersTable);

        const analystComment = document.createElement("div");
        analystComment.className = "analyst-comment";
        analystComment.textContent = "Comentário do analista: Movimentos significativos nos ETFs alavancados refletem volatilidade e sentimento forte no mercado.";
        section.appendChild(analystComment);

        return section;
    }

    function createFearGreedSection() {
        const section = document.createElement("section");
        section.className = "report-section";

        section.innerHTML = `<h2>10) Sentimento — Análise do Fear & Greed Index (CNN Business)</h2>
        <p><strong>Índice Geral: ${demoData.fearGreed.value} - ${demoData.fearGreed.description} 🔴</strong></p>`;

        const subIndTable = document.createElement("table");
        subIndTable.className = "table";
        subIndTable.innerHTML = `<thead><tr><th>Sub-Indicador</th><th>Status Atual</th><th>Semáforo</th></tr></thead>`;
        const rows = demoData.fearGreed.subIndicators.map(si => `<tr><td>${si.name}</td><td>${si.status}</td><td>${si.emoji}</td></tr>`).join("");
        subIndTable.innerHTML += `<tbody>${rows}</tbody>`;
        section.appendChild(subIndTable);

        const analystComment = document.createElement("div");
        analystComment.className = "analyst-comment";
        analystComment.textContent = "Análise integrada: Mercado em extremo medo em diversos indicadores técnicos e de sentimento, sugerindo ambiente de aversão ao risco intenso.";
        section.appendChild(analystComment);

        return section;
    }

    function createPortfolioSection() {
        const section = document.createElement("section");
        section.className = "report-section";
        section.innerHTML = `<h2>11) Portfolio Update & Commentary (por bloco)</h2>`;

        demoData.portfolio.forEach(p => {
            const pBlock = document.createElement("div");
            pBlock.innerHTML = `<h3>${p.block} ${p.status} ${p.risk}</h3><p>${p.commentary}</p>`;
            section.appendChild(pBlock);
        });

        return section;
    }

    function createConclusionSection() {
        const section = document.createElement("section");
        section.className = "report-section";
        section.innerHTML = `<h2>14) Conclusão Acionável (Setup da Semana)</h2><p>${demoData.conclusion}</p>`;
        return section;
    }

    async function generateReport() {
        reportContainer.innerHTML = "";
        reportContainer.classList.remove("hidden");
        progressContainer.classList.remove("hidden");
        progressFill.style.width = "0%";

        updateTimestampAndStatus();

        // Simple simulated progress
        const steps = [
            {msg: "Carregando Manchetes & Contexto Macro...", fn: createHeadlineSection},
            {msg: "Analisando Top Movers...", fn: createTopMoversSection},
            {msg: "Analisando Fear & Greed Index...", fn: createFearGreedSection},
            {msg: "Atualizando Portfolio Commentary...", fn: createPortfolioSection},
            {msg: "Gerando Conclusão Acionável...", fn: createConclusionSection}
        ];

        for (let i = 0; i < steps.length; i++) {
            progressText.textContent = steps[i].msg;
            progressFill.style.width = `${((i+1)/steps.length)*100}%`;
            await new Promise(r => setTimeout(r, 900));  // Simulate loading delay

            const sectionElem = steps[i].fn();
            reportContainer.appendChild(sectionElem);
        }

        progressContainer.classList.add("hidden");
    }

    generateBtn.addEventListener("click", () => {
        generateBtn.disabled = true;
        generateBtn.querySelector(".btn-text").classList.add("hidden");
        generateBtn.querySelector(".btn-loading").classList.remove("hidden");

        generateReport().finally(() => {
            generateBtn.disabled = false;
            generateBtn.querySelector(".btn-text").classList.remove("hidden");
            generateBtn.querySelector(".btn-loading").classList.add("hidden");
        });
    });

    // Initialize timestamp and status on load
    updateTimestampAndStatus();
});
