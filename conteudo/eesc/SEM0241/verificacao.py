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
# P1 · Fadiga e eixos
# ------------------------------------------------------------------------------------------------------------------
SFk = lambda S, E, c: S / (1 - (1 - S / E) / c)                # limite de fadiga para o ciclo k = c (Goodman até o escoamento)
b2f = lambda v: Q(1189, 1000) * v**Q(-97, 1000)                # fator de dimensão, v em mm
Meq = lambda f, m: sqrt(f**2 + Q(3, 4) * m**2)                 # momento equivalente, na unidade dos dados
diam = lambda M, adm: (32 * M * 1000 / (pi * adm))**Q(1, 3)    # mm, com M em N·m e a admissível em MPa
tau_e = lambda e: Q(577, 1000) * e
I_eixo = lambda v: pi * v**4 / 64


def sn(rt, SF, Nc=10**6):
    """a reta S–N entre (10³; 0,9 σ_rt) e (N_c; S_F): o expoente m, N(S) e S(N)"""
    topo = Q(9, 10) * rt
    m = log(Q(Nc, 1000)) / log(topo / SF)
    return m, lambda S: 1000 * (topo / S)**m, lambda N: topo * (1000 / Q(N))**(1 / m)


# 11: σ_a/σ_m = k − 1; 14: os extremos do limite e a igualdade com Soderberg
S1_, E1_, c1_ = symbols("S_1 E_1 c_1", positive=True)
Sk_ = SFk(S1_, E1_, c1_)
assert limit(Sk_, c1_, oo) == S1_ and simplify(Sk_.subs(c1_, 1) - E1_) == 0, "k → ∞ e k = 1"
assert simplify((Sk_ - Sk_ / c1_) / S1_ + (Sk_ / c1_) / E1_ - 1) == 0, "S_a/S' + S_méd/S_e = 1"
assert simplify((c1_ - 1) - (c1_ * S1_ - S1_) / S1_) == 0, "σ_a/σ_m = k − 1"
# 16 e 17: a potência passa pelos dois pontos; a reta paralela dá o novo limite; a carga desconhecida sai da soma
m_, topo_, F_, Nc_, n1_, N1_, S_, c2_, n2_ = symbols("m T S_F N_c n_1 N_1 S c_2 n_2", positive=True)
vida_ = 1000 * (topo_ / S_)**m_
assert simplify(vida_.subs(S_, topo_) - 1000) == 0
assert abs(float(vida_.subs({S_: 140, topo_: 540, m_: 3 / log(Q(540, 140), 10)})) - 1e6) < 1, "a reta chega a N_c em S_F"
sigma1_ = F_ * (Nc_ / N1_)**(1 / m_)                           # tensão com vida N1 na reta original
razao_ = sigma1_ * ((N1_ - n1_) / Nc_)**(1 / m_) / (F_ * (1 - n1_ / N1_)**(1 / m_))
assert abs(float(razao_.subs({m_: 5, F_: 140, Nc_: 10**6, N1_: 10**5, n1_: 3 * 10**4})) - 1) < 1e-9, "limite rebaixado"
S_ach = topo_ * (1000 / (n1_ + n2_ * c2_**m_))**(1 / m_)
soma_ = n1_ / vida_.subs(S_, S_ach) + n2_ / vida_.subs(S_, c2_ * S_ach)
assert abs(float(soma_.subs({m_: 5, topo_: 540, c2_: Q(13, 10), n1_: 50000, n2_: 12500})) - 1) < 1e-9, "a soma dá 1 na tensão achada"
# 19: o momento equivalente vem de von Mises; 2,17 e 1,72; a seção vazada
assert simplify(mises(Mf / Wf(d), Mt / Wt(d))**2 - (Mf**2 + Q(3, 4) * Mt**2) / Wf(d)**2) == 0, "M_eq"
assert perto((32 / pi)**Q(1, 3), Q(217, 100)) and perto((16 / pi)**Q(1, 3), Q(172, 100))
assert simplify(Wf_oco(D, x * D) - Wf(D) * (1 - x**4)) == 0, "vazada: 1 − x⁴"
# 20: H é a razão entre os limites da flexão e da torção
Sf_, bf_, bt_, te_ = symbols("S_f b_f b_t t_e", positive=True)
assert simplify((Sf_ / bf_) / (te_ / bt_) - Sf_ * bt_ / (te_ * bf_)) == 0
assert perto((te_ * sqrt(3) / te_), sqrt(3)) and perto(1 / Q(577, 1000), sqrt(3)), "carga estática: H = √3"
# 22: flecha no meio do vão, viga em balanço e rigidez da lâmina
z = symbols("z", positive=True)
giro = integrate(F * z / 2, z) + symbols("C")
C_ = solve(giro.subs(z, L / 2), symbols("C"))[0]
assert simplify(-integrate(giro.subs(symbols("C"), C_), (z, 0, L / 2)) - F * L**3 / 48) == 0, "f = FL³/48EI"
assert simplify(integrate(F * (L - z) * (L - z), (z, 0, L)) - F * L**3 / 3) == 0, "balanço: f = FL³/3EI"
esp_, y_ = symbols("e_1 y_1", positive=True)
Fl_ = 3 * E * (a * esp_**3 / 12) * y_ / L**3                    # força que dá a flecha y na ponta (largura a)
assert simplify(Fl_ * L * (esp_ / 2) / (a * esp_**3 / 12) - 3 * E * esp_ * y_ / (2 * L**2)) == 0, "σ = 3Eey/2L²"
assert simplify(integrate(1 / z, (z, 1, 2)) - log(2)) == 0

ncrit = lambda rig, massa: 30 / pi * sqrt(rig * 1000 / massa)   # rig em N/mm, massa em kg

sx, n0 = Q(200000) / Wf(40), Q(20000) / area(40)
S13 = Q(300) * Q(83, 100) * Q(83, 100) / Q(148, 100)
p15 = Q(11, 10) * Q(115, 100) * Q(11, 10) * Q(11, 10) * Q(12, 10)
m16, N16, _ = sn(600, 140)
D17 = 2000 / N16(220) + 10000 / N16(180)
M19 = Meq(480, 290)
s20, t20 = 480000 / Wf(45), 290000 / Wt(45)
H20 = Q(300) * Q(16, 10) / (tau_e(360) * Q(18, 10))
c20 = sqrt(s20**2 + (H20 * t20)**2)
a20 = Q(300) * Q(83, 100) * Q(82, 100) / (Q(18, 10) * Q(17, 10))
H21 = Q(300) * Q(16, 10) / (170 * Q(18, 10))
k22 = 48 * 210000 * I_eixo(40) / 600**3
n22 = ncrit(k22, 60)
um = Q(1, 100)
contas += [
    ("10-fadiga-e-curva-de-wohler", Q(10**7) / (1500 * 60), 111, r"= 111\ \text{h}"),
    ("11-ciclo-e-coeficiente-k", sx, 31.8, r"\pm 31{,}8\ \text{MPa}"),
    ("11-ciclo-e-coeficiente-k", n0, 15.9, r"$15{,}9\ \text{MPa}$. O ciclo"),
    ("11-ciclo-e-coeficiente-k", n0 - sx, -15.9, r"-15{,}9$ a"),
    ("11-ciclo-e-coeficiente-k", n0 + sx, 47.7, r"a $47{,}7\ \text{MPa}$"),
    ("11-ciclo-e-coeficiente-k", (n0 + sx) / n0, 3.0, r"47{,}7/15{,}9 = 3{,}0"),
    ("12-concentracao-de-tensao", 1 + Q(8, 10) * Q(6, 10), 1.48, r"0{,}8 \times 0{,}6 = 1{,}48"),
    ("12-concentracao-de-tensao", 100 / Q(148, 100), 68, r"$68\%$", um),
    ("13-limite-de-fadiga-da-peca", Q(451, 100) * 600**Q(-265, 1000), 0.83, r"b_1 = 0{,}83"),
    ("13-limite-de-fadiga-da-peca", b2f(40), 0.83, r"b_2 = 0{,}83"),
    ("13-limite-de-fadiga-da-peca", S13, 140, r"\approx 140\ \text{MPa}"),
    ("14-goodman-e-smith", SFk(S13, 360, 3), 176, r"\approx 176\ \text{MPa}"),
    ("15-tensao-admissivel-a-fadiga", p15, 1.84, r"$1{,}84$"),
    ("15-tensao-admissivel-a-fadiga", 176 / p15, 96, r"\approx 96\ \text{MPa}"),
    ("15-tensao-admissivel-a-fadiga", Q(115, 100)**5, 2.0, r"já dão $2{,}0$", um),
    ("16-vida-finita", m16, 5.12, r"= 5{,}12"),
    ("16-vida-finita", N16(220), 99000, r"\approx 99\,000"),
    ("16-vida-finita", N16(220) / 1500, 66, r"$66$ minutos"),
    ("16-vida-finita", (1 / Q(9, 10))**5, 1.69, r"= 1{,}69"),
    ("16-vida-finita", N16(220) / (40 * 365), 6.8, "quase sete anos", um),
    ("17-danos-acumulados", N16(180), 276000, r"276\,000"),
    ("17-danos-acumulados", D17, 0.0564, r"= 0{,}0564"),
    ("17-danos-acumulados", 1 / D17, 17.7, r"\approx 17{,}7$ dias"),
    ("17-danos-acumulados", 10 * D17, 0.564, r"$0{,}564$"),
    ("17-danos-acumulados", 140 * (1 - 10 * D17)**(1 / m16), 119, r"para $119\ \text{MPa}$"),
    ("18-forma-do-eixo", 1 - Q(1, 2)**4, 0.94, r"= 0{,}94$"),
    ("18-forma-do-eixo", 1 - Q(1, 2)**2, 0.75, r"= 0{,}75$"),
    ("19-pre-dimensionamento", Q(350) / (2 * 2), 87.5, r"= 87{,}5\ \text{MPa}"),
    ("19-pre-dimensionamento", M19, 542, r"M_{eq} = 542"),
    ("19-pre-dimensionamento", diam(M19, Q(875, 10)), 39.8, r"$39{,}8\ \text{mm}$"),
    ("19-pre-dimensionamento", diam(M19, Q(875, 10)) * Q(11, 10), 44, "entre 44 e 52 mm"),
    ("19-pre-dimensionamento", diam(M19, Q(875, 10)) * Q(13, 10), 52, "entre 44 e 52 mm"),
    ("20-verificacao-a-fadiga", s20, 53.7, r"\sigma = 53{,}7"),
    ("20-verificacao-a-fadiga", t20, 16.2, r"\tau = 16{,}2"),
    ("20-verificacao-a-fadiga", tau_e(360), 208, r"208 \times 1{,}8"),
    ("20-verificacao-a-fadiga", H20, 1.28, r"= 1{,}28$"),
    ("20-verificacao-a-fadiga", c20, 57.5, r"$57{,}5\ \text{MPa}$"),
    ("20-verificacao-a-fadiga", b2f(45), 0.82, r"b_2 = 0{,}82"),
    ("20-verificacao-a-fadiga", a20, 66.7, r"$66{,}7\ \text{MPa}$"),
    ("20-verificacao-a-fadiga", a20 / c20, 1.16, r"$1{,}16$: passa"),
    ("21-engrenagem-louca-e-inversao", H21, 1.57, r"= 1{,}57"),
    ("21-engrenagem-louca-e-inversao", sqrt(s20**2 + (H21 * t20)**2), 59.4, r"$59{,}4\ \text{MPa}$"),
    ("22-rigidez-e-velocidade-critica", k22, 5864, r"= 5864\ \text{N/mm}"),
    ("22-rigidez-e-velocidade-critica", 60 * Q(981, 100) / k22, 0.100, r"$0{,}100\ \text{mm}$"),
    ("22-rigidez-e-velocidade-critica", Q(2, 10000) * 600, 0.12, r"= 0{,}12\ \text{mm}"),
    ("22-rigidez-e-velocidade-critica", n22, 2985, r"$2985\ \text{rpm}$"),
    ("22-rigidez-e-velocidade-critica", Q(7, 10) * n22, 2090, r"$2090$"),
    ("22-rigidez-e-velocidade-critica", Q(13, 10) * n22, 3880, r"$3880\ \text{rpm}$"),
]

# questões das unidades 10 a 22
s37, n37 = Q(60000) / Wf(30), Q(10000) / area(30)
lam = lambda y: Q(3) * 210000 * 2 * y / (2 * 120**2)
b41a, b41b = 1 + Q(7, 10) * Q(12, 10), 1 + Q(9, 10) * Q(12, 10)
m7, N7, S7 = sn(700, 200)
d59 = (Q(50**4 - 30**4) / 50)**Q(1, 3)
H64 = Q(280) * Q(15, 10) / (tau_e(350) * Q(17, 10))
s65b, s65c = Q(480000) / Wf(50), Q(330000) / Wf(40)
kt = lambda v, comp: Q(80000) * (pi * v**4 / 32) / comp / 10**6          # kN·m/rad
kts = 1 / (1 / kt(40, 200) + 1 / kt(30, 150))
eta49 = Q(11, 10) * Q(12, 10) * Q(12, 10) * Q(11, 10) * Q(13, 10)
respostas |= {
    "q34": Q(10**7) / (1800 * 60 * 8),
    "q37": s37 + n37,
    "q38": (lam(9) - lam(3)) / 2,
    "q40": Q(25, 10) * 20000 / ((50 - 10) * 8),
    "q41": (2 * b41a / b41b - 1) * 100,
    "q43": Q(200) * Q(85, 100) / Q(16, 10),
    "q44": (1 - (Q(45, 100) / Q(80, 100))**Q(1, 3)) * 100,
    "q46": SFk(Q(120), 300, 2),
    "q47": SFk(Q(150), 400, Q(260, 160)),
    "q49": 170 / eta49,
    "q52": N7(300) / 1000,
    "q53": S7(40 * 250 * 5),
    "q55": 1 / (Q(500, 20000) + Q(3000, 150000)),
    "q56": 200 * (1 - 30000 / N7(300))**(1 / m7),
    "q59": (1 - (Q(50)**2 - 30**2) / d59**2) * 100,
    "q61": diam(Meq(350, 420), 70),
    "q62": diam(Meq(350, 420), 70) / (1 - Q(6, 10)**4)**Q(1, 3),
    "q64": sqrt(60**2 + (H64 * 25)**2),
    "q66": 40 * Q(92, 70)**Q(1, 3),
    "q68": 2 * 2 * Q(100000) / 80,
    "q69": sqrt(Q(110 + 60)**2 + (30 + 160)**2),
    "q71": 30 / pi * sqrt(Q(9810) / Q(5, 100)),
    "q72": 30 / pi * sqrt(kts * 1000 / Q(1, 2)),
}
assert perto(SFk(Q(150), 400, Q(260, 160)), Q(24375, 100)) and 260 > SFk(Q(150), 400, Q(260, 160)) and (260 - 60) / 2 < 150, "q47: a amplitude passa, a máxima não"
assert perto(s65c * Q(19, 10) / (s65b * Q(18, 10)), Q(142, 100)), "q65: a 3 fica 42% acima"
assert perto(sqrt(Q(110 - 60)**2 + (30 - 160)**2), 139, um) and float(sqrt(Q(50)**2 + 130**2) / respostas["q69"]) < 0.56, "q69: o outro sentido"
contas += [
    ("q34", 1800 * 60 * 8, 864000, r"= 864\,000"), ("q37", s37, 22.6, r"\pm 22{,}6\ \text{MPa}"), ("q37", n37, 14.1, r"= 14{,}1\ \text{MPa}"), ("q37", (s37 + n37) / n37, 2.6, r"= 2{,}6$"),
    ("q38", lam(1), 43.75, r"43{,}75\,y"), ("q38", lam(3), 131, r"$131\ \text{MPa}$; com 9 mm"), ("q38", lam(9), 394, r"$394\ \text{MPa}$"), ("q38", (lam(9) + lam(3)) / 2, 262.5, r"$262{,}5\ \text{MPa}$"), ("q38", lam(9) / ((lam(9) + lam(3)) / 2), 1.5, r"k = 1{,}5"),
    ("q40", Q(20000) / 320, 62.5, r"= 62{,}5\ \text{MPa}"), ("q40", Q(25, 10) * 20000 / 400, 125, r"$125\ \text{MPa}$, 20% a menos"),
    ("q41", 250 / b41a, 135.9, r"= 135{,}9\ \text{MPa}"), ("q41", 500 / b41b, 240.4, r"= 240{,}4\ \text{MPa}"), ("q41", b41a, 1.84, r"= 1{,}84$"), ("q41", b41b, 2.08, r"= 2{,}08$"),
    ("q44", Q(80, 45), 1.78, r"= 1{,}78$ vez"), ("q44", (Q(45, 80))**Q(1, 3), 0.826, r"= 0{,}826"), ("q44", (1 - Q(45, 80)**Q(2, 3)) * 100, 32, "32% a menos no peso", um),
    ("q46", (SFk(Q(120), 300, 2) / 120 - 1) * 100, 43, "43% maior", um), ("q47", Q(260, 160), 1.625, r"= 1{,}625"), ("q49", eta49, 2.27, r"$2{,}27$"),
    ("q50", Q(11, 10) * Q(105, 100)**3, 1.27, r"$1{,}27$"), ("q50", Q(12, 10) * Q(11, 10) * Q(125, 100) * Q(12, 10) * Q(15, 10), 2.97, r"$2{,}97$"),
    ("q52", m7, 6.02, r"= 6{,}02$"), ("q53", (S7(50000) / 200 - 1) * 100, 64, "64% acima", um), ("q55", Q(500, 20000) + Q(3000, 150000), 0.045, r"$0{,}045$"),
    ("q56", 30000 / N7(300), 0.345, r"= 0{,}345"), ("q56", (1 - respostas["q56"] / 200) * 100, 7, "só 7%", Q(4, 100)),
    ("q59", d59, 47.7, r"d = 47{,}7\ \text{mm}"), ("q59", Q(50**4 - 30**4) / 50, 108800, r"= 108\,800"), ("q61", Meq(350, 420), 505, r"= 505\ \text{N}\cdot\text{m}"),
    ("q62", 1 - Q(6, 10)**4, 0.870, r"= 0{,}870"), ("q64", tau_e(350), 202, r"= 202\ \text{MPa}"), ("q64", H64, 1.22, r"= 1{,}22$"),
    ("q65", s65b, 39.1, r"= 39{,}1\ \text{MPa}"), ("q65", s65b * Q(18, 10), 70.4, r"= 70{,}4\ \text{MPa}"), ("q65", s65c, 52.5, r"= 52{,}5\ \text{MPa}"), ("q65", s65c * Q(19, 10), 99.8, r"= 99{,}8\ \text{MPa}"),
    ("q68", 2 * Q(100000) / 80, 2500, r"= 2500\ \text{N}"), ("q71", Q(7, 10) * respostas["q71"], 2960, r"$2960$"), ("q71", Q(13, 10) * respostas["q71"], 5500, r"$5500\ \text{rpm}$"),
    ("q72", kt(40, 200), 100.5, r"$100{,}5$"), ("q72", kt(30, 150), 42.4, r"$42{,}4\ \text{kN}"), ("q72", kts, 29.8, r"= 29{,}8\ \text{kN}"), ("q72", sqrt(kts * 2000), 244, r"= 244\ \text{rad/s}"),
]

# lista da P1
S73 = Q(175) * Q(80, 100) / (1 + Q(75, 100) * Q(15, 10)); K73 = SFk(S73, 300, Q(20) / Q(15, 2))
e73 = Q(11, 10) * Q(12, 10) * Q(11, 10) * Q(11, 10) * Q(12, 10); a73 = K73 * Q(85, 100) / e73
Mt74 = Mt_kW(Q(15, 2), 600); Ft74 = 2 * Mt74 / Q(15, 100); Fr74 = Ft74 * tg20; dT74 = 2 * Mt74 / Q(2, 10); Fp74 = 2 * dT74
RB74 = (Fr74 * 100 + Fp74 * 380) / 300; RA74 = RB74 - Fr74 - Fp74          # para baixo
MB74 = Fp74 * Q(8, 100); MCv74, MCh74 = RA74 * Q(1, 10), Ft74 * 200 / 300 * Q(1, 10)
assert perto(RA74 * Q(3, 10) + Fr74 * Q(2, 10), MB74), "q74: o momento em B pelos dois lados"
H74 = Q(300) * Q(14, 10) / (tau_e(360) * Q(17, 10))
c74 = lambda v: sqrt((MB74 * 1000 / Wf(v))**2 + (H74 * Mt74 * 1000 / Wt(v))**2)
a74 = lambda v: Q(300) * Q(90, 100) * b2f(v) / (Q(17, 10) * Q(208, 100))
assert c74(35) < a74(35) and c74(30) > a74(30), "q74: 35 passa e 30 não"
K75 = SFk(Q(130), 360, 2); m75, N75, _ = sn(600, K75)
D76 = 20 / N7(320) + 60 / N7(260); D180 = 1 - Q(9, 10)**m7
k78 = (250000 / Wf(40) + 8000 / area(40)) / (8000 / area(40)); K78 = SFk(Q(130), 360, k78)
k79 = 3 * 210000 * I_eixo(30) / 200**3; n79 = ncrit(k79, 12)
Sf80, St80 = Q(300) * Q(83, 100) * Q(85, 100) / Q(16, 10), Q(170) * Q(83, 100) * Q(85, 100) / Q(135, 100)
Kf80, Kt80 = SFk(Sf80, 360, 2), SFk(St80, tau_e(360), 2); H80 = Kf80 / Kt80
M80 = sqrt(160**2 + (H80 * 60)**2); d80 = diam(M80, Kf80 / Q(19, 10))
S83 = Q(200) * Q(83, 100) / Q(19, 10); K83 = SFk(S83, 360, 2); m83, N83, _ = sn(600, K83)
par = lambda nB: 50 + nB * Q(13, 10)**m83
A83 = lambda nB: 540 / par(nB)**(1 / m83)
assert abs(float(50000 / N83(A83(Q(25, 2))) + 12500 / N83(Q(13, 10) * A83(Q(25, 2)))) - 1) < 1e-9, "q83: a soma de Miner dá 1"
assert K83 < A83(Q(25, 2)) and Q(13, 10) * A83(Q(25, 2)) < 360, "q83: as duas tensões na reta e abaixo do escoamento"
assert 25 < d80 < 28 and Q(20) * 1000 / (48 * a73) > 10, "q80: 28 mm; q73: 10 mm falta por pouco"
muda77 = {"aço": Q(12, 10) * Q(80, 82) * Q(20, 21), "retífica": Q(90, 82), "raio": Q(20, 16), "diâmetro": Q(103, 100)**3}
assert [n for n, v in muda77.items() if v >= Q(112, 100)] == ["raio"], "q77: só o raio resolve"
respostas |= {"q75": N75(240) / 1000, "q78": K78, "q79": Q(7, 10) * n79, "q82": (1 - Q(140, 360)) * 100}
contas += [
    ("q73", Q(20) / Q(15, 2), 2.67, r"k = 2{,}67$"), ("q73", 1 + Q(75, 100) * Q(15, 10), 2.125, r"= 2{,}125$"), ("q73", S73, 65.9, r"= 65{,}9\ \text{MPa}"), ("q73", K73, 93.1, r"= 93{,}1\ \text{MPa}"),
    ("q73", e73, 1.92, r"$1{,}92$"), ("q73", a73, 41.3, r"= 41{,}3\ \text{MPa}"), ("q73", 20000 / (48 * a73), 10.1, r"10{,}1\ \text{mm}"), ("q73", Q(20000) / (48 * 12), 34.7, r"= 34{,}7\ \text{MPa}"),
    ("q74", Mt74, 119.4, r"= 119{,}4\ \text{N}"), ("q74", Ft74, 1592, r"= 1592\ \text{N}"), ("q74", Fr74, 579, r"F_r = 579\ \text{N}"), ("q74", dT74, 1194, r"= 1194\ \text{N}"), ("q74", Fp74, 2387, r"F_p = 2387\ \text{N}"),
    ("q74", RB74, 3217, r"= 3217\ \text{N}"), ("q74", RA74, 251, r"R_A = 251\ \text{N}"), ("q74", MCv74, 25.1, r"$25{,}1\ \text{N}"), ("q74", MB74, 191, r"= 191\ \text{N}"), ("q74", MCh74, 106.1, r"= 106{,}1\ \text{N}"),
    ("q74", sqrt(MCv74**2 + MCh74**2), 109, r"= 109\ \text{N}"), ("q74", Meq(MB74, Mt74), 217, r"= 217\ \text{N}"), ("q74", diam(Meq(MB74, Mt74), 90), 29.1, r"d = 29{,}1\ \text{mm}"),
    ("q74", MB74 * 1000 / Wf(35), 45.4, r"\sigma = 45{,}4$"), ("q74", Mt74 * 1000 / Wt(35), 14.2, r"\tau = 14{,}2\ \text{MPa}"), ("q74", H74, 1.19, r"= 1{,}19$"), ("q74", c74(35), 48.4, r"= 48{,}4\ \text{MPa}"),
    ("q74", b2f(35), 0.84, r"b_2 = 0{,}84$"), ("q74", a74(35), 64.1, r"= 64{,}1\ \text{MPa}"), ("q74", a74(35) / c74(35), 1.33, r"$1{,}33$"), ("q74", c74(30), 76.9, r"= 76{,}9\ \text{MPa}"), ("q74", Q(35, 30)**3, 1.59, r"= 1{,}59$ vez"),
    ("q75", K75, 191, r"= 191\ \text{MPa}"), ("q75", m75, 6.65, r"= 6{,}65$"), ("q75", N75(240) / sn(600, 130)[1](240), 4.3, "quatro vezes menor", um),
    ("q76", N7(320), 59000, r"= 59\,000"), ("q76", N7(260), 206000, r"N_2 = 206\,000"), ("q76", D76, 6.30e-4, r"= 6{,}30 \times 10^{-4}"), ("q76", 1 / D76, 1587, r"$1587$ dias"), ("q76", 1 / D76 / 250, 6.3, r"ou $6{,}3$ anos", um),
    ("q76", 250 * D76, 0.157, r"$0{,}157$"), ("q76", 200 * (1 - 250 * D76)**(1 / m7), 194, r"= 194\ \text{MPa}"), ("q76", D180, 0.47, r"= 0{,}47$"), ("q76", D180 / D76, 746, r"$746$ dias"),
    ("q77", muda77["aço"], 1.115, r"= 1{,}115$"), ("q77", muda77["retífica"], 1.10, r"= 1{,}10$"), ("q77", muda77["diâmetro"], 1.09, r"= 1{,}09$"), ("q77", muda77["raio"], 1.25, r"= 1{,}25$"),
    ("q78", 250000 / Wf(40), 39.8, r"\pm 39{,}8\ \text{MPa}"), ("q78", 8000 / area(40), 6.4, r"$6{,}4\ \text{MPa}$", um), ("q78", k78, 7.25, r"= 7{,}25$"), ("q78", 130 * Wf(40) / 250000, 3.27, r"$3{,}27$"),
    ("q78", K78 / (250000 / Wf(40) + 8000 / area(40)), 3.09, r"$3{,}09$"), ("q79", I_eixo(30), 39761, r"= 39\,761\ \text{mm}^4"), ("q79", k79, 3131, r"k = 3131\ \text{N/mm}"), ("q79", n79, 4878, r"= 4878\ \text{rpm}"),
    ("q79", (Q(200, 160)**Q(3, 2) - 1) * 100, 40, "a crítica 40%", um),
    ("q80", Sf80, 132, r"= 132\ \text{MPa}"), ("q80", St80, 88.8, r"= 88{,}8\ \text{MPa}"), ("q80", Kf80, 193.5, r"$193{,}5/1{,}9"), ("q80", Kt80, 124, r"S_{Fk} = 124\ \text{MPa}"), ("q80", H80, 1.55, r"H = 1{,}55$"), ("q80", M80, 185.2, r"= 185{,}2\ \text{N}"),
    ("q80", Kf80 / Q(19, 10), 101.8, r"= 101{,}8\ \text{MPa}"), ("q80", d80**3, 18530, r"= 18\,530\ \text{mm}^3"), ("q80", d80, 26.5, r"= 26{,}5\ \text{mm}"),
    ("q83", S83, 87.4, r"= 87{,}4\ \text{MPa}"), ("q83", K83, 140.6, r"= 140{,}6\ \text{MPa}"), ("q83", m83, 5.13, r"= 5{,}13$"), ("q83", Q(13, 10)**m83, 3.85, r"= 3{,}85$"), ("q83", par(Q(25, 2)), 98.1, r"vale $98{,}1$"),
    ("q83", A83(Q(25, 2)), 221, r"= 221\ \text{MPa}"), ("q83", Q(13, 10) * A83(Q(25, 2)), 287, r"S_B = 287\ \text{MPa}"), ("q83", A83(Q(25, 2)) / Q(18, 10), 123, r"= 123\ \text{MPa}"), ("q83", area(20), 314, r"$314\ \text{mm}^2$"),
    ("q83", A83(Q(25, 2)) / Q(18, 10) * area(20) / 1000, 38.6, r"$38{,}6\ \text{kN}$, perto"), ("q83", A83(Q(25, 2)) / Q(18, 10) * area(20) / 9810, 3.9, "3,9 toneladas", um), ("q83", par(25), 146, r"= 146$"),
    ("q83", A83(25), 204.5, r"= 204{,}5\ \text{MPa}"), ("q83", (1 - A83(25) / A83(Q(25, 2))) * 100, 7.5, "cai 7,5%", um),
]
FORMULAS_RESUMO["p1"] = [r"k = \dfrac{S_m}{|S_{\text{méd}}|}", r"\beta_k = 1 + \eta_k(\alpha_k - 1)", r"S'_{Fa} = \dfrac{S_{Fa}\,b_1\,b_2}{\beta_k}", r"b_2 = 1{,}189\,d^{-0{,}097}",
                         r"S_{Fk} = \dfrac{S'_{Fa}}{1 - \frac{1}{k}\left(1 - \frac{S'_{Fa}}{S_e}\right)}", r"S_{F,adm} = \dfrac{S_{Fk}\,b_3}{\eta_1\,\eta_2\,\eta_3\,\eta_4\,\eta_5}",
                         r"N = 10^3\left(\dfrac{0{,}9\,\sigma_{rt}}{S}\right)^m", r"m = \dfrac{\log N_c - 3}{\log(0{,}9\,\sigma_{rt}/S_F)}", r"S = 0{,}9\,\sigma_{rt}\left(\dfrac{10^3}{\sum n_i\,c_i^m}\right)^{1/m}",
                         r"S'_F = S_F\left(1 - \dfrac{n_1}{N_1}\right)^{1/m}", r"M_{eq} = \sqrt{M_f^2 + \frac{3}{4}M_t^2}", r"d = 2{,}17\sqrt[3]{\dfrac{M_{eq}}{\sigma_{adm}}}", r"d = 1{,}72\sqrt[3]{\dfrac{M_t}{\tau_{adm}}}",
                         r"\sigma^* = \sqrt{\sigma_{\text{máx}}^2 + H^2\tau^2}", r"H = \dfrac{S_{Faf}\,\beta_{kt}}{\tau_e\,\beta_{kf}}", r"d_{novo} = d\sqrt[3]{\dfrac{\sigma^*}{S_{F,adm}}}", r"f = \dfrac{F L^3}{48\,E\,I}", r"n_{crit} = \dfrac{30}{\pi}\sqrt{\dfrac{k}{m}}"]
# ------------------------------------------------------------------------------------------------------------------
# P2 · Uniões e mancais de rolamento
# ------------------------------------------------------------------------------------------------------------------
Uf = lambda M, v: 2000 * M / v                                  # força tangencial em N, com M em N·m e v em mm
col = lambda v, V, ex=2: 1 - (Q(v) / V)**ex                     # o colchete do ajuste, 1 − (d/D)^e
umin = lambda H, q, comp, v, V, ex=2: 1000 * H / (q * comp * col(v, V, ex))        # µm
Hu = lambda uu, q, comp, v, V, ex=2: Q(uu) / 1000 * q * comp * col(v, V, ex)       # N, com u em µm
quente = lambda uu, v, alfa=Q(12, 10**6): Q(uu) / 1000 / (alfa * v)                # ΔT, com u em µm
cone_A = lambda H, mi, tga: H * (mi + tga) / mi
cbrt = lambda v: v**Q(1, 3)
horas = lambda LM, n: LM * 10**6 / (60 * n)
q1a, q2a, q1f = 50000, 21000, 37000
tg30 = tan(rad(30))

# 25: a pressão do ajuste pelas fórmulas de Lamé, com q1 = πμE/2, e a correção do eixo vazado (31)
p_, ra_, Ra_, ri_, nu_, u_ = symbols("p_c r_a R_a r_i nu u_c", positive=True)
cubo_ = p_ * ra_ / E * ((Ra_**2 + ra_**2) / (Ra_**2 - ra_**2) + nu_)
macico_ = p_ * ra_ / E * (1 - nu_)
vazado_ = p_ * ra_ / E * ((ra_**2 + ri_**2) / (ra_**2 - ri_**2) - nu_)
pm_ = solve(2 * (cubo_ + macico_) - u_, p_)[0]
pv_ = solve(2 * (cubo_ + vazado_) - u_, p_)[0]
assert simplify(pm_ - u_ * E / (4 * ra_) * (1 - (ra_ / Ra_)**2)) == 0, "p = uE/2d·[1 − (d/D)²]"
assert simplify(pv_ / pm_ - (1 - (ri_ / ra_)**2) / (1 - (ri_ / Ra_)**2)) == 0, "o fator do eixo vazado"
assert perto(2 * q1a / (pi * 210000), Q(15, 100), Q(2, 100)), "q1 equivale a μ = 0,15"
# 27: cone e cubo partido
tga_ = symbols("t_a", positive=True)
for v in (Q(1, 10), Q(1, 20)): assert perto(cos(atan(v)) * (Q(15, 100) + v) / Q(15, 100), cone_A(1, Q(15, 100), v)), "cone: cos α ≈ 1"
# 29: pinos. A pressão no eixo cresce do centro para fora; no cubo é uniforme, com o braço (d + S)/2
dp_, S1c = symbols("d_p S_c", positive=True)
assert simplify(solve(2 * integrate(p_ * r / (d / 2) * dp_ * r, (r, 0, d / 2)) - Mt, p_)[0] - 6 * Mt / (dp_ * d**2)) == 0
assert simplify(solve(2 * p_ * S1c * dp_ * (d + S1c) / 2 - Mt, p_)[0] - Mt / (S1c * dp_ * (d + S1c))) == 0
assert simplify(solve(2 * t * pi * dp_**2 / 4 * d / 2 - Mt, t)[0] - 4 * Mt / (pi * d * dp_**2)) == 0
assert perto(Q(9, 10), 16 / (6 * pi), Q(7, 100)), "o furo tira d_p·d²/6 do módulo de torção"
# 30: a rotação da cardan
b_, th2 = symbols("beta theta_2", positive=True)
wc = cos(b_) / (1 - sin(b_)**2 * cos(th2)**2)
assert simplify(wc.subs(th2, 0) - 1 / cos(b_)) == 0 and simplify(wc.subs(th2, pi / 2) - cos(b_)) == 0
# 33 e 36: a₁ é uma Weibull de inclinação 1,5; metade dos rolamentos passa de 3,5 L
wb = lambda R: (log(1 / Q(R, 100)) / log(Q(10, 9)))**Q(2, 3)
a1 = {90: 1, 95: Q(62, 100), 96: Q(53, 100), 97: Q(44, 100), 98: Q(33, 100), 99: Q(21, 100)}
for R, v in a1.items(): assert perto(v, wb(R), um), ("a1", R)
assert perto(Q(35, 10), wb(50))
# 35: a rampa fica sempre a favor da segurança
for v in (0, Q(1, 4), Q(1, 2), Q(3, 4)): assert (v + 2) / Q(3) >= cbrt((1 - v**4) / (4 * (1 - v))), "rampa"
# 36: a viscosidade cai com a temperatura pela equação de Walther (os valores a 100 °C são os de um óleo de índice 95)
WT = lambda v: log(log(v + Q(7, 10), 10), 10)


def visc(vg, v100, T):
    K = Q(27315, 100); g = lambda x: log(x + K, 10)
    return float(10**(10**(WT(Q(vg)) + (WT(Q(v100)) - WT(Q(vg))) * (g(T) - g(40)) / (g(100) - g(40)))) - Q(7, 10))


v46, v100 = visc(46, Q(68, 10), 70), visc(100, Q(112, 10), 70)
assert all(0.23 < visc(g, c, 70) / g < 0.36 for g, c in ((32, Q(54, 10)), (46, Q(68, 10)), (100, Q(112, 10)), (220, 19))), "de um quarto a um terço"
assert v46 < 20 < v100, "q123"

raiz300 = cbrt(300 * Q(102, 10))
U24 = Uf(250, 50); H24 = U24 / Q(47, 100)
U27 = Uf(300, 45); H27 = U27 / Q(47, 100); u27 = umin(H27, q1a, 50, 45, 90)
U28 = Uf(300, 50)
Wt31 = Wt(60) * (1 - Q(40, 60)**4)
M31 = 30000 * 25 / (2 * tg30)
SA34, SB34 = Q(6) / Q(32, 10), Q(4) / Q(32, 10)
F35 = cbrt(Q(1000 * 100 + 216 * 600, 700)); T35 = cbrt(Q(1000 * 20 + 216 * 40, 60))
CP37 = cbrt(720)
u23, u24, u25, u26 = "23-tipos-de-uniao", "24-ajuste-forcado", "25-interferencia-e-ajuste-iso", "26-montagem-do-ajuste"
u27n, u28, u29, u30, u31 = "27-assento-conico-e-cubo-partido", "28-chavetas-e-estrias", "29-pinos", "30-acoplamentos", "31-hirth-e-unioes-em-serie"
u33, u34, u35, u36, u37, u38 = "33-capacidade-e-vida", "34-carga-equivalente", "35-carga-variavel", "36-lubrificacao-e-vida-ajustada", "37-selecao-e-verificacao", "38-montagem-do-rolamento"
contas += [
    (u23, 100 / Q(980665, 100000), 10.2, r"vale $10{,}2\ {\text{kgf}"), (u23, 300 * Q(102, 10), 3060, r"$3060\ {\text{kgf}"), (u23, raiz300, 14.5, r"é $14{,}5$"),
    (u23, 4 * raiz300, 58, r"L = 58\ \text{mm}"), (u23, Q(16, 10) * raiz300, 23, r"S = 23\ \text{mm}", um), (u23, 50 + 2 * 23, 96, r"D = 96\ \text{mm}"),
    (u24, U24, 10000, r"= 10\,000\ \text{N}"), (u24, H24, 21277, r"= 21\,277\ \text{N}"), (u24, U24 / (pi * Q(2, 10) * 50 * 60), 5.3, r"L_{\text{mín}} = 5{,}3\ \text{mm}"),
    (u25, 2 * q1a / (pi * 210000), 0.15, r"\mu = 0{,}15$", Q(2, 100)), (u25, umin(H24, q1a, 40, 50, 110), 13.4, r"u_m = 13{,}4"), (u25, Q(35, 10) * 50, 175, r"u_e = 175"),
    (u25, 34 - 25, 9, r"34 - 25 = 9$"), (u25, 43 - 25, 18, r"de $18$ a"), (u25, 43 + 16, 59, r"a $59\ \mu"),
    (u26, 59 + 50, 109, r"u_{total} = 109"), (u26, quente(109, 50), 182, r"= 182\ °\text{C}"), (u26, 20 + quente(109, 50), 202, "cerca de 202 °C"),
    (u26, Q(47, 100) * q1a / (Q(66, 100) * q2a), 1.7, r"$1{,}7$ vez"),
    (u27n, U27, 13333, r"U = 13\,333"), (u27n, H27, 28369, r"H = 28\,369"), (u27n, cone_A(H27, Q(2, 10), Q(1, 10)) / 1000, 42.6, r"= 42{,}6\ \text{kN}"),
    (u27n, u27, 15, r"u_m = 15\ \mu", um), (u27n, u27 / 1000 / Q(2, 10), 0.08, r"0{,}08\ \text{mm}", Q(6, 100)),
    (u28, U28, 12000, r"U = 12\,000"), (u28, Q(3, 2) * 45, 67.5, r"= 67{,}5\ \text{MPa}"), (u28, U28 / (4 * Q(675, 10)), 44.4, r"= 44{,}4\ \text{mm}"), (u28, U28 / (16 * 54), 13.9, r"$13{,}9\ \text{mm}$"),
    (u29, 4 * 80000 / (pi * 30 * 64), 53, r"\tau = 53\ \text{MPa}"), (u29, Q(3, 2) * 36, 54, r"1{,}5 \times 36 = 54$"), (u29, Q(6 * 80000, 8 * 900), 66.7, r"p = 66{,}7"), (u29, Q(80000, 15 * 8 * 45), 14.8, r"$14{,}8\ \text{MPa}$"), (u29, Q(3, 2) * 65, 97.5, r"$97{,}5$"),
    (u30, 2 * 1200 / (Q(12, 100) * 6 * Q(2, 10)) / 1000, 16.7, r"= 16{,}7\ \text{kN}"), (u30, Q(16667 * 10, 763), 218, r"$218\ \text{MPa}$"),
    (u31, Q(60 + 40, 4), 25, r"R = 25\ \text{mm}"), (u31, M31 / 1000, 650, r"= 650\ \text{N}\cdot\text{m}"), (u31, M31 / Wt31, 19.1, r"$19{,}1\ \text{MPa}$"),
    (u33, Q(2)**3, 8, "dura 8 vezes mais"), (u33, Q(2)**Q(10, 3), 10, "um de rolos, 10", um), (u33, (Q(325, 10) / 4)**3, 536, r"= 536$ milhões"), (u33, horas((Q(325, 10) / 4)**3, 1500), 5960, r"= 5960\ \text{h}"),
    (u33, Q(10000 * 60 * 1500, 10**6), 900, "900 milhões"), (u33, cbrt(900), 9.65, r"= 9{,}65$"), (u33, 4 * cbrt(900), 38.6, r"$38{,}6\ \text{kN}$"),
    (u34, SA34, 1.88, r"S_A = 1{,}88$"), (u34, SB34, 1.25, r"S_B = 1{,}25"), (u34, SB34 + 2, 3.25, r"1{,}25 + 2 = 3{,}25$"), (u34, (SB34 + 2) / 6, 0.54, r"= 0{,}54 > e$"), (u34, Q(4, 10) * 6 + Q(16, 10) * (SB34 + 2), 7.6, r"= 7{,}6\ \text{kN}"), (u34, SB34 / 4, 0.31, r"= 0{,}31 < e$", um),
    (u35, Q(300 * 20, 60), 100, "São 100 e 600 rotações"), (u35, Q(900 * 40, 60), 600, "São 100 e 600 rotações"), (u35, F35, 6.9, r"= 6{,}9\ \text{kN}"), (u35, T35, 7.8, r"daria $7{,}8\ \text{kN}$"), (u35, (T35 / F35 - 1) * 100, 13, "13% a mais", Q(3, 100)),
    (u36, Q(95, 100)**2 * 100, 90, r"= 90\%$"), (u36, Q(62, 100) * Q(8, 10) * 20000, 9920, r"= 9920\ \text{h}"), (u36, Q(62, 100) * Q(12, 10) * 20000, 14880, r"$14\,880\ \text{h}$"),
    (u37, Q(12000 * 60 * 1000, 10**6), 720, "720 milhões"), (u37, CP37, 8.96, r"C/P = 8{,}96$"), (u37, CP37 * Q(36, 10), 32.3, r"= 32{,}3\ \text{kN}"), (u37, CP37 * Q(36, 10) * Q(11, 10), 35.5, r"$35{,}5\ \text{kN}$"), (u37, horas((42 / Q(36, 10))**3, 1000), 26500, r"$26\,500\ \text{h}$"),
    (u38, Q(12, 10**6) * 800 * 50, 0.48, r"= 0{,}48\ \text{mm}"), (u38, 210000 * area(40) * Q(12, 10**6) * 50 / 1000, 158, r"$158\ \text{kN}$"),
]

# questões das unidades 23 a 38
Z = Q(1, 100)
H88 = Q(15, 100) * 40 * pi * 60 * 45
U89 = sqrt(Uf(150, 40)**2 + 4000**2)
H97 = Uf(200, 40) / Q(47, 100)
P98 = 4 * Q(763, 10) * 120; U98 = pi * Q(1, 10) * P98
pin104 = [68 * pi * 25 * 36 / 4 / 1000, Q(65 * 6 * 625, 6 * 1000), Q(45 * 12 * 6 * 37, 1000)]
c15 = cos(rad(15))
con110 = 50000 * Q(15, 25) * Q(47, 100) * Q(2, 100); hir110 = 50000 * Q(225, 10) / (2 * tg30) / 1000
par119 = lambda Fr, S: Q(4, 10) * Fr + Q(3, 2) * (S + 3)
S1q, S2q = Q(8, 3), Q(5, 3)
F122, n122 = [9, 5, 2], [Q(180), Q(600), Q(300)]; soma122 = sum(f**3 * w for f, w in zip(F122, n122)); m122 = soma122 / sum(n122)
L125 = Q(30000 * 60 * 400, 10**6); N125 = L125 / (Q(44, 100) * Q(12, 10))
rampa121 = cbrt(Q(8**4 - 2**4, 4 * 6))
respostas |= {
    "q85": 6 * cbrt(500 * Q(102, 10)), "q88": H88 * Q(47, 100) * Q(3, 100), "q89": U89 / Q(47, 100) / 1000, "q91": umin(30000, q1a, 50, 60, 120),
    "q94": 20 + quente(94 + 80, 80, Q(105, 10**7)), "q95": Q(12, 10**6) * 60 * 160 * 1000 - 60, "q97": cone_A(H97, Q(15, 100), Q(5, 100)) / 1000, "q98": U98 * Q(25, 1000),
    "q100": Uf(500, 60) / (4 * 65), "q101": Q(75, 100) * 8 * 2 * 19 / (3 * 20), "q103": sqrt(4 * 60000 / (pi * 32 * 48)), "q104": min(pin104, key=float),
    "q106": 2 * 800 / (Q(1, 10) * 4 * Q(15, 100)) / 1000, "q107": 1000 / c15 - 1000 * c15, "q109": 2 * 400 / Q(2, 100) * tg30 / 1000, "q110": min([con110, hir110, Q(500)], key=float),
    "q115": horas(Q(8)**Q(10, 3), 600), "q116": (Q(72, 40)**Q(1, 4) - 1) * 100, "q118": Q(56, 100) * 5 + Q(16, 10) * 2, "q119": max(par119(8, S2q), par119(5, S1q)),
    "q121": Q(2 + 16, 3), "q122": horas(55**3 / m122, 1080), "q124": horas(Q(53, 100) * Q(13, 10) * 216, 500), "q125": 12 * N125**Q(3, 10),
    "q127": Q(3, 2) * (Q(6, 10) * 9 + Q(5, 10) * 10), "q128": Q(1, 2) * Q(15, 10000) * 8000 * Q(5, 100) * 1500 * pi / 30, "q130": Q(12, 10**6) * 1200 * 40,
}
assert float(m122) > 0 and par119(5, S1q) > par119(8, S2q), "q119: o 2 é o mais solicitado"
contas += [
    ("q85", 500 * Q(102, 10), 5100, r"= 5100\ {\text{kgf}"), ("q85", cbrt(5100), 17.2, r"= 17{,}2$"), ("q85", cbrt(500), 7.9, r"= 7{,}9$"), ("q86", 2 * 35, 70, r"até $70\ \text{mm}$"),
    ("q88", H88, 50894, r"= 50\,894\ \text{N}"), ("q88", Q(47, 100) * H88, 23920, r"= 23\,920\ \text{N}"), ("q88", 1 / Q(47, 100), 2.13, "mais que o dobro"),
    ("q89", Uf(150, 40), 7500, r"= 7500\ \text{N}"), ("q89", U89, 8500, r"= 8500\ \text{N}"), ("q89", U89 / Q(47, 100), 18085, r"= 18\,085\ \text{N}"), ("q89", 7500 / Q(47, 100) / 1000, 16, r"$16\,\text{kN}$"), ("q89", (U89 / 7500 - 1) * 100, 13, "custa 13%", Q(3, 100)),
    ("q90", 87 - 30, 57, "87 − 30 = 57 µm"), ("q90", 87 + 19, 106, "106 − 0 = 106 µm"),
    ("q91", col(60, 120), 0.75, r"= 0{,}75$"), ("q91", umin(30000, q1a, 50, 60, 120) / 1000, 0.016, r"= 0{,}016\ \text{mm}"),
    ("q92", 41 - 30, 11, r"41 - 30 = 11$"), ("q92", 53 - 30, 23, r"no s6, $23$"), ("q92", 66 - 30, 36, r"66 - 30 = 36$"), ("q92", 66 + 19, 85, r"a maior é $85$"), ("q92", 122 + 19, 141, r"a maior, $141$"), ("q92", Q(22, 10) * 60, 132, r"u_e = 132"), ("q93", 85 + 60, 145, r"$145\ \mu"),
    ("q94", 94 + 80, 174, r"= 174\ \mu"), ("q94", quente(174, 80, Q(105, 10**7)), 207, r"= 207\ °\text{C}"), ("q94", 20 + quente(94, 80, Q(105, 10**7)), 132, r"$132\ °\text{C}$"), ("q95", Q(12, 10**6) * 60 * 160, 0.1152, r"= 0{,}1152\ \text{mm}"),
    ("q97", Uf(200, 40), 10000, r"= 10\,000\ \text{N}"), ("q97", H97, 21277, r"= 21\,277\ \text{N}"), ("q97", cone_A(H97, Q(15, 100), Q(1, 10)) / 1000, 35.5, r"$35{,}5\ \text{kN}$"),
    ("q98", P98 / 1000, 36.6, r"= 36{,}6\ \text{kN}"), ("q98", U98 / 1000, 11.5, r"= 11{,}5\ \text{kN}"), ("q98", P98 / (50 * 40), 18, r"= 18\ \text{mm}", Q(2, 100)),
    ("q100", Uf(500, 60), 16667, r"= 16\,667\ \text{N}"), ("q100", Uf(500, 60) / (4 * 88), 47, r"$47\ \text{mm}$", Z), ("q101", 3 * 20, 60, r"3 \times 20 = 60$"), ("q101", Q(75, 100) * 8 * 2 * 19, 228, r"= 228$"),
    ("q103", Q(8, 32), 0.25, r"$0{,}25$ do eixo"), ("q104", pin104[0], 48.1, r"= 48{,}1\ \text{N}"), ("q104", pin104[1], 40.6, r"= 40{,}6\ \text{N}"), ("q104", pin104[2], 119.9, r"= 119{,}9\ \text{N}"),
    ("q106", 2 * 800 / (Q(1, 10) * 4 * Q(15, 100)), 26667, r"= 26\,667\ \text{N}"), ("q107", 1000 / c15, 1035, r"= 1035\ \text{rpm}"), ("q107", 1000 * c15, 966, r"= 966\ \text{rpm}"), ("q107", (1 / c15 - c15) * 100, 7, "perto de 7%", Z), ("q107", (2 / sqrt(3) - sqrt(3) / 2) * 100, 28.9, "passaria de 28%"),
    ("q108", tg30, 0.58, r"= 0{,}58$"), ("q109", Q(80, 4), 20, r"= 20\ \text{mm}$"), ("q109", 400 / Q(2, 100) / 1000, 20, r"= 20\ \text{kN}"),
    ("q110", 50 * Q(15, 25), 30, r"= 30\ \text{kN}"), ("q110", 30 * Q(47, 100), 14.1, r"= 14{,}1\ \text{kN}"), ("q110", Q(90, 4), 22.5, r"R = 22{,}5"), ("q110", hir110, 974, r"= 974\ \text{N}"),
    ("q115", Q(8)**Q(10, 3), 1024, r"= 1024$ milhões"), ("q115", Q(8)**3 / Q(8)**Q(10, 3), 0.5, "daria a metade"), ("q116", Q(72, 40), 1.8, r"= 1{,}8$"), ("q116", Q(72, 40)**Q(1, 4), 1.158, r"x = 1{,}158$"), ("q116", (cbrt(Q(72, 40)) - 1) * 100, 21.6, "daria 21,6%"),
    ("q118", Q(2, 5), 0.4, r"= 0{,}4$"), ("q118", Q(6, 5)**3, 1.73, r"= 1{,}73$ vez"),
    ("q119", S1q, 2.67, r"= 2{,}67$"), ("q119", S2q, 1.67, r"S_2 = 1{,}67"), ("q119", S2q + 3, 4.67, r"= 4{,}67 >"), ("q119", par119(8, S2q), 10.2, r"= 10{,}2\ \text{kN}"), ("q119", S1q + 3, 5.67, r"= 5{,}67 >"), ("q119", par119(5, S1q), 10.5, r"= 10{,}5\ \text{kN}"),
    ("q121", rampa121, 5.5, r"$5{,}5\ \text{kN}$", Z), ("q121", (6 / rampa121 - 1) * 100, 8, "erra 8%", Q(4, 100)),
    ("q122", sum(n122), 1080, r"$1080$ ao todo"), ("q122", m122, 193, r"= 193$"), ("q122", cbrt(m122), 5.78, r"F_m = 5{,}78"), ("q122", 55**3 / m122, 861, r"= 861$ milhões"), ("q122", horas(55**3 / m122, 1080), 13300, r"= 13\,300\ \text{h}"), ("q122", Q(180, 1080) * 100, 17, "17% das voltas", Q(2, 100)), ("q122", 9**3 * 180 / soma122 * 100, 63, "63% do dano"),
    ("q123", v46, 15, r"$15\ \text{mm}^2", Q(2, 100)), ("q123", v100, 27, r"ainda tem $27$", Q(2, 100)),
    ("q124", Q(53, 100) * Q(13, 10) * 216, 148.8, r"= 148{,}8$ milhões"), ("q124", horas(216, 500), 7200, r"$7200\ \text{h}$"), ("q125", L125, 720, r"= 720$ milhões"), ("q125", N125, 1364, r"= 1364$ milhões"), ("q125", N125**Q(3, 10), 8.72, r"= 8{,}72$"), ("q125", 12 * L125**Q(3, 10), 86, r"$86\ \text{kN}$", Z),
    ("q126", cbrt(1 / Q(7, 10)), 1.13, r"= 1{,}13$ vez"), ("q127", Q(6, 10) * 9 + Q(5, 10) * 10, 10.4, r"= 10{,}4\ \text{kN}"), ("q128", Q(1, 2) * Q(15, 10000) * 8000 * Q(5, 100), 0.30, r"= 0{,}30\ \text{N}"), ("q130", Q(12, 10**6) * 1200 * 40, 0.58, r"= 0{,}58\ \text{mm}", Z),
]
assert 42 / Q(325, 10) > Q(113, 100) and Q(325, 10) / 17 > Q(113, 100) and Q(64, 42) > Q(113, 100), "q126: cada passo de série passa de 1,13"

# lista da P2
U132 = Uf(800, 70); H132 = U132 / Q(47, 100); af = Q(105, 10**7)
A133 = 225 * Q(280); H133 = A133 * Q(15, 25); R133 = Q(96, 4); Wt133 = Wt(60) * (1 - Q(36, 60)**4)
Mcone, Mhir_a, Mhir_t = H133 * Q(47, 100) * Q(25, 1000), A133 * R133 / (2 * tg30) / 1000, Q(185, 10) * Wt133 / 1000
furo = lambda di, v, V: (1 - (Q(di) / v)**2) / (1 - (Q(di) / V)**2)
Hm133 = Hu(37, q2a, 45, 45, 90); Hp133 = Hm133 * furo(18, 45, 90); Mpol = Hp133 * Q(66, 100) * Q(225, 10000)
assert Mpol < Mcone < Mhir_t < Mhir_a and Mcone < Mpol * Q(60, 45), "q133: a polia manda; com 60 mm, o cone"
n134, F134 = [Q(100), Q(405), Q(360)], [9, 5, 2]
m134 = cbrt(sum(f**3 * w for f, w in zip(F134, n134)) / 865); r134, x134 = m134 * Q(11, 10), m134 * Q(44, 100)
L134 = Q(10000 * 60 * 865, 10**6); CP134 = cbrt(L134 / Q(62, 100))
Pr = lambda Y: Q(56, 100) * r134 + Y * x134
v134 = lambda C, Y: Q(62, 100) * Q(12, 10) * (C / Pr(Y))**3
assert horas(v134(62, Q(165, 100)), 865) < 10000 < horas(v134(87, Q(18, 10)), 865), "q134: o II não passa, o III passa"
assert all(Q(f) * Q(4, 10) == x for f, x in zip(F134, (Q(36, 10), 2, Q(8, 10)))), "q134: a axial é 0,4 da radial em todo trecho"
FA5, FB5, K5 = Q(144, 10), Q(108, 10), Q(48, 10); SA5, SB5 = FA5 / 3, FB5 / 3
P5 = Q(4, 10) * FA5 + Q(3, 2) * (SB5 + K5); L5 = Q(53, 100) * Q(13, 10) * (180 / P5)**Q(10, 3); h5 = horas(L5, 500); x5 = (h5 / 30000)**Q(3, 13)
q136 = Q(35, 10) * 60 * Q(675, 10)
H137 = Hu(37, q2a, 30, 30, 60)
n140 = 2 * 1500 / (Q(14, 100) * Q(2, 10) * Q(763, 10) * 180)
respostas |= {"q136": Q(3, 2) * q136 * Q(225, 10000), "q137": H137 * Q(66, 100) * Q(15, 1000), "q139": (1 - furo(6, 10, 20)) * 100, "q140": int(n140) + 1, "q142": 100 * Q(9, 10)**Q(1, 4)}
contas += [
    ("q132", U132, 22857, r"= 22\,857\ \text{N}"), ("q132", H132, 48632, r"= 48\,632\ \text{N}"), ("q132", U132 / (pi * Q(15, 100) * 70 * 40), 17.3, r"= 17{,}3\ \text{mm}"), ("q132", umin(H132, q1f, 70, 70, 140, 1) / 1000, 0.0376, r"= 0{,}0376\ \text{mm}"),
    ("q132", Q(22, 10) * 70, 154, r"= 154\ \mu"), ("q132", 59 - 30, 29, r"= 29\ \mu"), ("q132", 75 - 30, 45, r"75 - 30 = 45$"), ("q132", 102 - 30, 72, r"de $72$ a $121$"), ("q132", 94 + 70, 164, r"$164\ \mu"), ("q132", quente(164, 70, af), 223, r"= 223\ °"), ("q132", 20 + quente(164, 70, af), 243, "vai a 243 °C"),
    ("q132", 121 + 70, 191, r"$191\ \mu"), ("q132", 20 + quente(191, 70, af), 280, "280 °C"), ("q132", Q(47, 100) * Hu(45, q1f, 70, 70, 140, 1), 27389, r"= 27\,389\ \text{N}"), ("q132", Q(47, 100) * Hu(45, q1f, 70, 70, 140, 1) * Q(35, 1000), 959, r"$959\ \text{N}"), ("q132", Q(959, 800) * 100 - 100, 20, "20% acima", Z),
    ("q133", A133 / 1000, 63, r"= 63\ \text{kN}"), ("q133", H133 / 1000, 37.8, r"= 37{,}8\ \text{kN}"), ("q133", H133 * Q(47, 100) / 1000, 17.8, r"= 17{,}8\ \text{kN}"), ("q133", Mcone, 444, r"= 444\ \text{N}"), ("q133", R133, 24, r"R = 24\ \text{mm}"), ("q133", Mhir_a, 1309, r"= 1309\ \text{N}"), ("q133", Wt133, 36915, r"= 36\,915\ \text{mm}^3"), ("q133", Mhir_t, 683, r"= 683\ \text{N}"),
    ("q133", 45 - 8, 37, r"45 - 8 = 37\ \mu"), ("q133", Hm133, 26224, r"= 26\,224\ \text{N}"), ("q133", furo(18, 45, 90), 0.875, r"= 0{,}875$"), ("q133", Hp133, 22946, r"H = 22\,946\ \text{N}"), ("q133", Q(66, 100) * Hp133, 15144, r"= 15\,144\ \text{N}"), ("q133", Mpol, 341, r"M_t = 341\ \text{N}"), ("q133", Mpol * Q(60, 45), 454, r"= 454\ \text{N}"),
    ("q134", sum(n134), 865, r"$865\ \text{rpm}$"), ("q134", m134**3, 146, r"/865 = 146$"), ("q134", m134, 5.27, r"F_m = 5{,}27"), ("q134", r134, 5.79, r"F_r = 5{,}79"), ("q134", x134, 2.32, r"F_a = 2{,}32"), ("q134", L134, 519, r"= 519$ milhões"), ("q134", L134 / Q(62, 100), 837, r"= 837$"), ("q134", CP134, 9.42, r"= 9{,}42$"),
    ("q134", r134 * CP134, 54.6, r"= 54{,}6\ \text{kN}"), ("q134", Q(11, 10) * r134 * CP134, 60.1, r"$60{,}1$"), ("q134", Pr(Q(165, 100)), 7.07, r"= 7{,}07\ \text{kN}"), ("q134", v134(62, Q(165, 100)), 502, r"= 502$ milhões"), ("q134", horas(v134(62, Q(165, 100)), 865), 9670, r"$9670\ \text{h}$"),
    ("q134", (1 - horas(v134(62, Q(165, 100)), 865) / 10000) * 100, 3, "faltam 3%", Q(9, 100)), ("q134", Pr(Q(18, 10)), 7.42, r"P = 7{,}42"), ("q134", v134(87, Q(18, 10)), 1200, r"$1200$ milhões"), ("q134", horas(v134(87, Q(18, 10)), 865), 23100, r"$23\,100\ \text{h}$"), ("q134", Q(12, 10) * 10000 / horas(v134(62, Q(165, 100)), 865), 1.24, r"a_{23} \ge 1{,}24$"),
    ("q134", Q(6, 10) * Q(99, 10) + Q(5, 10) * Q(396, 100), 7.9, r"= 7{,}9$", um), ("q134", Q(3, 2) * Q(99, 10), 14.9, r"= 14{,}9\ \text{kN}"),
    ("q135", SA5, 4.8, r"= 4{,}8$ e $S_B"), ("q135", SB5, 3.6, r"S_B = 3{,}6"), ("q135", SB5 + K5, 8.4, r"S_B + K_a = 8{,}4"), ("q135", (SB5 + K5) / FA5, 0.58, r"= 0{,}58 > e$", um), ("q135", P5, 18.36, r"= 18{,}36\ \text{kN}"), ("q135", SB5 / FB5, 0.33, r"= 0{,}33 < e$", Q(2, 100)), ("q135", L5, 1390, r"= 1390$ milhões"), ("q135", h5, 46300, r"= 46\,300\ \text{h}"),
    ("q135", h5 / 30000, 1.544, r"= 1{,}544$"), ("q135", x5, 1.105, r"x = 1{,}105$"), ("q135", (x5 - 1) * 100, 10.5, "10,5%", um), ("q135", 500 * x5, 553, r"$553\ \text{rpm}$"),
    ("q136", q136, 14175, r"= 14\,175\ \text{N}"), ("q136", q136 * Q(225, 10000), 319, r"$319\ \text{N}"), ("q137", 64 - 21, 43, r"64 - 21 = 43"), ("q137", H137, 17482, r"= 17\,482\ \text{N}"), ("q137", H137 * Q(66, 100), 11538, r"= 11\,538\ \text{N}"), ("q137", Hu(77 - 6, q2a, 30, 30, 60) / 1000, 33.5, r"$33{,}5\ \text{kN}$"),
    ("q139", furo(6, 10, 20), 0.703, r"= 0{,}703$"), ("q139", Q(6, 10)**4 * 100, 13, r"= 13\%$", Q(4, 100)), ("q140", Q(763, 10) * 180 / 1000, 13.7, r"= 13{,}7\ \text{kN}"), ("q140", n140, 7.8, r"= 7{,}8$"), ("q141", Q(12, 10**6) * 900 * 40, 0.43, r"= 0{,}43\ \text{mm}", Z), ("q142", Q(9, 10)**Q(1, 4), 0.974, r"= 0{,}974$"), ("q142", Q(9, 10)**4 * 100, 66, "só 66%", Z),
]
FORMULAS_RESUMO["p2"] = [r"U = \dfrac{2M_t}{d}", r"H = \mu\,p\,\pi\,d\,L", r"L_{\text{mín}} = \dfrac{U}{\pi\,\mu\,d\,p_{adm}}", r"u_m = \dfrac{H}{q_1\,L\left[1 - \left(\frac{d}{D}\right)^e\right]}", r"\dfrac{1 - (d_i/d)^2}{1 - (d_i/D)^2}",
                         r"u_e = 3{,}5\,d/1000", r"\Delta T = \dfrac{u_{\text{máx},aj} + d/1000}{\alpha\,d}", r"A = H\,\dfrac{\mu + \operatorname{tg}\alpha}{\mu}", r"P_s = \dfrac{U}{\pi\,\mu}", r"L_{\text{mín}} = \dfrac{2M_t}{(h - t_1)\,d\,p_{adm}\,i}",
                         r"M_t = 0{,}75\,i\,h\,r_m\,L\,p_{adm}", r"\tau = \dfrac{4M_t}{\pi\,d\,d_p^2}", r"p = \dfrac{6M_t}{d_p\,d^2}", r"p = \dfrac{M_t}{S\,d_p\,(d + S)}", r"P = \dfrac{2M_t}{D_k\,n\,\mu}", r"P_a = 2\,\dfrac{M_t}{R}\operatorname{tg}30°",
                         r"L_{na} = a_1\,a_{23}\left(\dfrac{C}{P}\right)^p", r"L_h = \dfrac{10^6\,L}{60\,n}", r"P = X\,F_r + Y\,F_a", r"S = \dfrac{0{,}5\,F_r}{Y}", r"F_m = \sqrt[3]{\dfrac{\sum F_i^3\,u_i}{\sum u_i}}", r"F_m = \dfrac{F_{\text{mín}} + 2F_{\text{máx}}}{3}",
                         r"x = \left(\dfrac{L_h}{L_{h,ped}}\right)^{1/(p+1)}", r"P_0 = X_0F_r + Y_0F_a", r"\Delta L = \alpha\,L\,\Delta T"]


# Mancal radial hidrodinâmico pela equação de Reynolds
import math


def reynolds(hr, bd, n=72, m=10, voltas=400):
    """Pressão P[i][j] = p·psi²/(6·eta·omega) da película mínima relativa hr = h0/c e da largura relativa b/d; i é o ângulo a partir da
    folga maior, no sentido do giro, e j vai do meio da largura à borda. Diferenças finitas, com pressão nunca negativa (o óleo não puxa)."""
    ep, dt, k = 1 - hr, 2 * math.pi / n, (m / bd)**2
    H = lambda i: 1 + ep * math.cos(i * dt)
    a = [H(i + .5)**3 / dt**2 for i in range(n)]
    c = [k * H(i)**3 for i in range(n)]
    P = [[0.0] * (m + 1) for _ in range(n)]
    for _ in range(voltas):
        maior = 0
        for i in range(n):
            q, qa, qd, soma = P[i], P[i - 1], P[(i + 1) % n], a[i] + a[i - 1] + 2 * c[i]
            for j in range(m):
                v = (a[i] * qd[j] + a[i - 1] * qa[j] + c[i] * (q[j + 1] + q[abs(j - 1)]) + ep * math.sin(i * dt)) / soma
                v = max(0.0, q[j] + 1.75 * (v - q[j])); maior = max(maior, abs(v - q[j])); q[j] = v
        if maior < 1e-6 * max(map(max, P)): break
    return P


def mancal(hr, bd, **malha):
    """eta·omega/(p·psi²), mu/psi, o ângulo entre a carga e a película mínima, em graus, e p_máx/p"""
    P = reynolds(hr, bd, **malha); ep, n, m = 1 - hr, len(P), len(P[0]) - 1
    som = [(l[0] / 2 + sum(l[1:m])) / m * 2 * math.pi / n for l in P]
    X, Y = (sum(s * f(2 * math.pi * i / n) for i, s in enumerate(som)) for f in (math.cos, math.sin))
    W = math.hypot(X, Y); N = 1 / (3 * W)
    return N, N * math.pi / math.sqrt(1 - ep * ep) + ep / 2 * Y / W, math.degrees(math.atan2(Y, -X)), 2 * max(map(max, P)) / W


# ------------------------------------------------------------------------------------------------------------------
# Parte extra · Mancais de deslizamento e especiais
# ------------------------------------------------------------------------------------------------------------------
# o cálculo do mancal bate com a tabela de Raimondi e Boyd (1958): S = N/2π, f·r/c e o ângulo da película mínima
for bd, ec, S_, f_, fi_ in ((1, .4, .264, 5.79, 63.10), (1, .8, .0446, 1.70, 36.24), (1, .9, .0188, 1.05, 26.45), (.5, .6, .319, 8.10, 48.14), (.5, .8, .0923, 3.26, 33.31), (.5, .9, .0313, 1.60, 23.66)):
    N_, m_, a_, _ = mancal(1 - ec, bd)
    assert abs(N_ / (2 * math.pi) / S_ - 1) < .025 and abs(m_ / f_ - 1) < .02 and abs(a_ - fi_) < 2.5, ("mancal", bd, ec, N_, m_, a_)
grosso, fino = mancal(.25, .8), mancal(.25, .8, n=144, m=20, voltas=2000)
assert abs(grosso[0] / fino[0] - 1) < .01 and abs(grosso[1] / fino[1] - 1) < .01, "a malha não muda o resultado"
assert 2.8 < grosso[3] < 3.3, "a pressão máxima, perto de três vezes a média"
assert mancal(.25, 1.2)[0] < mancal(.25, .8)[0] < mancal(.25, .4)[0], "o mancal largo aceita óleo mais fino"
# 39: Petroff, a partir da tensão no óleo. 41: a temperatura. 42: pv e o apoio hidrostático
eta_, om_, psi_, Fc_, bb_, al_, Rb, rb, pb = symbols("eta omega_c psi F_c b_b alpha_c R_b r_b p_b", positive=True)
pmed, vel, folga = Fc_ / (bb_ * d), om_ * d / 2, psi_ * d / 2
assert simplify(eta_ * vel / folga * pi * d * bb_ / Fc_ - pi * eta_ * om_ / (pmed * psi_)) == 0, "Petroff"
Ta_, mu_ = symbols("T_a mu_c", positive=True)
assert simplify(mu_ * Fc_ * vel / (al_ * bb_ * d) - mu_ * pmed * vel / al_) == 0, "aquecimento"
nn = symbols("n_c", positive=True)
assert simplify(pmed * pi * d * nn - pi * Fc_ * nn / bb_) == 0, "pv não depende do diâmetro"
raio = symbols("rho_c", positive=True)
apoio = pi * rb**2 * pb + integrate(pb * log(Rb / raio) / log(Rb / rb) * 2 * pi * raio, (raio, rb, Rb))
assert simplify(apoio - pi * pb * (Rb**2 - rb**2) / (2 * log(Rb / rb))) == 0, "apoio hidrostático"
assert 300 < 0.009 / 1.8e-5 < 1000, "o ar é centenas de vezes menos viscoso que o óleo"
assert diff(1 / raio**2, raio).subs(raio, 1) < 0, "a força do ímã cai com a folga: instável"

W41 = lambda n: float(n) * math.pi / 30                          # rad/s
V41 = {22: Q(43, 10), 32: Q(54, 10), 46: Q(68, 10), 68: Q(87, 10)}                 # viscosidade a 100 °C, índice perto de 95
nu41 = lambda vg, T: visc(vg, V41[vg], T)


def trabalho(vg, Tar, dd, bb, n, Fc, psi, alfa=430, rho=870):
    """temperatura em que o calor gerado empata com o retirado, o calor e h0/c, com um óleo VG"""
    tab = [(h, *mancal(h, bb / dd)[:2]) for h in (.12, .16, .2, .24, .28, .32, .36, .42, .5, .6)]
    p, w = Fc / (dd * bb) * 1e6, W41(n)

    def estado(T):
        x = math.log(nu41(vg, T) * rho / 1e6 * w / (p * psi**2))
        for (h0, a0, b0), (h1, a1_, b1_) in zip(tab, tab[1:]):
            if x <= math.log(a1_) or h1 == tab[-1][0]:
                u = (x - math.log(a0)) / (math.log(a1_) - math.log(a0))
                return b0 * (b1_ / b0)**u * psi * Fc * w * dd / 2000, h0 + u * (h1 - h0)
    lo, hi = Tar + 5, 120
    for _ in range(25):
        T = (lo + hi) / 2; lo, hi = (T, hi) if estado(T)[0] > alfa * bb * dd / 1e6 * (T - Tar) else (lo, T)
    return lo, *estado(lo)


p40, w40, psi40 = 10000 / (80 * 100), W41(900), .0012
N40, m40 = mancal(.25, .8)[:2]
eta40 = .47 * p40 * 1e6 * psi40**2 / w40
T41 = 25 + .003 * p40 * 1e6 * (w40 * .05) / 430
verao, inverno = trabalho(32, 40, 100, 80, 900, 10000, .0012), trabalho(32, 25, 100, 80, 900, 10000, .0012)
vento = trabalho(46, 30, 120, 96, 600, 15000, .001)
assert trabalho(22, 25, 100, 80, 900, 10000, .0012)[2] * 60 < 15 < inverno[2] * 60, "o VG 22 fica curto e o VG 32 serve"
p59, w59 = 15000 / (120 * 96), W41(600)
N59, m59 = mancal(.3, .8)[:2]
eta59 = N59 * p59 * 1e6 * 1e-6 / w59
T59 = 30 + .003 * p59 * 1e6 * (w59 * .06) / 430
N01 = mancal(.1, .8)[0]
eq59, ef59 = nu41(46, T59) * 870e-6, nu41(46, 30) * 870e-6
v44 = math.pi * .08 * 15; t44 = .03 * v44 / 50e-6; f44 = t44 * math.pi * .08 * .1
N48 = mancal(.3, .4)[0]; eta48 = N48 * 1.25e6 * .0015**2 / W41(1200)
f53 = lambda P_, R_, r_: math.pi * P_ * (R_**2 - r_**2) / (2 * math.log(R_ / r_))
b56 = math.pi * 400 * 20 / 1.76e6
u39, u40, u41, u42 = "39-atrito-e-viscosidade", "40-mancal-hidrodinamico", "41-projeto-do-mancal", "42-mancais-especiais"
dois = Q(2, 100)
contas += [
    (u39, 10 * 870e-6, .0087, "são $0{,}0087$ Pa·s"), (u39, p40, 1.25, r"p = 1{,}25\ \text{MPa}"), (u39, w40, 94.2, r"\omega = 94{,}2"), (u39, math.pi * .009 * w40 / (p40 * 1e6 * psi40), .0018, r"\mu = 0{,}0018", dois),
    (u40, psi40 * 50000, 60, r"c = 60\ \mu"), (u40, 3 * 5, 15, r"h_0 = 15\ \mu"), (u40, 15 / 60, .25, r"h_0/c = 0{,}25"), (u40, N40, .47, "dão $0{,}47$ e", dois), (u40, m40, 2.5, "e $2{,}5$", dois), (u40, eta40, .009, "= 0{,}009$ Pa·s"), (u40, 2.5 * psi40, .003, "= 0{,}003$"),
    (u41, w40 * .05, 4.71, r"$4{,}71\ \text{m/s}$"), (u41, T41, 66, "T = 25 + 41 = 66$ °C"), (u41, T41 - 25, 41, "25 + 41"), (u41, .009 / 870e-6, 10.3, "ou 10,3 mm²/s"), (u41, nu41(22, 66), 9.4, "VG 22 tem 9,4"), (u41, nu41(32, 66), 12.6, "VG 32 tem 12,6"), (u41, inverno[0], 69, "em 69 °C"),
    (u42, 2 * 40000 * math.log(2) / (math.pi * 7500), 2.35, r"= 2{,}35\ \text{MPa}"),
    ("q144", v44, 3.77, r"= 3{,}77\ \text{m/s}"), ("q144", t44, 2262, r"= 2262\ \text{Pa}"), ("q144", f44, 56.8, r"$56{,}8\ \text{N}$"),
    ("q147", .0015 * 40000, 60, r"ou $60\ \mu"), ("q147", 60 - 42, 18, "= 60 - 42 = 18"), ("q147", .0015 * 80000, 120, r"$120\ \mu"),
    ("q148", 3200 / (80 * 32), 1.25, r"= 1{,}25\ \text{MPa}"), ("q148", W41(1200), 125.7, r"\omega = 125{,}7"), ("q148", N48, 1.65, "perto de $1{,}65$"), ("q148", eta48, .0369, "= 0{,}0369$"), ("q148", N48 / mancal(.3, .8)[0], 2.64, "", Q(1, 100)),
    ("q149", 15000 / 12000, 1.25, r"= 1{,}25\ \text{MPa}"), ("q149", math.pi * .12 * 10, 3.77, r"= 3{,}77\ \text{m/s}"), ("q149", .0035 * 1.25e6 * math.pi * 1.2 / 350, 47, "= 47$ °C"),
    ("q150", 3200 - 500, 2700, r"= 2700\ \text{W}"), ("q150", 2700 / (1.7 * 15), 105.9, r"= 105{,}9\ \text{cm}"), ("q150", 3200 / (1.7 * 15) * .06, 7.5, "acha $7{,}5$"),
    ("q151", inverno[1], 151, "de $151$"), ("q151", verao[1], 129, r"para $129\ \text{W}$"), ("q151", verao[0], 78, "perto de 78 °C", Q(1, 100)), ("q151", verao[0] - inverno[0], 9, "só 9 °C", Q(4, 100)), ("q151", inverno[2], .27, "de $0{,}27$", dois), ("q151", verao[2], .23, "para $0{,}23$", dois),
    ("q153", 4 / 2, 2, r"$2\ \text{MPa}$"), ("q153", f53(2, 150, 90), 88560, r"= 88\,560\ \text{N}"), ("q153", math.pi * 90**2 * 2 / 1000, 50.9, r"= 50{,}9\ \text{kN}"),
    ("q154", (.6 / .4)**2, 2.25, "= 2{,}25$ vezes"),
    ("q155", .00125 * 40, .05, r"= 0{,}050\ \text{mm}"), ("q155", 5 / 50, .1, "h_0/c = 0{,}10"), ("q155", N01, .135, "perto de $0{,}135$"), ("q155", N01 * 1e6 * .00125**2 / .012, 17.6, r"= 17{,}6\ \text{rad/s}"),
    ("q156", b56, .0143, r"= 0{,}0143\ \text{m}"), ("q156", 400 / (20 * 14.3), 1.40, r"p = 1{,}40\ \text{MPa}"), ("q156", math.pi * .02 * 20, 1.26, r"v = 1{,}26\ \text{m/s}"),
    ("q158", 64 / 80, .8, "= 0{,}8$ vira duas"), ("q158", mancal(.25, .4)[0], 1.17, "vale $1{,}17$"), ("q158", N40, .47, "$0{,}47$ com $0{,}8$", dois), ("q158", mancal(.25, 1.2)[0], .33, "$0{,}33$ com $1{,}2$", dois), ("q158", 1.17 / .47, 2.5, "$2{,}5$ vezes", dois),
    ("q159", 96 / 120, .8, "b/d = 0{,}8$"), ("q159", p59, 1.30, r"= 1{,}30\ \text{MPa}"), ("q159", .001 * 60000, 60, r"c = 60\ \mu"), ("q159", 3 * 6, 18, r"= 18\ \mu"), ("q159", 18 / 60, .30, "h_0/c = 0{,}30"), ("q159", N59, .63, "dá $0{,}63$", Q(1, 100)), ("q159", mancal(.2, .8)[1], 2.0, "$2{,}0$, $3{,}0$ e", Q(15, 1000)), ("q159", m59, 3.0, "= 3{,}0$"), ("q159", mancal(.4, .8)[1], 4.2, "$4{,}2$ para"),
    ("q159", w59, 62.8, r"\omega = 62{,}8"), ("q159", eta59, .013, "= 0{,}013$ Pa·s"), ("q159", m59 * .001, .003, r"\mu = 0{,}003$"), ("q159", w59 * .06, 3.77, r"$3{,}77\ \text{m/s}$"), ("q159", T59, 64, "= 64$ °C"), ("q159", eta59 / 870e-6, 15, "= 15$ mm²/s", Q(1, 100)),
    *[("q159", nu41(vg, T59), v, t) for vg, v, t in ((32, 13.3, "13,3 mm²/s"), (46, 17.9, "17,9"), (68, 24.6, "24,6"))], ("q159", nu41(46, 30), 75, "tem 75", Q(1, 100)),
    ("q159", vento[0], 67, "em 67 °C", Q(1, 100)), ("q159", vento[2] * 60, 19, r"$19\ \mu", Q(15, 1000)), ("q159", 6 / 60, .1, "h_0/c = 0{,}10"), ("q159", N01, .135, "dá $0{,}135$"), ("q159", eq59, .0156, "= 0{,}0156$ Pa·s"),
    ("q159", N01 * p59 * 1e6 * 1e-6 / eq59, 11.3, r"= 11{,}3\ \text{rad/s}"), ("q159", N01 * p59 / eq59 * 30 / math.pi, 108, r"$108\ \text{rpm}$"), ("q159", ef59, .065, "$0{,}065$ Pa·s", Q(1, 100)), ("q159", N01 * p59 / ef59 * 30 / math.pi, 26, r"$26\ \text{rpm}$", Q(15, 1000)),
]
respostas.update({"q144": f44 * v44, "q147": 18, "q148": eta48 * 1000, "q149": 30 + .0035 * 1.25e6 * math.pi * 1.2 / 350, "q150": 2700 / (1.7 * 15) * .06, "q153": f53(2, 150, 90) / 1000,
                  "q155": N01 * 1e6 * .00125**2 / .012 * 30 / math.pi, "q156": b56 * 1000, "q158": mancal(.25, .4)[0] / N40})
FORMULAS_RESUMO["extra"] = [r"\tau = \eta\,\dfrac{v}{h}", r"\mu = \dfrac{\pi\,\eta\,\omega}{p\,\psi}", r"c = \dfrac{\psi\,d}{2}", r"T = T_{ar} + \dfrac{\mu\,p\,v}{\alpha}", r"q = \dfrac{P_{at}}{\rho\,c_p\,\Delta T}", r"p\,v = \dfrac{\pi\,F\,n}{b}", r"F = \dfrac{\pi\,p_b\,(R^2 - r^2)}{2\ln(R/r)}"]


# ------------------------------------------------------------------------------------------------------------------
# Conferência: as fórmulas dos resumos e cada conta escrita estão no texto, e toda numérica tem a resposta calculada
# ------------------------------------------------------------------------------------------------------------------
for bloco, formulas in FORMULAS_RESUMO.items():
    texto = (AQUI / "blocos" / f"{bloco}.md").read_text(encoding="utf-8")
    for formula in formulas:
        assert formula in texto, f"resumo {bloco}: falta a fórmula '{formula}'"


def texto_de(onde):
    """o texto da questão ou da unidade; o grupo {N·m} e o espaço fixo, que só impedem a quebra de linha, saem da comparação"""
    return texto_cru(onde).replace("\u00a0", " ").replace(r"{\text{N}\cdot\text{m}}", r"\text{N}\cdot\text{m}")


def texto_cru(onde):
    if onde in QUESTOES:
        q = QUESTOES[onde]
        return "\n".join([q["enunciado"], q["resolucao"], *q.get("criterios", []), *q.get("alternativas", [])])
    return (AQUI / "unidades" / f"{onde}.md").read_text(encoding="utf-8")


for onde, calculado, escrito, trecho, *rel in contas:           # rel: tolerância maior para um valor de um ou dois algarismos
    assert perto(escrito, calculado, *rel), (onde, escrito, float(calculado))
    assert trecho in texto_de(onde), f"{onde}: o texto não tem '{trecho}'"

numericas = {i for i, q in QUESTOES.items() if q["tipo"] == "numero"}
assert numericas == set(respostas), f"numéricas sem conta: {sorted(numericas - set(respostas))}; contas sem questão: {sorted(set(respostas) - numericas)}"
for i in numericas:
    assert perto(QUESTOES[i]["resposta"]["valor"], respostas[i]), (i, QUESTOES[i]["resposta"]["valor"], float(respostas[i]))
discursivas = {i for i, q in QUESTOES.items() if q["tipo"] == "discursiva"}
sem_conta = discursivas - {onde for onde, *_ in contas}
assert not sem_conta, f"discursivas sem conta no SymPy: {sem_conta}"

print(f"SEM0241: {len(contas)} contas escritas, {len(respostas)} respostas numéricas e {len(discursivas)} discursivas conferidas no SymPy.")
