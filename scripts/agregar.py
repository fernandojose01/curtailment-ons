"""Agrega as saídas Parquet do motor ONS Curtailment em MWmed.

Uso:
    1. Rode o motor oficial (https://github.com/ONSBR/dash_curtailment) para o
       caso-base e, se quiser, para um cenário de sensibilidade.
    2. Ajuste BASE_OUT e CENARIO_OUT abaixo para as pastas `output/` de cada
       execução (arquivos curtailment_<SUBSISTEMA>.parquet).
    3. python3 scripts/agregar.py

Método (o mesmo usado nos resultados publicados neste repositório):
    MWmed mensal = soma(probabilidade do cenário x probabilidade do perfil
                   de carga x valor) / 24
    MWmed anual  = média dos meses do ano (2026 é parcial no PEN-2026)
    Perfil horário = soma ponderada por hora / número de meses do recorte

Requer: pandas, pyarrow.
"""

import json
import pathlib

import pandas as pd

# Ajuste para as suas pastas de saída do motor oficial.
BASE_OUT = pathlib.Path("dash_curtailment/output")
CENARIO_OUT = pathlib.Path("cenario/output")  # opcional; pode não existir

VARS = [
    "CORTE TOTAL",
    "CORTE ENERGETICO",
    "CORTE CONFIABILIDADE",
    "CORTE EOL",
    "CORTE UFV",
    "CORTE DIST",
    "DEFICIT",
    "MMGD",
    "CARGA",
]
SUBSISTEMAS = {"SIN": "SIN", "Nordeste": "NORDESTE"}


def aggregate(parquet_path):
    cols = [
        "ANO",
        "MES",
        "HORA",
        "OCORRENCIA_CENARIO",
        "OCORRENCIA_PERFIL_CARGA",
        "VARIAVEL",
        "VALOR",
    ]
    df = pd.read_parquet(parquet_path, columns=cols)
    df = df[df["VARIAVEL"].isin(VARS)].copy()
    df["peso"] = (
        df["OCORRENCIA_CENARIO"].astype(float)
        * df["OCORRENCIA_PERFIL_CARGA"].astype(float)
    )
    df["ponderado"] = df["peso"] * df["VALOR"].astype(float)

    mensal = (
        df.groupby(["ANO", "MES", "VARIAVEL"], observed=True)["ponderado"]
        .sum()
        .reset_index()
    )
    mensal["mwmed"] = mensal["ponderado"] / 24.0

    anual = (
        mensal.groupby(["ANO", "VARIAVEL"], observed=True)["mwmed"]
        .mean()
        .reset_index()
    )

    horario = (
        df.groupby(["ANO", "HORA", "VARIAVEL"], observed=True)["ponderado"]
        .sum()
        .reset_index()
    )
    meses_por_ano = mensal.groupby("ANO")["MES"].nunique().to_dict()
    horario["mw"] = horario.apply(
        lambda r: r["ponderado"] / meses_por_ano[int(r["ANO"])], axis=1
    )
    return mensal, anual, horario


def valor_anual(anual, ano, variavel):
    row = anual[(anual.ANO == ano) & (anual.VARIAVEL == variavel)]
    return float(row["mwmed"].iloc[0]) if not row.empty else 0.0


def main():
    resultado = {}
    for rotulo, arquivo in SUBSISTEMAS.items():
        _, base_anual, _ = aggregate(BASE_OUT / f"curtailment_{arquivo}.parquet")
        resultado[rotulo] = {
            str(ano): {
                var: round(valor_anual(base_anual, ano, var), 3) for var in VARS
            }
            for ano in sorted(base_anual.ANO.unique())
        }
        cenario = CENARIO_OUT / f"curtailment_{arquivo}.parquet"
        if cenario.exists():
            _, cen_anual, _ = aggregate(cenario)
            resultado[rotulo]["cenario"] = {
                str(ano): {
                    var: round(valor_anual(cen_anual, ano, var), 3) for var in VARS
                }
                for ano in sorted(cen_anual.ANO.unique())
            }
    print(json.dumps(resultado, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
