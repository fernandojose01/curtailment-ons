"use strict";

/* Utilidades compartilhadas pelas páginas da dashboard.
   Os dados são somente os resultados públicos pré-processados do
   caso-exemplo PEN-2026 e dos dois cenários de sensibilidade. */
window.Curtailment = (() => {
  const SUBS = ["SIN", "Nordeste", "Norte", "SE/CO", "Sul"];
  const VARIAVEIS = [
    "CORTE TOTAL", "CORTE ENERGETICO", "CORTE CONFIABILIDADE",
    "CORTE EOL", "CORTE UFV", "CORTE DIST", "DEFICIT",
    "CARGA", "EOL", "UFV", "MMGD", "UHE", "UTE"
  ];
  const ANOS = [2026, 2027, 2028, 2029, 2030];
  const MESES = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
  ];
  const MESES_CURTOS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const CORES = {
    amber: "#f5a30b",
    orange: "#fb923c",
    teal: "#2dd4bf",
    blue: "#60a5fa",
    slate: "#a1a1aa"
  };

  const fmt0 = v => Math.round(v).toLocaleString("pt-BR");
  const fmt1 = v => v.toLocaleString("pt-BR", {minimumFractionDigits: 1, maximumFractionDigits: 1});
  const fmtPct = v => (v > 0 ? "+" : v < 0 ? "−" : "") + fmt1(Math.abs(v)) + "%";
  const fmtDelta = v => (v > 0 ? "+" : v < 0 ? "−" : "") + fmt0(Math.abs(v));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));

  async function buscarJSON(caminho) {
    const resposta = await fetch(`${caminho}?v=3`);
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status} ao ler ${caminho}`);
    return resposta.json();
  }

  function erroDados(elemento) {
    elemento.innerHTML = `
      <div class="card">
        <h3>Não foi possível ler os dados</h3>
        <p class="dim" style="margin:0">Sirva a pasta com um servidor HTTP local
        (<span class="num">python3 -m http.server</span>) ou abra a versão publicada no GitHub Pages.</p>
      </div>`;
  }

  const charts = {};
  function configurarChart() {
    if (!window.Chart) return;
    Chart.defaults.color = "#a1a1aa";
    Chart.defaults.font.family = "Inter, system-ui, sans-serif";
    Chart.defaults.borderColor = "rgba(255,255,255,.08)";
  }
  function desenhar(id, cfg) {
    const el = document.getElementById(id);
    if (!el || !window.Chart) return;
    if (charts[id]) charts[id].destroy();
    charts[id] = new Chart(el, cfg);
  }
  function opcoesGrafico(unidade, mostrarLegenda = true) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {mode: "index", intersect: false},
      plugins: {
        legend: {
          display: mostrarLegenda,
          labels: {usePointStyle: true, boxWidth: 8, color: "#d4d4d8", font: {size: 13}}
        },
        tooltip: {
          backgroundColor: "#151518",
          borderColor: "#383842",
          borderWidth: 1,
          titleColor: "#f4f4f5",
          bodyColor: "#d4d4d8",
          padding: 12,
          callbacks: {label: c => ` ${c.dataset.label}: ${fmt0(c.parsed.y)} ${unidade}`}
        }
      },
      scales: {
        x: {grid: {display: false}, ticks: {maxTicksLimit: 12, color: "#85858f", font: {size: 11}}},
        y: {
          beginAtZero: true,
          grid: {color: "rgba(255,255,255,.07)"},
          ticks: {color: "#85858f", font: {size: 11}, callback: v => fmt0(v)}
        }
      }
    };
  }

  configurarChart();

  return {
    SUBS, VARIAVEIS, ANOS, MESES, MESES_CURTOS, CORES,
    fmt0, fmt1, fmtPct, fmtDelta, esc,
    buscarJSON, erroDados, desenhar, opcoesGrafico
  };
})();
