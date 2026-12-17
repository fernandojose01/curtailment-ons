# Resumo do teste — ONS Curtailment (exemplo PEN-2026)

Execução local do exemplo `exemples/PEN-2026/input` do repositório ONSBR/dash_curtailment.
Períodos processados: 56 meses, de 05/2026 a 12/2030. Tempo de execução: 146 s.
Saída bruta: 5 arquivos Parquet, um por subsistema/SIN, totalizando cerca de 22 MB.

Método de leitura usado neste resumo: para cada mês, `MWmed = soma(probabilidade do cenário × probabilidade do perfil de carga × valor) / 24`.
Os valores anuais abaixo são a média dos meses do ano; 2026 é parcial (maio a dezembro).

## SIN — média anual (MWmed)

| ANO | CORTE TOTAL | CORTE ENERGETICO | CORTE CONFIABILIDADE | CORTE EOL | CORTE UFV | CARGA |
|---|---:|---:|---:|---:|---:|---:|
| 2026 | 2136.6 | 1985.0 | 151.6 | 1229.0 | 907.6 | 83533.2 |
| 2027 | 1843.1 | 1684.6 | 158.5 | 1016.3 | 826.8 | 88161.7 |
| 2028 | 1685.1 | 1499.7 | 185.3 | 931.0 | 754.0 | 91956.4 |
| 2029 | 1462.0 | 1302.7 | 159.3 | 804.6 | 657.3 | 95574.4 |
| 2030 | 1192.2 | 1104.3 | 87.8 | 646.7 | 545.5 | 99481.4 |

## SIN — meses com maior corte total (MWmed)

| ANO/MES | CORTE TOTAL | CORTE ENERGETICO | CORTE CONFIABILIDADE | CORTE EOL | CORTE UFV | CARGA |
|---|---:|---:|---:|---:|---:|---:|
| 2027/10 | 4476.8 | 4072.0 | 404.7 | 2638.7 | 1838.0 | 89018.9 |
| 2027/09 | 4041.2 | 3459.9 | 581.3 | 2396.5 | 1644.6 | 87868.7 |
| 2028/10 | 4025.2 | 3495.2 | 530.0 | 2401.4 | 1623.8 | 93062.5 |
| 2026/10 | 3777.9 | 3430.1 | 347.8 | 2301.6 | 1476.3 | 86399.7 |
| 2028/09 | 3738.3 | 3138.4 | 599.9 | 2217.9 | 1520.4 | 91479.3 |
| 2029/09 | 3531.3 | 3062.9 | 468.4 | 2064.0 | 1467.3 | 94411.8 |
| 2027/08 | 3424.6 | 3092.8 | 331.8 | 1919.3 | 1505.4 | 85065.4 |
| 2026/09 | 3393.7 | 2983.2 | 410.5 | 2083.8 | 1309.9 | 84866.3 |

Perfil horário médio do corte total no SIN: pico às 10h, com 6899.8 MW; valores próximos de zero fora do período diurno no exemplo.

## NORDESTE — média anual (MWmed)

| ANO | CORTE TOTAL | CORTE ENERGETICO | CORTE CONFIABILIDADE | CORTE EOL | CORTE UFV | CARGA |
|---|---:|---:|---:|---:|---:|---:|
| 2026 | 1708.0 | 1558.0 | 150.0 | 1150.8 | 557.2 | 14167.2 |
| 2027 | 1469.0 | 1312.1 | 156.8 | 953.2 | 515.8 | 14835.9 |
| 2028 | 1353.4 | 1169.9 | 183.4 | 875.2 | 478.1 | 15602.2 |
| 2029 | 1168.9 | 1011.2 | 157.7 | 755.7 | 413.2 | 16212.7 |
| 2030 | 937.9 | 850.9 | 87.0 | 604.7 | 333.2 | 17390.9 |

## NORDESTE — meses com maior corte total (MWmed)

| ANO/MES | CORTE TOTAL | CORTE ENERGETICO | CORTE CONFIABILIDADE | CORTE EOL | CORTE UFV | CARGA |
|---|---:|---:|---:|---:|---:|---:|
| 2027/10 | 3664.5 | 3264.3 | 400.2 | 2485.6 | 1178.9 | 15421.3 |
| 2027/09 | 3345.1 | 2769.6 | 575.5 | 2275.3 | 1069.8 | 14937.4 |
| 2028/10 | 3343.9 | 2819.8 | 524.1 | 2270.8 | 1073.1 | 16229.6 |
| 2026/10 | 3117.9 | 2774.2 | 343.8 | 2168.8 | 949.1 | 14887.9 |
| 2028/09 | 3102.5 | 2508.6 | 594.0 | 2107.3 | 995.2 | 15703.2 |
| 2029/09 | 2882.0 | 2418.1 | 463.9 | 1953.8 | 928.2 | 16209.9 |
| 2029/10 | 2803.7 | 2331.7 | 472.1 | 1904.9 | 898.8 | 16876.4 |
| 2026/09 | 2792.4 | 2386.0 | 406.3 | 1972.6 | 819.7 | 14357.6 |

Perfil horário médio do corte total no NORDESTE: pico às 10h, com 5526.6 MW; valores próximos de zero fora do período diurno no exemplo.

## Leitura rápida

- No exemplo, o corte é predominantemente energético, não por confiabilidade.
- O Nordeste concentra a maior parte do corte do SIN.
- Os meses críticos aparecem principalmente em setembro e outubro.
- O perfil horário concentra o corte no período diurno, com pico às 10h.
- Estes números são do caso-exemplo PEN-2026; não são previsão oficial para decisão sem revisar premissas e limitações.
