# Roteiro de estudo — Metodologia ONS Curtailment

Objetivo: entender a lógica do simulador antes de criar uma interface própria.

## Bloco 1 — Curtailment energético
- Ordem de atendimento à demanda.
- Balanço do SIN.
- Corte proporcional entre EOL e UFV.
- Papel de MMGD, PCH, PCT, UHE mínima e UTE inflexível.
- `CORTE DIST` quando EOL/UFV não bastam para absorver a sobra.

Pergunta-guia: quando a sobra é do sistema inteiro, quem é cortado primeiro e por quê?

## Bloco 2 — Curtailment por confiabilidade
- Limite NE: exportação do Nordeste.
- Limite NNE: exportação de Norte + Nordeste para SE/CO.
- Capacidade máxima regional = demanda regional + limite de transmissão.
- Cascata: primeiro NE, depois adicional N+NE.
- `VIOLACAO_LIMITE_NE` e `VIOLACAO_LIMITE_NNE`.

Pergunta-guia: como pode haver corte no Nordeste mesmo sem sobra no SIN inteiro?

## Bloco 3 — Categorização
- Corte energético dominante.
- Corte por confiabilidade dominante.
- Por que não somar os dois cortes sem critério.
- Limite físico EOL+UFV.

Pergunta-guia: se já cortou por energia, por que o corte adicional por limite não deve ser contado duas vezes?

## Bloco 4 — Fechamento do balanço
- UHE adicional.
- UTE adicional.
- Déficit.
- Corte na distribuição.

Pergunta-guia: depois do corte renovável, quem fecha o balanço se faltar energia?

## Bloco 5 — Probabilidade e leitura dos resultados
- Perfis de carga e cenários de geração.
- Média ponderada em MWmed.
- Curvas de permanência e percentis.
- Limitações: sem indisponibilidade externa, sem restrições internas aos subsistemas, sem rampa/unit commitment detalhado.

Pergunta-guia: por que o resultado é tendência de cenário, não previsão exata?
