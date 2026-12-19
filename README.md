# Curtailment ONS — Balanço de Demanda

[![Dashboard](https://img.shields.io/badge/dashboard-GitHub%20Pages-f59e0b)](https://fernandojose01.github.io/curtailment-ons/)
[![Motor](https://img.shields.io/badge/motor-ONSBR%2Fdash__curtailment-2dd4bf)](https://github.com/ONSBR/dash_curtailment)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT%20%2B%20Apache%202.0-blue)](LICENSE)

**▶ [Abrir a dashboard](https://fernandojose01.github.io/curtailment-ons/?v=3)** — quanto de geração renovável é cortado no caso-exemplo PEN-2026, onde, quando e por quê.

A dashboard é separada em páginas, com menu fixo de navegação e tema preto
escuro:

| Página | Conteúdo |
|---|---|
| [Visão geral](https://fernandojose01.github.io/curtailment-ons/index.html?v=3) | KPIs de 2027, série mensal SIN × Nordeste, energético × confiabilidade e principais leituras |
| [Explorar](https://fernandojose01.github.io/curtailment-ons/explorar.html?v=3) | Filtros por subsistema, variável e ano; perfil horário, meses críticos e tabela anual |
| [Cenários](https://fernandojose01.github.io/curtailment-ons/cenarios.html?v=3) | MMGD do Nordeste +20% e carga do Nordeste +10%, com deltas e tabelas comparativas |
| [Metodologia](https://fernandojose01.github.io/curtailment-ons/metodologia.html?v=3) | Balanço de demanda, limitações, dados e reprodução |

Interface de estudo e visualização de resultados do simulador aberto
**Curtailment – Balanço de Demanda**, do Operador Nacional do Sistema Elétrico
(ONS), com cenários de sensibilidade executados sobre o caso-exemplo PEN-2026.

> **Aviso:** este é um projeto de estudo. Os números publicados aqui vêm do
> caso-exemplo PEN-2026 distribuído com o simulador do ONS e de sensibilidades
> sobre esse caso. Não são previsão oficial do ONS nem devem ser usados para
> decisão operacional ou comercial sem revisar premissas e limitações.

## O que é

O *curtailment* é o corte de geração renovável (eólica e solar) que ocorre
quando há geração maior do que o sistema consegue absorver ou escoar. O
simulador do ONS estima esse corte a partir de um balanço de demanda por
subsistema, separando duas causas:

- **Corte energético** — sobra de geração no SIN inteiro: mesmo com a
  transmissão livre, não há carga suficiente para absorver tudo.
- **Corte por confiabilidade** — gargalo de escoamento: a geração regional
  (principalmente Nordeste e Norte + Nordeste) supera a carga local mais o
  limite de exportação para os demais subsistemas.

Este repositório documenta o estudo da metodologia, publica os dados
pré-processados da interface e os resultados de dois cenários de
sensibilidade, e traz páginas estáticas (`index.html`, `explorar.html`,
`cenarios.html` e `metodologia.html`, com CSS e JavaScript compartilhados em
`assets/`) para explorar os resultados no navegador, sem servidor de
aplicação.

## Resultados principais (caso-exemplo PEN-2026)

Execução local do exemplo `exemples/PEN-2026/input` do repositório oficial:
56 meses, de maio/2026 a dezembro/2030. Valores em MWmed (média ponderada
pelas probabilidades de cenário de geração e de perfil de carga).

| Recorte | Corte total | Energético | Confiabilidade |
|---|---:|---:|---:|
| SIN, média de 2027 | 1.843,1 | 1.684,6 | 158,5 |
| Nordeste, média de 2027 | 1.469,0 | 1.312,1 | 156,8 |
| SIN, outubro/2027 | 4.476,8 | 4.072,0 | 404,7 |
| Nordeste, outubro/2027 | 3.664,5 | 3.264,3 | 400,2 |

Leitura rápida:

- No caso-exemplo, o corte é predominantemente **energético**, não por
  confiabilidade.
- O **Nordeste concentra a maior parte** do corte do SIN.
- Os meses críticos são principalmente **setembro e outubro**.
- O perfil horário concentra o corte no período diurno, com **pico às 10h**.

Detalhes completos, ano a ano e mês a mês:
[`resultados/pen2026-resumo.md`](resultados/pen2026-resumo.md).

## Cenários de sensibilidade

Dois cenários foram executados com o motor oficial sobre o mesmo caso-base,
alterando uma única entrada de cada vez (verificação por SHA-256 dos demais
arquivos de entrada):

### 1. MMGD do Nordeste +20%

Micro e minigeração distribuída do Nordeste multiplicada por 1,20 em todos os
56 períodos.

- Corte total do Nordeste em 2027: 1.469,0 → **1.642,6 MWmed (+11,8%)**
- Corte total do SIN em 2027: 1.843,1 → **2.053,3 MWmed (+11,4%)**
- O aumento é majoritariamente energético, mas a confiabilidade também sobe
  cerca de 21% em 2027, porque a geração adicional regional pressiona os
  limites de escoamento nas horas críticas.

Resumo completo: [`cenarios/mmgd-nordeste-20/resumo.md`](cenarios/mmgd-nordeste-20/resumo.md)
· dados: [`cenarios/mmgd-nordeste-20/comparativo.json`](cenarios/mmgd-nordeste-20/comparativo.json)

### 2. Carga do Nordeste +10%

Carga do Nordeste multiplicada por 1,10 em todos os 56 períodos.

- Corte total do Nordeste em 2027: 1.469,0 → **1.391,4 MWmed (−5,3%)**
- Corte total do SIN em 2027: 1.843,1 → **1.781,1 MWmed (−3,4%)**
- A queda vem toda da confiabilidade (−49,5% no Nordeste): mais carga local
  absorve parte da sobra regional e reduz o corte por limite de escoamento,
  enquanto o corte energético do Nordeste fica igual.

Resumo completo: [`cenarios/carga-nordeste-mais-10/resumo.md`](cenarios/carga-nordeste-mais-10/resumo.md)
· dados: [`cenarios/carga-nordeste-mais-10/comparativo.json`](cenarios/carga-nordeste-mais-10/comparativo.json)

## Metodologia resumida

1. **Balanço energético do SIN.** A demanda é atendida em ordem: MMGD, PCH e
   PCT entram primeiro; depois UHE mínima e UTE inflexível; EOL e UFV
   ocupam o espaço restante. Se sobra geração, o corte é rateado
   proporcionalmente entre EOL e UFV, até o limite físico das duas. Sobra
   residual vira `CORTE DIST` (diagnóstico nesta versão do modelo).
2. **Limites de escoamento.** Para o Nordeste (limite NE) e para Norte +
   Nordeste (limite NNE), o destino possível é carga local + limite de
   exportação. O excesso vira corte por confiabilidade, em cascata: primeiro
   o Nordeste pelo limite NE; o adicional do NNE é cortado preferencialmente
   no Norte.
3. **Categorização sem dupla contagem.** Se o corte energético já cobre o
   exigido pelo limite, não há corte adicional de confiabilidade; só o
   adicional além do energético é classificado como confiabilidade.
4. **Fechamento do balanço.** Se faltar energia após o corte renovável, entram
   UHE adicional e UTE adicional; o residual é déficit.
5. **Probabilidade.** Cada mês combina cenários de geração e perfis de carga
   com probabilidades próprias. O MWmed mensal é
   `soma(probabilidade do cenário × probabilidade do perfil × valor) / 24`;
   o anual é a média dos meses do ano (2026 é parcial, maio a dezembro).

Mapa mental, glossário e exemplos numéricos trabalhados:
[`docs/metodologia.md`](docs/metodologia.md) ·
roteiro de estudo por blocos: [`docs/roteiro-estudo.md`](docs/roteiro-estudo.md).

### Limitações

- É uma sensibilidade sobre um caso-exemplo, não uma previsão oficial.
- O modelo rateia o corte apenas entre EOL/UFV centralizadas e não representa
  todas as restrições internas aos subsistemas, indisponibilidades externas,
  rampas nem unit commitment detalhado — tende a subestimar o curtailment
  real total.
- Resultados devem ser lidos como tendência de cenário, não como valor exato.

## Como rodar

### Explorar os resultados (interface)

As páginas são estáticas e leem `data/interface-data.json` e os arquivos
`comparativo.json` dos cenários. Sirva a pasta com qualquer servidor HTTP
local (abrir o arquivo direto pode bloquear a leitura do JSON no navegador):

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

### Reproduzir as simulações (motor oficial)

O motor não é redistribuído aqui. Clone o repositório oficial do ONS e siga
as instruções dele:

```bash
git clone https://github.com/ONSBR/dash_curtailment
```

Com as saídas Parquet do motor em mãos, o script
[`scripts/agregar.py`](scripts/agregar.py) mostra como os resultados foram
agregados em MWmed mensal, anual e perfil horário (requer `pandas` e
`pyarrow`). Ajuste os caminhos no topo do script para as suas pastas de
saída do caso-base e do cenário.

## Estrutura do projeto

```text
.
├── index.html                  # visão geral e KPIs
├── explorar.html               # explorador interativo e tabela anual
├── cenarios.html               # MMGD +20% e carga NE +10%
├── metodologia.html            # metodologia, limitações e reprodução
├── assets/
│   ├── style.css               # tema preto escuro e layout responsivo
│   └── common.js               # formatação, leitura de dados e gráficos
├── data/
│   └── interface-data.json     # resultados PEN-2026 pré-processados (MWmed)
├── docs/
│   ├── metodologia.md          # mapa mental, glossário e exemplos
│   └── roteiro-estudo.md       # roteiro de estudo por blocos
├── resultados/
│   └── pen2026-resumo.md       # resumo completo do caso-base
├── cenarios/
│   ├── mmgd-nordeste-20/       # MMGD do Nordeste +20%
│   └── carga-nordeste-mais-10/ # carga do Nordeste +10%
└── scripts/
    └── agregar.py              # agregação das saídas do motor em MWmed
```

## Créditos e licença

- **Motor de simulação e caso-exemplo PEN-2026:** Operador Nacional do
  Sistema Elétrico (ONS), repositório oficial
  [ONSBR/dash_curtailment](https://github.com/ONSBR/dash_curtailment),
  licenciado sob **Apache License 2.0**. Este repositório não redistribui o
  código do motor; os dados publicados são resultados derivados da execução
  do exemplo oficial, com os créditos aqui registrados.
- **Interface, documentação, agregação e cenários de sensibilidade:**
  Fernando José, estudante de Engenharia Elétrica na UFRN e analista de
  gestão de energia no mercado livre, em Natal/RN. Projeto de estudo pessoal,
  sem vínculo com o ONS.

O código e a documentação de autoria própria deste repositório estão sob a
licença MIT (arquivo `LICENSE`). O material do ONS permanece sob a licença
Apache 2.0 do repositório oficial.
