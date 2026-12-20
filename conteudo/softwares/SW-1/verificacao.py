"""Verificação do pacote SW-1 (CATIA V5) no SymPy: as contas das unidades, com o trecho exato que tem de estar no texto, e as
respostas das questões numéricas. A validação (ferramentas/validar.py) roda este arquivo em todo PR; o formato do pacote é
conferido à parte, pelo ferramentas/pacote.py.
Uso: python3 verificacao.py (de dentro da pasta do pacote)
"""
import json
from pathlib import Path
from sympy import Rational as Q, diff, nsolve, pi, sqrt, symbols

AQUI = Path(__file__).resolve().parent
TEXTO = {arq.stem: arq.read_text(encoding="utf-8") for arq in (AQUI / "unidades").glob("*.md")}
QUESTOES = {q["id"]: q for arq in sorted((AQUI / "questoes").glob("*.json")) for q in json.loads(arq.read_text(encoding="utf-8"))}


def perto(a, b, rel=Q(1, 200)):
    """a e b iguais a menos de 0,5% (o valor escrito é arredondado)."""
    return abs(float(a) - float(b)) <= float(rel) * abs(float(b))


def no_texto(unidade, trecho):
    assert trecho in TEXTO[unidade], f"{unidade}: falta o trecho {trecho!r}"


def resposta(qid, valor):
    r = QUESTOES[qid]["resposta"]["valor"]
    assert perto(r, valor), f"{qid}: a resposta {r} não bate com a conta {float(valor):.4f}"


# 04: o design relacional, D = L/3, e a bucha com parede de 2 mm
L = symbols("L", positive=True)
D = L / 3
assert D.subs(L, 60) == 20 and D.subs(L, 75) == 25
assert D.subs(L, 75) - 4 == 21
no_texto("04-parametros-e-formulas", "$D = L/3$")
no_texto("04-parametros-e-formulas", "$75/3 = 25\\ \\text{mm}$")
no_texto("04-parametros-e-formulas", "25 mm por fora e 21 mm por dentro")
resposta("q07", 25)
resposta("q08", 21)

# 05: a sobra de material entre o furo de alívio e a borda da chapa
h, d = 60, 30
assert h / 2 - d / 2 == 15
no_texto("05-nervura-de-asa", "sobram $15\\ \\text{mm}$ em cima e embaixo")
resposta("q11", 15)

# 06: a massa da alma da nervura, com a densidade da liga 2024-T3 e a do alumínio genérico
V = 300 * 60 * 2 - 3 * pi * 15**2 * 2               # mm³
assert V == 36000 - 1350 * pi and perto(V, 31759)
m_2024 = Q(2780) * V * Q(1, 10**9) * 1000          # g
m_gen = Q(2710) * V * Q(1, 10**9) * 1000
assert perto(m_2024, 88.3) and perto(m_gen, 86.1)
no_texto("06-material-e-massa", "36\\,000 - 1350\\pi \\approx 31\\,759\\ \\text{mm}^3")
no_texto("06-material-e-massa", "0{,}0883\\ \\text{kg} = 88{,}3\\ \\text{g}")
resposta("q12", m_2024)
resposta("q13", m_gen)

# 08: os graus de liberdade da bucha
solta = 6
eixo = solta - 4          # a coincidência de eixos tira 2 translações e 2 rotações
face = eixo - 1           # a coincidência das faces tira o deslizamento ao longo do eixo
assert (solta, eixo, face) == (6, 2, 1)
resposta("q17", solta)
resposta("q18", face)
# a interferência de um furo de 19,9 mm com a bucha de 20 mm, de cada lado
assert Q(20 - Q(199, 10), 2) == Q(1, 20)
no_texto("08-graus-de-liberdade-e-interferencia", "daria **Clash** de 0,05 mm de cada lado")

# 10: a escala 1:2
assert Q(300, 2) == 150
no_texto("10-cotas-e-legenda", "\\frac{300}{2} = 150\\ \\text{mm}")
resposta("q22", 150)

# 11: a zona de tolerância de posição e o bônus do máximo material
assert Q(1, 10) / 2 == Q(1, 20)
bonus = Q(1, 10) + (Q(101, 10) - Q(100, 10))
assert bonus == Q(2, 10)
no_texto("11-referencias-e-tolerancias", "0{,}1 + (10{,}1 - 10{,}0) = 0{,}2\\ \\text{mm}")
no_texto("11-referencias-e-tolerancias", "a até $0{,}05\\ \\text{mm}$ dela")
resposta("q24", Q(1, 20))
resposta("q25", bonus)

# 12: o perfil NACA de 4 dígitos
x, t, m, p = symbols("x t m p", positive=True)
yt = 5 * t * (Q(2969, 10000) * sqrt(x) - Q(1260, 10000) * x - Q(3516, 10000) * x**2 + Q(2843, 10000) * x**3 - Q(1015, 10000) * x**4)
y03 = yt.subs({t: Q(12, 100), x: Q(3, 10)})
assert perto(y03, 0.0600) and perto(y03 * 200, 12.0)
xmax = nsolve(diff(yt.subs(t, Q(12, 100)), x), x, 0.3)
assert abs(float(xmax) - 0.30) < 0.01, f"a espessura máxima fica em x = {float(xmax):.4f}, perto de 0,30"
for parte in ("0{,}2969\\sqrt{x} - 0{,}1260x", "- 0{,}3516x^2 + 0{,}2843x^3", "- 0{,}1015x^4"):
    no_texto("12-perfil-naca", parte)
no_texto("12-perfil-naca", "$y_t \\approx 0{,}0600 \\cdot 200 = 12{,}0\\ \\text{mm}$")
resposta("q28", y03 * 200)
yc1 = m / p**2 * (2 * p * x - x**2)
yc2 = m / (1 - p)**2 * (1 - 2 * p + 2 * p * x - x**2)
assert (yc1 - yc2).subs(x, p).simplify() == 0, "as duas metades da linha média se encontram em x = p"
assert diff(yc1, x).subs(x, p).simplify() == 0, "a linha média tem o máximo em x = p"
ymax = yc1.subs({x: p}).subs({m: Q(2, 100), p: Q(4, 10)})
assert ymax == Q(2, 100) and ymax * 200 == 4
no_texto("12-perfil-naca", "$y_c = 0{,}02c$ em $x = 0{,}4$: 4 mm numa corda de 200 mm")
resposta("q29", ymax * 200)

# 13: a área em planta e o afilamento do trecho de asa
S = Q(200 + 120, 2) * 500
assert S == 80000
no_texto("13-superficie-e-solido", "\\frac{200 + 120}{2} \\cdot 500 = 80\\,000\\ \\text{mm}^2")
no_texto("13-superficie-e-solido", "$\\lambda = 120/200 = 0{,}6$")
resposta("q30", S)
resposta("q31", Q(120, 200) * 100)

# toda questão numérica tem conta aqui
numericas = {qid for qid, q in QUESTOES.items() if q["tipo"] == "numero"}
conferidas = {"q07", "q08", "q11", "q12", "q13", "q17", "q18", "q22", "q24", "q25", "q28", "q29", "q30", "q31"}
assert numericas == conferidas, f"questões numéricas sem conta: {sorted(numericas - conferidas)}; contas sem questão: {sorted(conferidas - numericas)}"

print(f"SW-1: {len(conferidas)} respostas numéricas e as contas das unidades conferidas no SymPy")
