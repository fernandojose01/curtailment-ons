# Mapa mental — Metodologia ONS Curtailment

Mapa de estudo da metodologia do simulador.

```mermaid
mindmap
  root((ONS Curtailment<br/>Balanço de Demanda))
    Conceitos base
      Carga ≈ demanda do sistema na hora
        Não é demanda contratada Grupo A
      Balanço regional
        geração + importação = carga + perdas + exportação
        geração = carga + perdas + exportação - importação
      Frequência
        geração maior que carga tende a subir
        geração menor que carga tende a cair
      Ângulo de carga δ
        transferência de potência
        estabilidade angular e sincronismo
    Bloco 1 Energético
      Sobra no SIN inteiro
      Ordem de atendimento
        MMGD PCH PCT
        UHE mínima e UTE inflexível
        EOL e UFV no espaço restante
      Corte proporcional EOL UFV
      Limite físico EOL mais UFV
      CORTE DIST
        sobra após cortar toda EOL UFV
        diagnóstico nesta versão
    Bloco 2 Confiabilidade
      Gargalo de escoamento
      Destino possível regional
        carga local mais limite de exportação
      Limite NE
        Nordeste para demais subsistemas
      Limite NNE
        Norte mais Nordeste para SE CO
      Cascata
        primeiro corte NE no Nordeste
        adicional NNE preferencialmente no Norte
        só depois Nordeste se necessário
      Violação de limite
        residual quando renovável não basta
    Bloco 3 Categorização
      Energético dominante
      Confiabilidade dominante
      Não contar duas vezes
    Bloco 4 Fechamento
      UHE adicional
      UTE adicional
      Déficit
      CORTE DIST
    Bloco 5 Probabilidade
      Perfis de carga
      Cenários de geração
      MWmed ponderado
      Curvas de permanência
      Limitações do modelo
```

## Glossário rápido

- **ONS**: Operador Nacional do Sistema Elétrico.
- **SIN**: Sistema Interligado Nacional.
- **EOL**: geração eólica centralizada.
- **UFV**: geração fotovoltaica centralizada, solar de usina.
- **UHE**: usina hidrelétrica de grande porte.
- **UTE**: usina termelétrica.
- **PCH**: pequena central hidrelétrica.
- **PCT**: pequena central termelétrica.
- **MMGD**: micro e minigeração distribuída, como solar em telhados e pequenas plantas conectadas à distribuição.
- **NE**: Nordeste.
- **NNE**: Norte + Nordeste.
- **SE/CO**: Sudeste/Centro-Oeste.
- **MW**: megawatt, potência numa hora/instante.
- **MWmed**: megawatt médio no período.
- **CORTE DIST**: corte adicional diagnóstico quando EOL/UFV já foram cortadas e ainda sobra geração não cortável no modelo.

## Frases para lembrar

- **Energético = sobra no SIN.**
- **Confiabilidade = gargalo de escoamento.**
- **Destino possível regional = carga local + limite de exportação.**
- **Frequência = sinal do desbalanço geração-carga.**
- **Ângulo δ = transferência de potência e sincronismo.**

## Exemplos trabalhados

### Energético
- Demanda SIN 80.000 MW; MMGD+PCH+PCT 10.000 MW; UHE mínima+UTE inflexível 35.000 MW; EOL 30.000 MW; UFV 15.000 MW.
- Geração total 90.000 MW; sobra 10.000 MW.
- Corte proporcional: EOL 6.667 MW; UFV 3.333 MW.
- Geração final: EOL 23.333 MW; UFV 11.667 MW; total 80.000 MW.

### Caso-limite energético
- Demanda SIN 40.000 MW; geração não cortável/mínima 45.000 MW; EOL+UFV 10.000 MW.
- Sobra total 15.000 MW; corte EOL+UFV máximo 10.000 MW; restante 5.000 MW vira `CORTE DIST`.

### Confiabilidade NE/NNE
- NE: carga 15.000 MW; geração 25.000 MW; limite NE 6.000 MW; destino possível 21.000 MW; corte NE 4.000 MW.
- NNE: carga 25.000 MW; geração 43.000 MW; limite NNE 12.000 MW; destino possível 37.000 MW; excesso total 6.000 MW.
- Cascata: 4.000 MW cortados no NE pelo limite NE; adicional de 2.000 MW preferencialmente no Norte pelo limite NNE.
- Final: NE gera 21.000 MW; Norte gera 16.000 MW; exportação NNE 12.000 MW.

### Categorização — confiabilidade dominante
- Corte energético distribuído para NNE: 6.000 MW.
- Corte exigido pelo limite NNE: 8.000 MW.
- Classificação em NNE: energético 6.000 MW; confiabilidade 2.000 MW; total 8.000 MW.
- Ideia: só o adicional além do energético vira confiabilidade, para não contar duas vezes.

### Categorização — energético dominante
- Corte energético distribuído para NNE: 9.000 MW.
- Corte exigido pelo limite NNE: 7.000 MW.
- Classificação em NNE: energético 9.000 MW; confiabilidade 0 MW; total 9.000 MW.
- Ideia: o corte energético já é maior que o necessário para respeitar a transmissão; não se reduz o corte, porque a sobra do SIN continua existindo.

### Fechamento do balanço
- Demanda SIN 80.000 MW; geração não cortável/mínima 45.000 MW; EOL+UFV após corte 25.000 MW.
- Falta inicial: 10.000 MW.
- UHE adicional entra primeiro: 6.000 MW. UTE adicional depois: 3.000 MW.
- Déficit restante: 1.000 MW.

### Probabilidade e MWmed
- Média ponderada: somar probabilidade × valor de cada cenário.
- Exemplo: 0,7 × 1.000 + 0,3 × 3.000 = 700 + 900 = 1.600 MWmed.
- Não dividir por 4.000; as probabilidades já somam 1, ou 100%.
- 1.600 MWmed é o valor esperado/média, não a probabilidade e não necessariamente um corte que ocorre num cenário específico.
- Curva de permanência: ordena cortes do maior para o menor; eixo horizontal é a fração do tempo em que o nível é atingido ou superado.
- Exemplo: 30% do tempo em 3.000 MW e 70% em 1.000 MW. Corte de pelo menos 1.000 MW ocorre em 100% do tempo; exatamente 1.000 MW, em 70%.

### Limitações
- Só EOL e UFV centralizadas participam do rateio do corte; MMGD, PCH e PCT não.
- Não modela corte por indisponibilidade externa nem todas as restrições internas da rede.
- Leitura: o modelo tem menos graus de liberdade e concentra o ajuste em EOL/UFV. Ao omitir restrições e indisponibilidades reais, tende a subestimar o curtailment total, embora possa concentrar demais a parcela atribuída a EOL/UFV.
- Resultado é análise de tendência/cenário, não previsão exata.

## Próximo passo

- Usar a interface para montar cenários de sensibilidade e rodar simulações completas no motor ONS.
