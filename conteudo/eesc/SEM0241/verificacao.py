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
    ("q80", Kf80 / Q(19, 10), 101.8, r"= 101{,}8\ \text{MPa}"), ("q80", d80, 26.5, r"= 26{,}5\ \text{mm}"),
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
# Conferência: as fórmulas dos resumos e cada conta escrita estão no texto, e toda numérica tem a resposta calculada
# ------------------------------------------------------------------------------------------------------------------
for bloco, formulas in FORMULAS_RESUMO.items():
    texto = (AQUI / "blocos" / f"{bloco}.md").read_text(encoding="utf-8")
    for formula in formulas:
        assert formula in texto, f"resumo {bloco}: falta a fórmula '{formula}'"


def texto_de(onde):
    """o texto da questão ou da unidade; o grupo {N·m}, que só impede a quebra de linha, sai da comparação"""
    return texto_cru(onde).replace(r"{\text{N}\cdot\text{m}}", r"\text{N}\cdot\text{m}")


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
