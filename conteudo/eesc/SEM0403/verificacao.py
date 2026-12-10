"""Verificação do pacote SEM0403 no SymPy: as fórmulas das unidades, os exemplos dos textos e todas as
respostas numéricas das questões. A validação (ferramentas/validar.py) roda este arquivo em todo PR.
Uso: python3 verificacao.py (de dentro da pasta do pacote)
"""
import json
from pathlib import Path
from sympy import Function, Rational as Q, diff, dsolve, Eq, integrate, pi, simplify, symbols

AQUI = Path(__file__).resolve().parent
g = Q(981, 100)
gama_agua = 1000 * g          # N/m³, com ρ = 1000 kg/m³
R_ar = 287                    # J/(kg·K)
patm = 101325                 # Pa, atmosfera padrão


def perto(a, b, rel=Q(1, 200)):
    """a e b iguais a menos de 0,5% (o valor da questão é arredondado)."""
    return abs(float(a) - float(b)) <= float(rel) * abs(float(b))


# 1. Fórmulas
y, h, U, mu, z, p0, gama = symbols("y h U mu z p0 gamma", positive=True)
u = U * y / h
assert u.subs(y, 0) == 0 and u.subs(y, h) == U, "perfil das placas: não escorregamento nas duas placas"
assert simplify(mu * diff(u, y) - mu * U / h) == 0, "τ = μ du/dy = μU/h no perfil linear"

p = Function("p")
sol = dsolve(Eq(p(z).diff(z), -gama), p(z), ics={p(0): p0}).rhs   # z para cima, superfície livre em z = 0
prof = symbols("prof", positive=True)
assert simplify(sol.subs(z, -prof) - (p0 + gama * prof)) == 0, "dp/dz = -γ integrada dá p = p0 + γh"

# o mesmo resultado pela integral direta, da superfície até a profundidade
assert simplify(p0 + integrate(gama, (z, 0, prof)) - (p0 + gama * prof)) == 0

# 2. Exemplos dos textos: (unidade, valor calculado, valor escrito, trecho que tem de estar no texto)
tau_ex = Q(30, 100) * Q(3, 2) / Q(2, 1000)
exemplos = [
    ("01-o-que-e-um-fluido", tau_ex, 225, "= 225\\ \\text{Pa}"),
    ("01-o-que-e-um-fluido", tau_ex * Q(4, 10), 90, "= 90\\ \\text{N}"),
    ("02-massa-especifica", 101325 / (R_ar * Q(28815, 100)), 1.225, "1{,}225\\ \\text{kg/m}^3"),
    ("02-massa-especifica", Q(1002, 10**6) / 998, 1.004e-6, "1{,}004 \\times 10^{-6}"),
    ("02-massa-especifica", gama_agua, 9810, "9810\\ \\text{N/m}^3"),
    ("03-pressao-em-repouso", gama_agua * 5, 49050, "49\\,050\\ \\text{Pa}"),
    ("03-pressao-em-repouso", gama_agua * 5 + patm, 150400, "150{,}4\\ \\text{kPa}"),
    ("03-pressao-em-repouso", gama_agua * 10, 98100, "98{,}1\\ \\text{kPa}"),
    ("04-manometros", patm / (Q(136, 10) * gama_agua), 0.759, "0{,}759\\ \\text{m}"),
    ("04-manometros", patm / gama_agua, 10.33, "passaria de $10\\ \\text{m}$"),
    ("04-manometros", Q(136, 10) * gama_agua * Q(15, 100) - gama_agua * Q(10, 100), 19031, "19\\,031\\ \\text{Pa}"),
]
for unidade, calculado, escrito, trecho in exemplos:
    assert perto(escrito, calculado), (unidade, escrito, float(calculado))
    texto = (AQUI / "unidades" / f"{unidade}.md").read_text(encoding="utf-8")
    assert trecho in texto, f"{unidade}: o texto não tem '{trecho}'"

# 3. Respostas das questões
w = 1200 * 2 * pi / 60
R_eixo, D, L, folga = Q(25, 1000), Q(50, 1000), Q(1, 10), Q(1, 10000)
torque = Q(5, 100) * w * R_eixo / folga * pi * D * L * R_eixo
respostas = {
    "q02": Q(10, 100) * Q(1, 2) / Q(1, 1000),
    "q03": (Q(2, 10) + Q(4, 10)) * 1 / Q(1, 1000) * Q(3, 10),
    "q04": torque * w,
    "q06": Q(85, 100) * gama_agua,
    "q07": (220000 + 100000) * Q(25, 1000) / (R_ar * Q(30015, 100)),
    "q09": 1025 * g * 10 / 1000,
    "q10": (Q(8, 10) * gama_agua * 2 + gama_agua * 3) / 1000,
    "q11": patm / gama_agua,
    "q12": gama_agua * (Q(136, 10) * Q(2, 10) + Q(9, 10) * Q(4, 10) - Q(3, 10)) / 1000,
}
assert perto(torque, 0.617), "q04: o torque citado na resolução"

pacote = json.loads((AQUI / "pacote.json").read_text(encoding="utf-8"))
unidades = [u["id"] for t in pacote["topicos"] for u in t["unidades"]]
vistas, ids = set(), set()
for arq in sorted((AQUI / "questoes").glob("*.json")):
    assert arq.stem in unidades, f"{arq.name}: não há unidade com esse id no pacote.json"
    for q in json.loads(arq.read_text(encoding="utf-8")):
        assert q["id"] not in ids, f"id repetido: {q['id']}"
        ids.add(q["id"])
        assert q["nivel"] in ("N1", "N2", "N3", "N4"), q["id"]
        if q["tipo"] == "escolha":
            assert 0 <= q["resposta"] < len(q["alternativas"]), q["id"]
        else:
            assert q["tipo"] == "numero", q["id"]
            assert q["id"] in respostas, f"{q['id']}: resposta numérica sem conta no SymPy"
            assert perto(q["resposta"]["valor"], respostas[q["id"]]), (q["id"], q["resposta"]["valor"], float(respostas[q["id"]]))
            vistas.add(q["id"])
assert vistas == set(respostas), f"contas sem questão: {set(respostas) - vistas}"

for u in unidades:
    assert (AQUI / "unidades" / f"{u}.md").exists(), f"falta unidades/{u}.md"

print(f"SEM0403: {len(exemplos)} exemplos e {len(respostas)} respostas conferidos no SymPy.")
