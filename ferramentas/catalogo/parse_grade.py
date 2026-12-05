"""Extrai a grade curricular do Júpiter Web (HTML salvo) para JSON.

Uso: python3 -I parse_grade.py <grade.html> <saida.json>
"""
import json
import re
import sys

from bs4 import BeautifulSoup

src, out = sys.argv[1], sys.argv[2]
raw = open(src, "rb").read().decode("latin-1")
soup = BeautifulSoup(raw, "html.parser")


def clean(s):
    return re.sub(r"\s+", " ", s or "").strip()


rows = []
for tr in soup.find_all("tr"):
    cells = [clean(td.get_text(" ")) for td in tr.find_all(["td", "th"])]
    if any(cells):
        rows.append(cells)

section = None   # 'obrigatorias', 'optativas eletivas', ...
periodo = None
items = []
last = None
code_re = re.compile(r"^[A-Z0-9]{3}\d{4}$|^\d{7}$")
for cells in rows:
    first = cells[0]
    joined = " ".join(cells)
    low = joined.lower()
    if re.match(r"^disciplinas\s+obrigat", low):
        section = "obrigatoria"
        continue
    if re.match(r"^disciplinas\s+optativas\s+eletivas", low):
        section = "optativa_eletiva"
        continue
    if re.match(r"^disciplinas\s+optativas\s+livres", low):
        section = "optativa_livre"
        continue
    m = re.match(r"^(\d+)º\s+Período Ideal", joined)
    if m:
        periodo = int(m.group(1))
        continue
    if first.startswith("Subtotal"):
        items.append({"_subtotal": True, "secao": section, "periodo": periodo,
                      "valores": cells[1:]})
        continue
    req = re.match(r"^([A-Z0-9]{7}) - (.+)$", first)
    if req:
        # linha de requisito da disciplina anterior: "COD - Nome" | "Requisito fraco"
        if last is not None:
            last["requisitos"].append({"codigo": req.group(1), "nome": req.group(2),
                                       "tipo": cells[1] if len(cells) > 1 else ""})
        continue
    if code_re.match(first) and len(cells) >= 2:
        name = cells[1]
        nums = cells[2:]
        def num(i):
            try:
                return int(nums[i])
            except (IndexError, ValueError):
                return None
        last = {"codigo": first, "nome": name, "secao": section, "periodo": periodo,
                "cred_aula": num(0), "cred_trab": num(1), "ch": num(2),
                "ce": num(3), "cp": num(4), "atpa": num(5), "ext": num(6),
                "requisitos": []}
        items.append(last)

disc = [i for i in items if not i.get("_subtotal")]
subs = [i for i in items if i.get("_subtotal")]
json.dump({"disciplinas": disc, "subtotais": subs}, open(out, "w"), ensure_ascii=False, indent=1)
from collections import Counter
print("total", len(disc), Counter(d["secao"] for d in disc))
for d in disc:
    if d["secao"] == "obrigatoria":
        print(d["periodo"], d["codigo"], d["nome"], d["cred_aula"], d["cred_trab"], d["ch"],
              "EXT" if d["ext"] else "", "CE" if d["ce"] else "")
print("subtotais:")
for s in subs:
    print(s["secao"], s["periodo"], s["valores"])
