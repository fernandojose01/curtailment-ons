# Cenário Carga_Variando_10% — comparação com PEN-2026

## Interpretação aplicada

Aplicado **+10% somente às linhas de carga do Nordeste** em `carga.csv`, multiplicando `VALOR` por **1,10** em todos os 56 períodos (mai/2026–dez/2030). MMGD, EOL, UFV e limites não foram alterados. Foram alteradas 8.064 das 40.320 linhas de `carga.csv`; os outros quatro CSVs permaneceram idênticos ao caso-base por SHA-256.

## Método

MWmed mensal = soma(probabilidade do cenário × probabilidade do perfil de carga × valor) / 24. MWmed anual = média dos meses do ano; 2026 é parcial (mai–dez). Perfil horário = soma ponderada dividida pelo número de meses do recorte. Tempo do motor: **141 s**.

## SIN

### Ano de 2027 (MWmed)

| Variável | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| Corte total | 1.843,1 | 1.781,1 | -61,9 | -3,4% |
| Energético | 1.684,6 | 1.701,1 | +16,5 | +1,0% |
| Confiabilidade | 158,5 | 80,0 | -78,4 | -49,5% |
| Corte EOL | 1.016,3 | 964,1 | -52,2 | -5,1% |
| Corte UFV | 826,8 | 817,0 | -9,8 | -1,2% |
| MMGD | 8.791,7 | 8.791,7 | +0,0 | +0,0% |
| Carga | 88.161,7 | 88.161,7 | +0,0 | +0,0% |

### Outubro/2027 (MWmed)

| Variável | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| Corte total | 4.476,8 | 4.331,0 | -145,8 | -3,3% |
| Energético | 4.072,0 | 4.126,1 | +54,1 | +1,3% |
| Confiabilidade | 404,7 | 204,9 | -199,9 | -49,4% |
| Corte EOL | 2.638,7 | 2.505,0 | -133,7 | -5,1% |
| Corte UFV | 1.838,0 | 1.826,0 | -12,1 | -0,7% |
| MMGD | 10.449,4 | 10.449,4 | +0,0 | +0,0% |
| Carga | 89.018,9 | 89.018,9 | +0,0 | +0,0% |

### Corte total anual (MWmed)

| Ano | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| 2026 (parcial) | 2.136,6 | 2.072,8 | -63,8 | -3,0% |
| 2027 | 1.843,1 | 1.781,1 | -61,9 | -3,4% |
| 2028 | 1.685,1 | 1.610,7 | -74,4 | -4,4% |
| 2029 | 1.462,0 | 1.394,7 | -67,3 | -4,6% |
| 2030 | 1.192,2 | 1.146,6 | -45,6 | -3,8% |

### Pico do perfil horário médio do corte total

| Recorte | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| 2027 | 7.551,4 MW às 10h | 7.385,1 MW às 10h | -166,2 MW | -2,2% |
| mai/2026–dez/2030 | 6.899,8 MW às 10h | 6.686,5 MW às 10h | -213,3 MW | -3,1% |

## Nordeste

### Ano de 2027 (MWmed)

| Variável | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| Corte total | 1.469,0 | 1.391,4 | -77,6 | -5,3% |
| Energético | 1.312,1 | 1.312,1 | +0,0 | +0,0% |
| Confiabilidade | 156,8 | 79,2 | -77,6 | -49,5% |
| Corte EOL | 953,2 | 899,6 | -53,6 | -5,6% |
| Corte UFV | 515,8 | 491,8 | -24,0 | -4,7% |
| MMGD | 2.003,5 | 2.003,5 | +0,0 | +0,0% |
| Carga | 14.835,9 | 16.319,5 | +1.483,6 | +10,0% |

### Outubro/2027 (MWmed)

| Variável | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| Corte total | 3.664,5 | 3.466,9 | -197,6 | -5,4% |
| Energético | 3.264,3 | 3.264,3 | +0,0 | +0,0% |
| Confiabilidade | 400,2 | 202,6 | -197,6 | -49,4% |
| Corte EOL | 2.485,6 | 2.346,3 | -139,3 | -5,6% |
| Corte UFV | 1.178,9 | 1.120,6 | -58,3 | -4,9% |
| MMGD | 2.375,5 | 2.375,5 | +0,0 | +0,0% |
| Carga | 15.421,3 | 16.963,4 | +1.542,1 | +10,0% |

### Corte total anual (MWmed)

| Ano | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| 2026 (parcial) | 1.708,0 | 1.627,2 | -80,8 | -4,7% |
| 2027 | 1.469,0 | 1.391,4 | -77,6 | -5,3% |
| 2028 | 1.353,4 | 1.266,4 | -87,0 | -6,4% |
| 2029 | 1.168,9 | 1.091,6 | -77,3 | -6,6% |
| 2030 | 937,9 | 886,5 | -51,4 | -5,5% |

### Pico do perfil horário médio do corte total

| Recorte | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| 2027 | 6.014,5 MW às 10h | 5.734,6 MW às 10h | -279,9 MW | -4,7% |
| mai/2026–dez/2030 | 5.526,6 MW às 10h | 5.216,4 MW às 10h | -310,2 MW | -5,6% |

## Leitura

- Em 2027, a carga média do Nordeste sobe de 14.835,9 para 16.319,5 MWmed (+1.483,6; +10,0%). Mesmo assim, o corte total do Nordeste **cai** de 1.469,0 para 1.391,4 MWmed (-77,6; -5,3%) e o do SIN cai de 1.843,1 para 1.781,1 MWmed (-61,9; -3,4%).
- A queda vem toda da confiabilidade: no Nordeste, o corte por confiabilidade cai de 156,8 para 79,2 MWmed (-49,5%), enquanto o energético fica igual (1.312,1 MWmed). Mais carga local absorve parte da sobra regional e reduz a necessidade de corte elétrico NE/NNE nas horas críticas; no SIN, o energético sobe só +16,5 MWmed (+1,0%) por reclassificação, mais que compensado pela queda da confiabilidade.
- Em outubro/2027, o corte total do Nordeste vai de 3.664,5 para 3.466,9 MWmed (-197,6; -5,4%) e o do SIN de 4.476,8 para 4.331,0 MWmed (-145,8; -3,3%), também só por confiabilidade no Nordeste.
- O pico do perfil horário médio permanece às 10h nos dois recortes e nos dois subsistemas, mas com magnitude menor no cenário.
- `CORTE DIST` e `DEFICIT` permanecem praticamente zero nos recortes principais (valores completos no JSON).

## Limitações

É uma sensibilidade sobre o caso-exemplo PEN-2026, não uma previsão oficial. O modelo só rateia corte entre EOL/UFV centralizadas, não representa todas as restrições internas nem indisponibilidades externas e tende a subestimar o curtailment real total. A agregação reproduziu os valores-base de `interface-data.json` com diferença máxima de 0,00041 MWmed nos recortes validados.

## Arquivos

- `comparativo.json`: dados comparativos completos.
- `verificacao-entrada.json`: hashes e verificação da alteração de entrada.
- `execucao.log`: log do motor ONS.
- `motor/input/` e `motor/output/`: entradas e Parquets isolados do cenário.
