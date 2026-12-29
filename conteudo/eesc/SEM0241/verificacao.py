"""Verificação do pacote SEM0241 no SymPy: as fórmulas das unidades, os exemplos dos textos, as respostas
numéricas e as contas das resoluções-modelo das questões discursivas. A validação (ferramentas/validar.py) roda
este arquivo em todo PR; o formato do pacote é conferido à parte, pelo ferramentas/pacote.py.
Uso: python3 verificacao.py (de dentro da pasta do pacote)
"""
import json
from pathlib import Path
from sympy import (Abs, Eq, Piecewise, Rational as Q, atan, cos, diff, exp, integrate, limit, log, nsolve, oo, pi, rad, simplify,
                   sin, solve, sqrt, symbols, tan)

AQUI = Path(__file__).resolve().parent
QUESTOES = {q["id"]: q for arq in [*sorted((AQUI / "questoes").glob("*.json")), *sorted((AQUI / "blocos").glob("*.json"))]
            for q in json.loads(arq.read_text(encoding="utf-8"))}


def perto(a, b, rel=Q(1, 200)):
    """a e b iguais a menos de 0,5% (o valor escrito é arredondado)."""
    return abs(float(a) - float(b)) <= float(rel) * abs(float(b))


# Funções usadas em todo o pacote: N, mm, MPa e N·mm, a não ser quando o nome diz outra unidade
Wf = lambda d: pi * d**3 / 32                                  # módulo de resistência à flexão, seção maciça
Wt = lambda d: pi * d**3 / 16                                  # à torção
Wf_oco = lambda D, d: pi * (D**4 - d**4) / (32 * D)            # à flexão, seção vazada
area = lambda d: pi * d**2 / 4
mises = lambda s, t: sqrt(s**2 + 3 * t**2)
tresca = lambda s, t: sqrt(s**2 + 4 * t**2)
Mt_kW = lambda P, n: P * 1000 / (2 * pi * n / 60)              # N·m, com P em kW e n em rpm
HP = Q(7457, 10000)                                            # kW
tg20 = tan(rad(20))

contas, respostas, FORMULAS_RESUMO = [], {}, {}


# ------------------------------------------------------------------------------------------------------------------
# P0 · Revisão de Mecânica dos Sólidos
# ------------------------------------------------------------------------------------------------------------------
s, t, d, D, F, L, a, b, x, r, th = symbols("sigma tau d D F L a b x r theta", positive=True)
Mf, Mt, P, E, A1, A2, L1, L2, k1, k2, al, dT = symbols("M_f M_t P E A_1 A_2 L_1 L_2 k_1 k_2 alpha DeltaT", positive=True)

# 02: 9550 e 7121 são 60000/2π e 745,7·60/2π; a tangencial levada ao centro cria a torção
assert perto(9550, 60000 / (2 * pi), Q(1, 1000)) and perto(7121, Q(7457, 10) * 60 / (2 * pi), Q(1, 1000))
# 03: viga biapoiada com uma força
assert simplify((F * b / L) * a - F * a * b / L) == 0, "M = Fab/L"
# 04: módulos de resistência pelas integrais de área; cortante máxima na seção circular
y = symbols("y", real=True)
I_circ = integrate(2 * y**2 * sqrt(1 - y**2), (y, -1, 1))      # raio 1
assert simplify(I_circ - pi / 4) == 0 and simplify((pi / 4) * (d / 2)**4 / (d / 2) - Wf(d)) == 0, "W_f = πd³/32"
assert simplify(integrate(2 * pi * r**3, (r, 0, d / 2)) / (d / 2) - Wt(d)) == 0, "W_t = πd³/16"
assert simplify(pi * (D**4 - d**4) / 64 / (D / 2) - Wf_oco(D, d)) == 0, "seção vazada"
Ms = integrate(2 * y * sqrt(1 - y**2), (y, 0, 1))              # momento estático de meio círculo de raio 1
assert simplify(Ms / (I_circ * 2) - Q(4, 3) / pi) == 0, "τ_máx = 4Q/3A"
assert perto(Q(11, 10)**3, Q(133, 100)), "10% de diâmetro, 33% de módulo"
# 05: principais e cisalhamento máximo do estado (σ, τ)
sI, sII = s / 2 + sqrt((s / 2)**2 + t**2), s / 2 - sqrt((s / 2)**2 + t**2)
assert simplify(sI + sII - s) == 0 and simplify(sI * sII + t**2) == 0, "invariantes"
girada = s * cos(th)**2 + 2 * t * sin(th) * cos(th)            # tensão normal na direção θ
assert simplify(diff(girada, th).subs(th, atan(2 * t / s) / 2).subs({s: 80, t: 30})) == 0, "tg 2θ = 2τ/σ"
# 06: a força se divide pela rigidez; a tensão térmica não depende de L nem de A
N1 = symbols("N_1", real=True)
sol = solve(Eq(N1 * L1 / (E * A1) + (N1 - F) * L2 / (E * A2), 0), N1)[0]
assert simplify(sol - F * (E * A1 / L1) / (E * A1 / L1 + E * A2 / L2)) == 0, "N1 = F k1/(k1+k2)"
assert simplify(solve(Eq(al * dT * L, F * L / (E * A1)), F)[0] / A1 - E * al * dT) == 0, "σ = EαΔT"
# 08: von Mises e Tresca no estado (σ, τ); a maior diferença é no cisalhamento puro
assert simplify(sI**2 - sI * sII + sII**2 - mises(s, t)**2) == 0 and simplify((sI - sII)**2 - tresca(s, t)**2) == 0
assert simplify(tresca(0, t) / mises(0, t) - 2 / sqrt(3)) == 0 and perto(2 / sqrt(3), Q(1155, 1000))
assert perto(1 / sqrt(3), Q(577, 1000)) and perto(mises(1, Q(1, 3)), Q(1155, 1000)), "τ = σ/3 aumenta σ* em 15%"

d01 = (32 * 250000 / (pi * 80))**Q(1, 3)
Mt02 = Mt_kW(10, 1000)
M03h, M03v = Q(3000) * Q(1, 10) * Q(2, 10) / Q(3, 10), Q(1092) * Q(1, 10) * Q(2, 10) / Q(3, 10)
s04, t04 = 213000 / Wf(40), 300000 / Wt(40)
contas += [
    ("01-projetar-e-verificar", d01, 31.7, "31{,}7\\ \\text{mm}"),
    ("01-projetar-e-verificar", 250000 / Wf(35), 59.4, "59{,}4\\ \\text{MPa}"),
    ("01-projetar-e-verificar", 80 / (250000 / Wf(35)), 1.35, "$1{,}35$ vez maior"),
    ("02-da-potencia-as-forcas", Mt02, 95.5, "95{,}5\\ \\text{N}\\cdot\\text{m}"),
    ("02-da-potencia-as-forcas", 2 * Mt02 / Q(1, 10), 1910, "F_t = 1910\\ \\text{N}"),
    ("02-da-potencia-as-forcas", 2 * Mt02 / Q(1, 10) * tg20, 695, "F_r = 695\\ \\text{N}"),
    ("03-diagramas-em-dois-planos", M03h, 200, "= 200\\ \\text{N}\\cdot\\text{m}"),
    ("03-diagramas-em-dois-planos", M03v, 72.8, "= 72{,}8\\ \\text{N}\\cdot\\text{m}"),
    ("03-diagramas-em-dois-planos", 3000 * tg20, 1092, "F_r = 1092\\ \\text{N}"),
    ("03-diagramas-em-dois-planos", sqrt(M03h**2 + M03v**2), 213, "\\approx 213\\ \\text{N}\\cdot\\text{m}"),
    ("03-diagramas-em-dois-planos", 3000 * Q(1, 10), 300, "3000 \\times 0{,}1 = 300"),
    ("04-tensoes-na-secao", Wf(40), 6283, "W_f = 6283"),
    ("04-tensoes-na-secao", Wt(40), 12566, "W_t = 12\\,566"),
    ("04-tensoes-na-secao", s04, 33.9, "= 33{,}9\\ \\text{MPa}"),
    ("04-tensoes-na-secao", t04, 23.9, "= 23{,}9\\ \\text{MPa}"),
    ("05-circulo-de-mohr", sI.subs({s: 80, t: 30}), 90, "\\sigma_I = 90\\ \\text{MPa}"),
    ("05-circulo-de-mohr", sII.subs({s: 80, t: 30}), -10, "\\sigma_{II} = -10\\ \\text{MPa}"),
    ("05-circulo-de-mohr", atan(Q(60, 80)) / 2 * 180 / pi, 18.4, "\\theta = 18{,}4°"),
    ("06-barras-hiperestaticas", sol.subs({F: 90, A1: 600, A2: 300, L1: 200, L2: 200}), 60, "N_1 = 60\\ \\text{kN}"),
    ("06-barras-hiperestaticas", sol.subs({F: 90, A1: 600, A2: 300, L1: 200, L2: 200}) - 90, -30, "N_2 = -30\\ \\text{kN}"),
    ("06-barras-hiperestaticas", Q(60000, 600), 100, "$100\\ \\text{MPa}$"),
    ("07-materiais-dos-eixos", Q(34, 10) * 180, 612, "3{,}4 \\times 180 = 612"),
    ("08-tensao-de-confronto", mises(s04, t04), 53.5, "\\approx 53{,}5\\ \\text{MPa}"),
    ("08-tensao-de-confronto", tresca(s04, t04), 58.6, "$58{,}6\\ \\text{MPa}$"),
    ("08-tensao-de-confronto", 300 / mises(s04, t04), 5.6, "300/53{,}5 = 5{,}6"),
    ("09-tensao-admissivel", Q(300) / (2 * Q(3, 2)), 100, "= 100\\ \\text{MPa}"),
]

# questões das unidades 01 a 09
d03 = (32 * 400000 / (pi * 90))**Q(1, 3)
assert 35 < d03 < 40, "q03: a barra de 35 não serve"
dT06 = 2 * Mt_kW(5, 750) / Q(2, 10)
MC, MD = (Q(2000) * 250 / 350 * Q(1, 10), Q(1500) * 100 / 350 * Q(1, 10)), ((2000 - Q(2000) * 250 / 350) * Q(1, 10), (1500 - Q(1500) * 100 / 350) * Q(1, 10))
R09 = lambda v: sqrt(v[0]**2 + v[1]**2)
assert R09(MC) > R09(MD)
s15 = 100000 / Wf(30)
t24 = Q(350, 2) / sqrt(3)
respostas |= {
    "q03": 400000 / Wf(40),
    "q05": 15 * HP * 1000 / (2 * pi * 900 / 60),
    "q06": 2 * dT06,                                           # T1 + T2 = 4 T2 = 2 (T1 − T2)
    "q08": sqrt(120**2 + 90**2),
    "q09": R09(MC),
    "q11": 150000 / Wt(30),
    "q12": (Wf_oco(50, 30) / Wf(40) - 1) * 100,
    "q14": sI.subs({s: 60, t: 40}),
    "q15": sqrt(40**2 - (s15 / 2)**2) * Wt(30) / 1000,
    "q17": 210000 * 12 * Q(1, 10**6) * 40,
    "q18": Q(600) * 400 / 600 * 1000 / Wt(40),
    "q20": Q(34, 10) * 200,
    "q23": mises(80, 50),
    "q24": (16 * 500000 / (pi * t24))**Q(1, 3),
    "q26": Q(340) / (Q(3, 2) * Q(3, 2)),
    "q27": (32 * 300000 / (pi * 80))**Q(1, 3),
}
assert perto(area(50) - area(30), area(40)), "q12: mesma área"
assert perto(2**Q(1, 4), Q(119, 100)), "q21: 19% de diâmetro cortam a flecha pela metade"
contas += [
    ("q03", d03, 35.6, "= 35{,}6\\ \\text{mm}"), ("q06", dT06, 637, "= 637\\ \\text{N}"), ("q06", dT06 / cos(rad(20)), 678, "= 678\\ \\text{N}"),
    ("q09", MC[0], 142.9, "$142{,}9\\ \\text{N}"), ("q09", MD[1], 107.1, "$107{,}1$"), ("q09", R09(MD), 121, "= 121\\ \\text{N}"), ("q09", sqrt(MC[0]**2 + MD[1]**2), 179, "$179\\ \\text{N}"),
    ("q12", Wf_oco(50, 30), 10681, "= 10\\,681\\ \\text{mm}^3"), ("q15", s15, 37.7, "= 37{,}7\\ \\text{MPa}"), ("q23", tresca(80, 50), 128, "= 128\\ \\text{MPa}"),
    ("q24", t24, 101, "\\tau = 101\\ \\text{MPa}"), ("q24", (16 * 500000 / (pi * 175))**Q(1, 3), 24.4, "$24{,}4\\ \\text{mm}$"),
]

# lista da P0
Mt28 = Mt_kW(15, 500)
F1t, F2t = 2 * Mt28 / Q(24, 100), 2 * Mt28 / Q(8, 100)
F1r, F2r = F1t * tg20, F2t * tg20
RBh = (F1t * 80 + F2t * 200) / 280; RAh = F1t + F2t - RBh
RBv = (F2r * 200 - F1r * 80) / 280; RAv = F2r - F1r - RBv      # para baixo
M1, M2 = sqrt((RAh * Q(8, 100))**2 + (RAv * Q(8, 100))**2), sqrt((RBh * Q(8, 100))**2 + (RBv * Q(8, 100))**2)
s28, t28 = M2 * 1000 / Wf(40), Mt28 * 1000 / Wt(40)
k29a, k29b = Q(210) * 800 / 300, Q(210) * 400 / 200            # kN/mm
NT = 12 * Q(1, 10**6) * 30 * 500 / (1 / k29a + 1 / k29b)
N29a, N29b = 60 * k29a / (k29a + k29b) - NT, -60 * k29b / (k29a + k29b) - NT
assert simplify(N29a - N29b - 60) == 0
assert simplify((N29a / k29a + N29b / k29b) + 12 * Q(1, 10**6) * 30 * 500) == 0, "as paredes não se movem"
respostas |= {"q30": 2000 * 600 / Wf(60) + 2000 / area(60), "q31": mises(150000 / Wf(40) + 5000 / area(40), 250000 / Wt(40))}
contas += [
    ("q28", Mt28, 286.5, "= 286{,}5\\ \\text{N}"), ("q28", F1t, 2387, "= 2387\\ \\text{N}"), ("q28", F1r, 869, "= 869\\ \\text{N}"), ("q28", F2t, 7162, "F_{t2} = 7162\\ \\text{N}"),
    ("q28", F2r, 2607, "F_{r2} = 2607\\ \\text{N}"), ("q28", RBh, 5798, "= 5798\\ \\text{N}"), ("q28", RAh, 3752, "R_A = 3752\\ \\text{N}"), ("q28", RBv, 1614, "= 1614\\ \\text{N}"), ("q28", RAv, 124, "R_A = 124\\ \\text{N}"),
    ("q28", M1, 300.3, "= 300{,}3\\ \\text{N}"), ("q28", M2, 481.5, "= 481{,}5\\ \\text{N}"), ("q28", s28, 76.6, "= 76{,}6\\ \\text{MPa}"), ("q28", t28, 22.8, "= 22{,}8\\ \\text{MPa}"), ("q28", mises(s28, t28), 86.2, "= 86{,}2\\ \\text{MPa}"),
    ("q29", 60 * k29a / (k29a + k29b), 34.3, "= 34{,}3\\ \\text{kN}"), ("q29", NT, 43.2, "N = 43{,}2\\ \\text{kN}"), ("q29", N29a, -8.9, "= -8{,}9\\ \\text{kN}"), ("q29", N29b, -68.9, "= -68{,}9\\ \\text{kN}"),
    ("q29", N29a * 1000 / 800, -11.1, "= -11{,}1\\ \\text{MPa}"), ("q29", N29b * 1000 / 400, -172, "= -172\\ \\text{MPa}"),
    ("q30", 2000 * 600 / Wf(60), 56.6, "= 56{,}6\\ \\text{MPa}"), ("q31", 150000 / Wf(40), 23.9, "= 23{,}9\\ \\text{MPa}"), ("q31", 5000 / area(40), 3.98, "= 3{,}98\\ \\text{MPa}"),
]
FORMULAS_RESUMO["p0"] = ["M_t = \\dfrac{P}{\\omega}", "M_t = 9550\\,\\dfrac{P}{n}", "M_t = 7121\\,\\dfrac{P}{n}", "F_t = \\dfrac{2M_t}{d_p}", "F_a = F_t\\operatorname{tg}\\beta", "T_1 - T_2 = \\dfrac{2M_t}{D}",
                         "M_f = \\sqrt{M_h^2 + M_v^2}", "W_f = \\dfrac{\\pi d^3}{32}", "W_f = \\dfrac{\\pi(D^4 - d^4)}{32D}", "\\tau_{\\text{máx}} = \\dfrac{4Q}{3A}",
                         "\\sigma_{I,II} = \\dfrac{\\sigma}{2} \\pm \\sqrt{\\left(\\dfrac{\\sigma}{2}\\right)^2 + \\tau^2}", "\\dfrac{N_1L_1}{EA_1} + \\dfrac{N_2L_2}{EA_2} = 0", "\\sigma = E\\,\\alpha\\,\\Delta T",
                         "\\sigma^* = \\sqrt{\\sigma^2 + 3\\tau^2}", "\\sigma^* = \\sqrt{\\sigma^2 + 4\\tau^2}", "\\sigma_{adm} = \\dfrac{TP}{a\\,b\\,c\\,d}"]


# ------------------------------------------------------------------------------------------------------------------
# Conferência: as fórmulas dos resumos e cada conta escrita estão no texto, e toda numérica tem a resposta calculada
# ------------------------------------------------------------------------------------------------------------------
for bloco, formulas in FORMULAS_RESUMO.items():
    texto = (AQUI / "blocos" / f"{bloco}.md").read_text(encoding="utf-8")
    for formula in formulas:
        assert formula in texto, f"resumo {bloco}: falta a fórmula '{formula}'"


def texto_de(onde):
    if onde in QUESTOES:
        q = QUESTOES[onde]
        return "\n".join([q["enunciado"], q["resolucao"], *q.get("criterios", []), *q.get("alternativas", [])])
    return (AQUI / "unidades" / f"{onde}.md").read_text(encoding="utf-8")


for onde, calculado, escrito, trecho in contas:
    assert perto(escrito, calculado), (onde, escrito, float(calculado))
    assert trecho in texto_de(onde), f"{onde}: o texto não tem '{trecho}'"

numericas = {i for i, q in QUESTOES.items() if q["tipo"] == "numero"}
assert numericas == set(respostas), f"numéricas sem conta: {sorted(numericas - set(respostas))}; contas sem questão: {sorted(set(respostas) - numericas)}"
for i in numericas:
    assert perto(QUESTOES[i]["resposta"]["valor"], respostas[i]), (i, QUESTOES[i]["resposta"]["valor"], float(respostas[i]))
discursivas = {i for i, q in QUESTOES.items() if q["tipo"] == "discursiva"}
sem_conta = discursivas - {onde for onde, *_ in contas}
assert not sem_conta, f"discursivas sem conta no SymPy: {sem_conta}"

print(f"SEM0241: {len(contas)} contas escritas, {len(respostas)} respostas numéricas e {len(discursivas)} discursivas conferidas no SymPy.")
