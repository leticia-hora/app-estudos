"""Gera os arquivos de dados e o CSS do KaTeX para o app.

Uso: python3 -I build_data.py <katex_dist_dir> <grade18063.json> <app_dir>
"""
import base64
import json
import os
import re
import sys

katex_dist, grade_json, app = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(os.path.join(app, "css"), exist_ok=True)
os.makedirs(os.path.join(app, "data"), exist_ok=True)

# 1) KaTeX CSS com as fontes woff2 embutidas como data: URI (a CSP do artifact aceita data:)
css = open(os.path.join(katex_dist, "katex.min.css"), encoding="utf-8").read()


def embed(m):
    srcs = m.group(1)
    w2 = re.search(r"url\(fonts/([^)]+\.woff2)\)", srcs)
    data = open(os.path.join(katex_dist, "fonts", w2.group(1)), "rb").read()
    b64 = base64.b64encode(data).decode()
    return f"src:url(data:font/woff2;base64,{b64}) format(\"woff2\")"


css2, n = re.subn(r"src:(url\(fonts/[^;}]+)", embed, css)
open(os.path.join(app, "css", "katex.css"), "w", encoding="utf-8").write(
    "/* KaTeX 0.16.11 (MIT) - fontes woff2 embutidas */\n" + css2)
print("katex.css:", n, "fontes,", len(css2) // 1024, "KiB")

# 2) Catálogo das obrigatórias (currículo 18063)
g = json.load(open(grade_json, encoding="utf-8"))
ob = [d for d in g["disciplinas"] if d["secao"] == "obrigatoria"]
cat = []
for d in ob:
    item = {"codigo": d["codigo"], "nome": d["nome"], "periodo": d["periodo"],
            "creditosAula": d["cred_aula"], "creditosTrab": d["cred_trab"], "ch": d["ch"]}
    if d.get("ext"):
        item["ext"] = d["ext"]
    if d["requisitos"]:
        item["requisitos"] = [{"codigo": r["codigo"],
                               "tipo": "fraco" if "fraco" in r["tipo"].lower() else "forte"}
                              for r in d["requisitos"]]
    cat.append(item)
fonte = {
    "nome": "Júpiter Web - Grade curricular",
    "curso": "Engenharia Mecânica - Escola de Engenharia de São Carlos",
    "curriculo": "18063 (reformulação do currículo 18062)",
    "inicio": "01/01/2027",
    "url": "https://uspdigital.usp.br/jupiterweb/listarGradeCurricular?codcg=18&codcur=18063&codhab=0&tipo=N",
    "consultadoEm": "2026-11-29",
    "totais": {"disciplinas": len(cat), "creditosAula": sum(c["creditosAula"] for c in cat),
               "creditosTrab": sum(c["creditosTrab"] for c in cat), "ch": sum(c["ch"] for c in cat)},
    "decisao": "D11 (E01): grade 2027; disciplinas só da grade atual entram pelo código",
}
json.dump({"fonte": fonte, "disciplinas": cat},
          open(os.path.join(app, "data", "catalogo-18063.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=0)
print("catálogo:", fonte["totais"])

# 3) Trilhas planejadas (roadmap, Fase 2) - alvos do cronômetro desde já
trilhas = [
    ("aeronautica", "AER-1", "Aerodinâmica", "Anderson, Fundamentals of Aerodynamics"),
    ("aeronautica", "AER-2", "Introdução ao voo e desempenho", "Anderson, Introduction to Flight"),
    ("aeronautica", "AER-3", "Estruturas aeronáuticas", "Megson, Aircraft Structures"),
    ("aeronautica", "AER-4", "Propulsão e termodinâmica de turbinas a gás", ""),
    ("aeronautica", "AER-5", "Estabilidade e controle de voo", ""),
    ("aeronautica", "AER-6", "Projeto conceitual de aeronaves", "Raymer, Aircraft Design"),
    ("aeronautica", "AER-7", "Materiais compósitos aeronáuticos (opcional)", ""),
    ("aeronautica", "AER-8", "Regulamentação e certificação aeronáutica", "Regulamentos públicos: RBAC 23 e 25, 14 CFR Parts 23 e 25, CS-23 e CS-25"),
    ("softwares", "SW-1", "CATIA V5", "Desafios progressivos; prompts genéricos para o Copilot da empresa (documentos internos ficam fora do app)"),
    ("softwares", "SW-2", "FEA no Ansys Mechanical", "Versão de estudante ou licença da universidade (D32)"),
    ("softwares", "SW-3", "CFD", "XFLR5, depois SimScale ou OpenFOAM, depois Fluent"),
    ("softwares", "SW-4", "Python para engenharia", "Projetos documentados no GitHub"),
    ("softwares", "SW-5", "MATLAB e Simulink", "Versão de estudante ou licença da universidade (D32)"),
    ("idiomas", "ID-1", "Inglês geral (A2 a C1)", "Com preparação para o Duolingo English Test, meta 115 (D30)"),
    ("idiomas", "ID-2", "Inglês técnico de aviação e engenharia", ""),
    ("idiomas", "ID-3", "Mandarim do zero", "Meta: HSK 2 em 2027, com prova (D33)"),
]
json.dump({"origem": "02-roadmap.md, Fase 2 (lista final de aeronáutica na D31)",
           "trilhas": [{"area": a, "codigo": c, "nome": n, "base": b} for a, c, n, b in trilhas]},
          open(os.path.join(app, "data", "trilhas.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=0)
print("trilhas:", len(trilhas))
