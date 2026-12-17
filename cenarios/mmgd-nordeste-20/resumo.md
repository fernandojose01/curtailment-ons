# Cenário MMGD_NORDESTE_20% — comparação com PEN-2026

## Interpretação aplicada

Aplicado **+20% somente às linhas de MMGD do Nordeste** em `mmgd.csv`, multiplicando `Geracao_Min` e `Geracao_Max` por **1,20** em todos os 56 períodos (mai/2026–dez/2030). Carga, EOL, UFV e limites não foram alterados. Foram alteradas 1.344 das 5.376 linhas de `mmgd.csv`; os outros quatro CSVs permaneceram idênticos ao caso-base por SHA-256.

## Método

MWmed mensal = soma(probabilidade do cenário × probabilidade do perfil de carga × valor) / 24. MWmed anual = média dos meses do ano; 2026 é parcial (mai–dez). Perfil horário = soma ponderada dividida pelo número de meses do recorte. Tempo do motor: **169 s**.

## SIN

### Ano de 2027 (MWmed)

| Variável | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| Corte total | 1.843,1 | 2.053,3 | +210,2 | +11,4% |
| Energético | 1.684,6 | 1.861,4 | +176,8 | +10,5% |
| Confiabilidade | 158,5 | 191,8 | +33,4 | +21,1% |
| Corte EOL | 1.016,3 | 1.132,1 | +115,8 | +11,4% |
| Corte UFV | 826,8 | 921,2 | +94,4 | +11,4% |
| MMGD | 8.791,7 | 9.192,4 | +400,7 | +4,6% |

### Outubro/2027 (MWmed)

| Variável | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| Corte total | 4.476,8 | 4.878,9 | +402,1 | +9,0% |
| Energético | 4.072,0 | 4.409,5 | +337,5 | +8,3% |
| Confiabilidade | 404,7 | 469,4 | +64,6 | +16,0% |
| Corte EOL | 2.638,7 | 2.881,1 | +242,4 | +9,2% |
| Corte UFV | 1.838,0 | 1.997,8 | +159,7 | +8,7% |
| MMGD | 10.449,4 | 10.924,5 | +475,1 | +4,5% |

### Corte total anual (MWmed)

| Ano | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| 2026 (parcial) | 2.136,6 | 2.363,5 | +226,9 | +10,6% |
| 2027 | 1.843,1 | 2.053,3 | +210,2 | +11,4% |
| 2028 | 1.685,1 | 1.904,8 | +219,8 | +13,0% |
| 2029 | 1.462,0 | 1.681,5 | +219,6 | +15,0% |
| 2030 | 1.192,2 | 1.392,4 | +200,3 | +16,8% |

### Pico do perfil horário médio do corte total

| Recorte | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| 2027 | 7.551,4 MW às 10h | 8.402,9 MW às 10h | +851,6 MW | +11,3% |
| mai/2026–dez/2030 | 6.899,8 MW às 10h | 7.803,6 MW às 10h | +903,8 MW | +13,1% |

## Nordeste

### Ano de 2027 (MWmed)

| Variável | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| Corte total | 1.469,0 | 1.642,6 | +173,6 | +11,8% |
| Energético | 1.312,1 | 1.452,7 | +140,6 | +10,7% |
| Confiabilidade | 156,8 | 189,8 | +33,0 | +21,0% |
| Corte EOL | 953,2 | 1.062,6 | +109,4 | +11,5% |
| Corte UFV | 515,8 | 580,0 | +64,2 | +12,4% |
| MMGD | 2.003,5 | 2.404,2 | +400,7 | +20,0% |

### Outubro/2027 (MWmed)

| Variável | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| Corte total | 3.664,5 | 4.011,4 | +346,9 | +9,5% |
| Energético | 3.264,3 | 3.547,4 | +283,1 | +8,7% |
| Confiabilidade | 400,2 | 464,1 | +63,9 | +16,0% |
| Corte EOL | 2.485,6 | 2.716,5 | +230,9 | +9,3% |
| Corte UFV | 1.178,9 | 1.295,0 | +116,1 | +9,8% |
| MMGD | 2.375,5 | 2.850,6 | +475,1 | +20,0% |

### Corte total anual (MWmed)

| Ano | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| 2026 (parcial) | 1.708,0 | 1.896,0 | +188,0 | +11,0% |
| 2027 | 1.469,0 | 1.642,6 | +173,6 | +11,8% |
| 2028 | 1.353,4 | 1.536,9 | +183,5 | +13,6% |
| 2029 | 1.168,9 | 1.351,9 | +183,0 | +15,7% |
| 2030 | 937,9 | 1.101,7 | +163,8 | +17,5% |

### Pico do perfil horário médio do corte total

| Recorte | Base | Cenário | Delta | Delta % |
|---|---:|---:|---:|---:|
| 2027 | 6.014,5 MW às 10h | 6.731,6 MW às 10h | +717,1 MW | +11,9% |
| mai/2026–dez/2030 | 5.526,6 MW às 10h | 6.293,5 MW às 10h | +766,9 MW | +13,9% |

## Leitura

- Em 2027, a MMGD média do Nordeste sobe 400,7 MWmed (+20,0%). O corte total do Nordeste sobe 173,6 MWmed (+11,8%) e o do SIN sobe 210,2 MWmed (+11,4%).
- O aumento é majoritariamente energético, mas a confiabilidade também sobe cerca de 21% em 2027 no SIN e no Nordeste, porque a geração adicional regional pressiona os limites de escoamento nas horas críticas.
- Em outubro/2027, o corte total vai de 3.664,5 para 4.011,4 MWmed no Nordeste (+346,9; +9,5%) e de 4.476,8 para 4.878,9 MWmed no SIN (+402,1; +9,0%).
- O pico do perfil horário médio permanece às 10h nos dois recortes e nos dois subsistemas.
- `CORTE DIST` e `DEFICIT` permanecem praticamente zero nos recortes principais (valores completos no JSON).

## Limitações

É uma sensibilidade sobre o caso-exemplo PEN-2026, não uma previsão oficial. O modelo só rateia corte entre EOL/UFV centralizadas, não representa todas as restrições internas nem indisponibilidades externas e tende a subestimar o curtailment real total. A agregação reproduziu os valores-base de `interface-data.json` com diferença máxima de 0,00041 MWmed nos recortes validados.

## Arquivos

- `comparativo.json`: dados comparativos completos.
- `verificacao-entrada.json`: hashes e verificação da alteração de entrada.
- `execucao.log`: log do motor ONS.
- `motor/input/` e `motor/output/`: entradas e Parquets isolados do cenário.
