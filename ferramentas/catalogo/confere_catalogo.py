"""Confere o catálogo do app item por item com a página oficial do Júpiter (extração independente, sem bs4).

Uso: python3 -I confere_catalogo.py <grade.html> <catalogo-18063.json>
"""
import html
import json
import re
import sys

raw = open(sys.argv[1], "rb").read().decode("latin-1")
cat = json.load(open(sys.argv[2], encoding="utf-8"))

# trecho das obrigatórias: entre "Disciplinas Obrigatórias" e "Disciplinas Optativas"
txt = html.unescape(raw)
ini = re.search(r"Disciplinas\s*</?[^>]*>?\s*Obrigat", txt) or re.search(r"Obrigat[óo]rias", txt)
trecho = txt[txt.find("Legenda"):]
fim = re.search(r"Disciplinas\s+Optativas|Optativas\s+Livres|Optativas\s+Eletivas", trecho)
corte = trecho[: fim.start()] if fim else trecho

# cada linha <tr>...</tr> vira lista de células de texto
linhas = []
for tr in re.findall(r"<tr[^>]*>(.*?)</tr>", corte, flags=re.S | re.I):
    cels = [re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", c)).strip() for c in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", tr, flags=re.S | re.I)]
    if any(cels):
        linhas.append(cels)

oficial, periodo, subtot = [], None, {}
for c in linhas:
    j = " ".join(c)
    m = re.match(r"^(\d+)º Período Ideal", j)
    if m:
        periodo = int(m.group(1)); continue
    if c[0].startswith("Subtotal"):
        subtot[periodo] = [int(x) for x in c[1:4]]; continue
    if re.fullmatch(r"[A-Z0-9]{7}", c[0]) and len(c) >= 5:
        oficial.append({"codigo": c[0], "nome": c[1], "periodo": periodo, "creditosAula": int(c[2]), "creditosTrab": int(c[3]), "ch": int(c[4])})

app = cat["disciplinas"]
print("oficial:", len(oficial), "| app:", len(app))
dif = 0
for o, a in zip(oficial, app):
    for k in ("codigo", "nome", "periodo", "creditosAula", "creditosTrab", "ch"):
        if o[k] != a[k]:
            dif += 1; print("DIFERENÇA", o["codigo"], k, repr(o[k]), "x", repr(a[k]))
if len(oficial) != len(app):
    dif += 1; print("DIFERENÇA na quantidade")
# subtotais por período (créditos aula, trabalho, CH) contra a soma do app
for p, (ca, ct, ch) in sorted(subtot.items()):
    g = [a for a in app if a["periodo"] == p]
    soma = [sum(x["creditosAula"] for x in g), sum(x["creditosTrab"] for x in g), sum(x["ch"] for x in g)]
    ok = soma == [ca, ct, ch]
    dif += 0 if ok else 1
    print(f"{p:>2}º período: Júpiter {ca}+{ct} créd., {ch} h | app {soma[0]}+{soma[1]}, {soma[2]} h {'ok' if ok else 'DIFERENTE'}")
# total declarado no cabeçalho do Júpiter: Obrigatória aula/trabalho/subtotal em horas
m = re.search(r"Obrigat[^<]*</[^>]+>\s*(?:<[^>]+>\s*)*(\d+)\s*(?:<[^>]+>\s*)*(\d+)\s*(?:<[^>]+>\s*)*(\d+)", txt)
t = cat["fonte"]["totais"]
print("cabeçalho Júpiter (h):", m.groups() if m else None, "| app: aula", t["creditosAula"] * 15, "h, trabalho", t["creditosTrab"] * 30, "h, total", t["ch"], "h")
if m and [int(x) for x in m.groups()] != [t["creditosAula"] * 15, t["creditosTrab"] * 30, t["ch"]]:
    dif += 1; print("DIFERENÇA no total")
print("RESULTADO:", "63 de 63 conferidas, nenhuma diferença" if dif == 0 and len(app) == 63 else f"{dif} diferença(s)")
