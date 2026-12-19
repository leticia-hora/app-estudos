"""Verificação do pacote SEM0172 no SymPy: as fórmulas das unidades, os exemplos dos textos, as respostas
numéricas e as contas das resoluções-modelo das questões discursivas. A validação (ferramentas/validar.py) roda
este arquivo em todo PR; o formato do pacote é conferido à parte, pelo ferramentas/pacote.py.
Uso: python3 verificacao.py (de dentro da pasta do pacote)
"""
import json
from pathlib import Path
from sympy import (Abs, Function, I as sym_I, Matrix, Rational as Q, atan, cos, diff, dsolve, E, Eq, exp, expand, eye,
                   integrate, log, pi, simplify, sin, solve, sqrt, symbols)

AQUI = Path(__file__).resolve().parent
g = Q(981, 100)
rpm = 2 * pi / 60             # de rpm para rad/s

QUESTOES = {q["id"]: q for arq in [*sorted((AQUI / "questoes").glob("*.json")), *sorted((AQUI / "blocos").glob("*.json"))]
            for q in json.loads(arq.read_text(encoding="utf-8"))}


def perto(a, b, rel=Q(1, 200)):
    """a e b iguais a menos de 0,5% (o valor escrito é arredondado)."""
    return abs(float(a) - float(b)) <= float(rel) * abs(float(b))


# 1. Fórmulas das unidades
t = symbols("t", real=True)
m, k, c, x, L, a, b, d, r, A, w = symbols("m k c x L a b d r A omega", positive=True)

# 02: a rigidez linearizada é a inclinação da curva; molas em série e em paralelo; mola vista de outro ponto
F_cubica = 8 * 10**6 * x**3
x_eq = solve(Eq(F_cubica, 1000), x)[0]
assert x_eq == Q(1, 20), "equilíbrio do coxim em 0,05 m"
k_lin = diff(F_cubica, x).subs(x, x_eq)
assert k_lin == 60000 and F_cubica.subs(x, x_eq) / x_eq == 20000, "k = dF/dx = 3F/x* no coxim cúbico"
k1, k2, xs = symbols("k1 k2 x_s", positive=True)
assert simplify(1 / (1 / k1 + 1 / k2) - k1 * k2 / (k1 + k2)) == 0
U_alavanca = k * (xs * a / b)**2 / 2                       # mola a "a" do pino, deslocamento xs a "b" do pino
assert simplify(diff(U_alavanca, xs, 2) - k * (a / b)**2) == 0, "k_eq = k (a/b)²"
th = symbols("theta")
assert diff(m * g * L * (1 - cos(th)), th, 2).subs(th, 0) == m * g * L, "a gravidade no pêndulo: k_t = mgl"

# 03: barra delgada pela ponta e pelo centro; massa equivalente na polia; amortecedor de placas
s = symbols("s", real=True)
J_ponta = integrate((m / L) * s**2, (s, 0, L))
J_centro = integrate((m / L) * s**2, (s, -L / 2, L / 2))
assert simplify(J_ponta - m * L**2 / 3) == 0 and simplify(J_centro - m * L**2 / 12) == 0, "J da barra delgada"
assert simplify(J_centro + m * (L / 2)**2 - J_ponta) == 0, "eixos paralelos: J_O = J_G + m d²"
J, v, mu, h = symbols("J v mu h", positive=True)
T_polia = m * v**2 / 2 + J * (v / r)**2 / 2
assert simplify(diff(T_polia, v, 2) - (m + J / r**2)) == 0, "m_eq = m + J/r²"
assert simplify((mu * v / h) * A / v - mu * A / h) == 0, "c = μA/h"

# 04: o movimento harmônico e a soma de seno e cosseno
fi, C1, C2 = symbols("phi C1 C2", real=True)
xh = A * sin(w * t + fi)
assert simplify(diff(xh, t, 2) + w**2 * xh) == 0, "ẍ = -ω² x"
Amp = sqrt(C1**2 + C2**2)
fase = atan(C2 / C1)
assert simplify((Amp * cos(w * t - fase)).expand(trig=True).subs(C1, 3).subs(C2, 4)
                - (3 * cos(w * t) + 4 * sin(w * t))) == 0, "C1 cos + C2 sen = A cos(ωt − φ)"

# 05: massa-mola com condições iniciais; a deflexão estática dá a frequência
x0, v0 = symbols("x0 v0", real=True)
wn = sqrt(k / m)
xf = Function("xf")
sol = dsolve(Eq(m * xf(t).diff(t, 2) + k * xf(t), 0), xf(t), ics={xf(0): x0, xf(t).diff(t).subs(t, 0): v0}).rhs
assert simplify(sol - (x0 * cos(wn * t) + v0 / wn * sin(wn * t))) == 0, "x = x0 cos ωn t + (v0/ωn) sen ωn t"
dest = symbols("delta_est", positive=True)
assert simplify(sqrt(k / m).subs(k, m * g / dest) - sqrt(g / dest)) == 0, "ωn = √(g/δ_est)"

# 06: pêndulo composto e barra com mola: a rigidez de torção é a 2ª derivada da energia potencial no equilíbrio
kt_barra = diff(k * (a * sin(th))**2 / 2 + m * g * d * (1 - cos(th)), th, 2).subs(th, 0)
assert simplify(kt_barra - (k * a**2 + m * g * d)) == 0, "barra pendurada com mola: k a² + m g d"
assert simplify(diff(m * g * d * (1 - cos(th)), th, 2).subs(th, 0) - m * g * d) == 0, "pêndulo composto: mgd"

# 07: cilindro que rola (massa equivalente 3m/2) e a massa da mola (1/3)
R = symbols("R", positive=True)
T_cil = m * v**2 / 2 + (m * R**2 / 2) * (v / R)**2 / 2
assert simplify(diff(T_cil, v, 2) - Q(3, 2) * m) == 0, "cilindro que rola: m_eq = 3m/2"
ms, l, yy = symbols("m_s l yy", positive=True)
T_mola = integrate((ms / l) * (yy / l * v)**2 / 2, (yy, 0, l))
assert simplify(T_mola - (ms / 3) * v**2 / 2) == 0, "a mola soma m_s/3 à massa"

# 08: raízes da equação característica, os casos subamortecido e crítico
z, sv = symbols("zeta s_v", positive=True)
raizes = solve(Eq(m * sv**2 + 2 * z * sqrt(k * m) * sv + k, 0), sv)
esperadas = [(-z + sqrt(z**2 - 1)) * wn, (-z - sqrt(z**2 - 1)) * wn]
assert all(any(simplify(r1 - r2) == 0 for r2 in esperadas) for r1 in raizes), "s = (−ζ ± √(ζ²−1)) ωn, com c = 2ζ√(km)"
wd = wn * sqrt(1 - z**2)
x_sub = exp(-z * wn * t) * (x0 * cos(wd * t) + (v0 + z * wn * x0) / wd * sin(wd * t))
eq_amort = lambda xx, cc: simplify(m * diff(xx, t, 2) + cc * diff(xx, t) + k * xx)
assert eq_amort(x_sub, 2 * z * sqrt(k * m)) == 0 and x_sub.subs(t, 0) == x0 and simplify(diff(x_sub, t).subs(t, 0) - v0) == 0, "resposta subamortecida"
x_crit = (x0 + (v0 + wn * x0) * t) * exp(-wn * t)
assert eq_amort(x_crit, 2 * sqrt(k * m)) == 0 and simplify(diff(x_crit, t).subs(t, 0) - v0) == 0, "resposta crítica"

# 09: o decremento logarítmico e a volta para ζ
td = 2 * pi / wd
assert simplify(exp(-z * wn * t) / exp(-z * wn * (t + td)) - exp(z * wn * td)) == 0, "a razão entre picos é e^(ζωnτd)"
assert simplify(z * wn * td - 2 * pi * z / sqrt(1 - z**2)) == 0, "δ = ζωnτd = 2πζ/√(1−ζ²)"
dl = symbols("delta", positive=True)
assert simplify((2 * pi * z / sqrt(1 - z**2)).subs(z, dl / sqrt(4 * pi**2 + dl**2)) - dl) == 0, "ζ = δ/√(4π² + δ²)"

# 10: crítico a partir de x0 = 0 e v0: o máximo é v0/(e ωn), em t = 1/ωn
x_imp = v0 * t * exp(-wn * t)
assert solve(diff(x_imp, t), t) == [1 / wn] and simplify(x_imp.subs(t, 1 / wn) - v0 / (E * wn)) == 0, "x_máx = v0/(e ωn)"

# 11: pêndulo invertido com duas molas; barra invertida com mola no topo (Lagrange, q41)
hh = symbols("h", positive=True)
kt_inv = diff(2 * k * (a * sin(th))**2 / 2 + m * g * hh * cos(th), th, 2).subs(th, 0)
assert simplify(kt_inv - (2 * k * a**2 - m * g * hh)) == 0, "k_eq = 2ka² − mgh"
kt_q41 = diff(k * (L * sin(th))**2 / 2 + m * g * L / 2 * cos(th), th, 2).subs(th, 0)
assert simplify(kt_q41 - (k * L**2 - m * g * L / 2)) == 0, "q41: k L² − m g L/2"

# 12 a 16: resposta permanente por amplitude complexa; ressonância sem amortecimento
F0, Y = symbols("F0 Y", positive=True)
rr = symbols("r", positive=True)
cz = 2 * z * sqrt(k * m)
H = 1 / (k - m * w**2 + sym_I * cz * w)                 # receptância de 1 GDL
modH = sqrt(1 / ((k - m * w**2)**2 + (cz * w)**2))
assert simplify(Abs(H)**2 - modH**2) == 0
para_r = {w: rr * wn}
fator = 1 / sqrt((1 - rr**2)**2 + (2 * z * rr)**2)
assert simplify((F0 * modH).subs(para_r) - F0 / k * fator) == 0, "X/δ_est = 1/√((1−r²)² + (2ζr)²)"
xp = F0 / (k - m * w**2) * cos(w * t)
assert simplify(m * diff(xp, t, 2) + k * xp - F0 * cos(w * t)) == 0, "sem amortecimento: X = F0/(k − mω²)"
xres = F0 / k * wn * t / 2 * sin(wn * t)
assert simplify(m * diff(xres, t, 2) + k * xres - F0 * cos(wn * t)) == 0, "na ressonância a amplitude cresce com t"
dfator = diff(1 / fator**2, rr)
assert sqrt(1 - 2 * z**2) in solve(dfator, rr), "pico em r = √(1 − 2ζ²)"
assert simplify(fator.subs(rr, sqrt(1 - 2 * z**2)) - 1 / (2 * z * sqrt(1 - z**2))) == 0, "pico = 1/(2ζ√(1−ζ²))"
assert simplify(fator.subs(rr, 1) - 1 / (2 * z)) == 0, "Q = 1/(2ζ) na ressonância"
desb = (m * w**2 * modH).subs(para_r)                      # M X/(m e) = M ω² |H|, com a massa total M no lugar de m
assert simplify(desb - rr**2 * fator) == 0, "MX/(me) = r²/√(...)"
Td = (sqrt(k**2 + (cz * w)**2) * modH).subs(para_r)
assert simplify(Td - sqrt(1 + (2 * z * rr)**2) * fator) == 0, "T = √(1 + (2ζr)²)/√(...)"
assert simplify((m * w**2 * modH).subs(para_r) - rr**2 * fator) == 0, "Z/Y = r²/√(...)"
assert simplify(Td.subs(rr, sqrt(2)) - 1) == 0, "T = 1 em r = √2, qualquer ζ"
assert simplify(Td.subs(rr, 1) - sqrt(1 + 4 * z**2) / (2 * z)) == 0, "T na ressonância"
assert simplify(Td.subs(z, 0) - 1 / Abs(1 - rr**2)) == 0, "sem amortecimento: T = 1/|1 − r²|"

# 17: impulso unitário, degrau e convolução
gimp = exp(-z * wn * t) * sin(wd * t) / (m * wd)
assert eq_amort(gimp, cz) == 0 and gimp.subs(t, 0) == 0 and simplify(diff(gimp, t).subs(t, 0) - 1 / m) == 0, "g(t)"
tau = symbols("tau", positive=True)
g0 = sin(wn * (t - tau)) / (m * wn)                        # sem amortecimento
assert simplify(integrate(F0 * g0, (tau, 0, t)) - F0 / k * (1 - cos(wn * t))) == 0, "degrau: (F0/k)(1 − cos ωn t)"

# 2. Contas escritas: (onde, valor calculado, valor escrito, trecho que tem de estar no texto).
# "onde" é o id de uma unidade (o trecho fica no texto dela) ou de uma questão (no enunciado, nos critérios ou na
# resolução); assim as resoluções-modelo das discursivas também passam pelo SymPy
w_1500 = 1500 * rpm
I_q05 = Q(2, 100)**4 / 12
kv_q06 = 3 * 3000 / Q(12, 10)**3
Ac_q06 = pi * Q(15, 10000)**2
kc_q06 = 200 * 10**9 * Ac_q06 / 2
contas = [
    ("02-molas-e-rigidez-equivalente", x_eq, Q(5, 100), "x^* = 0{,}05\\ \\text{m}"),
    ("02-molas-e-rigidez-equivalente", k_lin, 60000, "= 60\\,000\\ \\text{N/m}"),
    ("02-molas-e-rigidez-equivalente", F_cubica.subs(x, x_eq) / x_eq, 20000, "F/x^* = 20\\,000\\ \\text{N/m}"),
    ("03-massa-equivalente-e-amortecedor", Q(9, 10) / 3 + 2 * Q(4, 10)**2 + 1, Q(162, 100), "= 1{,}62\\ \\text{kg}\\cdot\\text{m}^2"),
    ("04-movimento-harmonico", w_1500 / (2 * pi), 25, "25\\ \\text{Hz}"),
    ("04-movimento-harmonico", w_1500, Q(1571, 10), "157{,}1\\ \\text{rad/s}"),
    ("04-movimento-harmonico", w_1500 * Q(2, 10000), Q(314, 10000), "\\omega A \\approx 0{,}0314\\ \\text{m/s}"),
    ("04-movimento-harmonico", w_1500**2 * Q(2, 10000), Q(493, 100), "\\omega^2 A \\approx 4{,}93\\ \\text{m/s}^2"),
    ("q05", I_q05, Q(1333, 10**11), "1{,}333 \\cdot 10^{-8}"),
    ("q05", 3 * 210 * 10**9 * I_q05 / Q(1, 2)**3, 67200, "67\\,200\\ \\text{N/m}"),
    ("q06", kv_q06, 5208, "= 5208\\ \\text{N/m}"),
    ("q06", Ac_q06, Q(7069, 10**9), "7{,}069 \\cdot 10^{-6}"),
    ("q06", kc_q06, 706858, "706\\,858\\ \\text{N/m}"),
    ("q07", 2000 * Q(3, 8)**2, Q(28125, 100), "281{,}25"),
    ("q07", 5000 * Q(6, 8)**2, Q(28125, 10), "2812{,}5"),
    ("q11", Q(12, 10) * Q(9, 10)**2 / 3, Q(324, 1000), "= 0{,}324"),
    ("q11", Q(15, 10) * Q(9, 10)**2, Q(1215, 1000), "= 1{,}215"),
    ("q11", Q(1584, 1000) / Q(9, 10)**2, Q(196, 100), "\\approx 1{,}96\\ \\text{kg}"),
    ("q13", 900 * rpm, Q(9425, 100), "94{,}25\\ \\text{rad/s}"),
    ("05-massa-mola", sqrt(g / Q(4, 1000)) / (2 * pi), Q(788, 100), "\\approx 7{,}88\\ \\text{Hz}"),
    ("06-sistemas-que-giram", Q(2, 3), Q(667, 1000), "0{,}667\\ \\text{kg}\\cdot\\text{m}^2"),
    ("06-sistemas-que-giram", sqrt((50 + 2 * g * Q(1, 2)) / Q(2, 3)), Q(947, 100), "\\approx 9{,}47\\ \\text{rad/s}"),
    ("q16", sqrt(g / Q(5, 1000)), Q(4429, 100), "44{,}29\\ \\text{rad/s}"),
    ("q17", Q(5, 4)**2, Q(15625, 10000), "1{,}5625"),
    ("q17", 80 / (Q(5, 4)**2 - 1) * (2 * pi / Q(4, 10))**2, 35092, "35\\,092\\ \\text{N/m}"),
    ("q18", 1 / sqrt(Q(1, 2) * 20 * Q(1, 10**6)), Q(3162, 10), "316{,}2\\ \\text{rad/s}"),
    ("q20", pi * Q(1, 100)**4 / 32, Q(9817, 10**13), "9{,}817 \\cdot 10^{-10}"),
    ("q20", 80 * 10**9 * pi * Q(1, 100)**4 / 32 / Q(1, 2), Q(1571, 10), "157{,}1\\ \\text{N}\\cdot\\text{m/rad}"),
    ("q20", sqrt(80 * 10**9 * pi * Q(1, 100)**4 / 32 / Q(1, 2) / Q(5, 100)), Q(5605, 100), "56{,}05\\ \\text{rad/s}"),
    ("q21", (Q(12, 10) / (2 * pi))**2, Q(3648, 100000), "0{,}03648"),
    ("q21", 3 * Q(1, 10) * (Q(12, 10) / (2 * pi))**2 * g, Q(1074, 10000), "0{,}1074\\,y"),
    ("q21", Q(5, 100) - (Q(12, 10) / (2 * pi))**2 * g * Q(15, 100), Q(-368, 100000), "0{,}00368"),
    ("q22", sqrt(800 * Q(15, 100)**2 / (Q(2, 100) + 2 * Q(5, 100)**2)), Q(2683, 100), "26{,}83\\ \\text{rad/s}"),
    ("q24", sqrt(Q(2000, 4)), Q(2236, 100), "22{,}36\\ \\text{rad/s}"),
    ("q25", sqrt(Q(1200, 18)), Q(8165, 1000), "8{,}165\\ \\text{rad/s}"),
]
# tópico 2, a partir da unidade 08
d09 = log(Q(10, 6)); z09 = d09 / sqrt(4 * pi**2 + d09**2); wd09 = 2 * pi / Q(1, 4); wn09 = wd09 / sqrt(1 - z09**2)
d31 = log(4) / 5
k33 = 500 / Q(4, 1000); d33 = log(Q(4, 1) / Q(15, 10)) / 3; z33 = d33 / sqrt(4 * pi**2 + d33**2)
wd33 = 2 * pi / Q(1, 2); wn33 = wd33 / sqrt(1 - z33**2)
wn36, z36 = sqrt(Q(8000, 20)), Q(1, 10)
wd36 = wn36 * sqrt(1 - z36**2); t36 = atan(sqrt(1 - z36**2) / z36) / wd36
x36 = 2 / wd36 * exp(-z36 * wn36 * t36) * sin(wd36 * t36)
v37 = 8 * 200 * cos(pi / 6) / 900; wn37 = sqrt(Q(36000, 900))
contas += [
    ("08-amortecimento-viscoso", sqrt(Q(20000, 50)), 20, "= 20\\ \\text{rad/s}"),
    ("08-amortecimento-viscoso", 2 * 50 * 20, 2000, "= 2000\\ \\text{N}\\cdot\\text{s/m}"),
    ("08-amortecimento-viscoso", Q(300, 2000), Q(15, 100), "c/c_c = 0{,}15"),
    ("08-amortecimento-viscoso", 20 * sqrt(1 - Q(15, 100)**2), Q(1977, 100), "\\approx 19{,}77\\ \\text{rad/s}"),
    ("q27", 2 * sqrt(32000 * 80), 3200, "3200\\ \\text{N}\\cdot\\text{s/m}"),
    ("q28", 30 * sqrt(1 - Q(4, 100)), Q(2939, 100), "29{,}39\\ \\text{rad/s}"),
    ("q28", 2 * pi / 30, Q(209, 1000), "0{,}209\\ \\text{s}"),
    ("q29", Q(3000**2, 400), 22500, "22\\,500\\ \\text{N/m}"),
    ("09-decremento-logaritmico", d09, Q(511, 1000), "= 0{,}511"),
    ("09-decremento-logaritmico", z09, Q(81, 1000), "\\approx 0{,}081"),
    ("09-decremento-logaritmico", wd09, Q(2513, 100), "25{,}13\\ \\text{rad/s}"),
    ("09-decremento-logaritmico", wn09, Q(2522, 100), "\\omega_n \\approx 25{,}22\\ \\text{rad/s}"),
    ("09-decremento-logaritmico", 40 * wn09**2 / 1000, Q(254, 10), "25{,}4\\ \\text{kN/m}"),
    ("09-decremento-logaritmico", 2 * z09 * 40 * wn09, 164, "\\approx 164\\ \\text{N}\\cdot\\text{s/m}"),
    ("q31", d31, Q(2773, 10000), "0{,}2773"),
    ("q31", sqrt(4 * pi**2 + d31**2), Q(6289, 1000), "6{,}289"),
    ("q33", k33, 125000, "125\\,000\\ \\text{N/m}"),
    ("q33", d33, Q(3269, 10000), "0{,}3269"),
    ("q33", z33, Q(520, 10000), "0{,}0520"),
    ("q33", wd33, Q(1257, 100), "12{,}57\\ \\text{rad/s}"),
    ("q33", wn33, Q(1258, 100), "12{,}58\\ \\text{rad/s}"),
    ("10-impacto-e-condicoes-iniciais", Q(5 * 300, 600), Q(25, 10), "2{,}5\\ \\text{m/s}"),
    ("10-impacto-e-condicoes-iniciais", sqrt(Q(40000, 600)), Q(8165, 1000), "8{,}165\\ \\text{rad/s}"),
    ("10-impacto-e-condicoes-iniciais", 2 * sqrt(40000 * 600), 9798, "\\approx 9798\\ \\text{N}\\cdot\\text{s/m}"),
    ("10-impacto-e-condicoes-iniciais", Q(25, 10) / (E * sqrt(Q(40000, 600))), Q(113, 1000), "\\approx 0{,}113\\ \\text{m}"),
    ("10-impacto-e-condicoes-iniciais", 1 / sqrt(Q(40000, 600)), Q(122, 1000), "\\approx 0{,}122\\ \\text{s}"),
    ("q36", wd36, Q(1990, 100), "19{,}90\\ \\text{rad/s}"),
    ("q36", sqrt(1 - z36**2) / z36, Q(995, 100), "= 9{,}95"),
    ("q36", t36, Q(739, 10000), "t = 0{,}0739\\ \\text{s}"),
    ("q36", wd36 * t36, Q(1471, 1000), "1{,}471"),
    ("q37", v37, Q(1540, 1000), "1{,}540\\ \\text{m/s}"),
    ("q37", wn37, Q(6325, 1000), "6{,}325\\ \\text{rad/s}"),
    ("11-estabilidade", 2 * 500 * Q(4, 10)**2 / (g * Q(8, 10)), Q(204, 10), "\\approx 20{,}4\\ \\text{kg}"),
    ("q39", g * Q(6, 10), Q(5886, 1000), "5{,}886"),
    ("q40", 160 - 10 * g * Q(8, 10), Q(8152, 100), "81{,}52\\ \\text{N}\\cdot\\text{m/rad}"),
    ("q40", sqrt((160 - 10 * g * Q(8, 10)) / Q(64, 10)), Q(3569, 1000), "3{,}569\\ \\text{rad/s}"),
    ("q40", 2 * pi / sqrt(Q(160, 1) / Q(64, 10)), Q(126, 100), "1{,}26\\ \\text{s}"),
    ("q41", 3 * Q(12, 10)**2 / 3, Q(144, 100), "1{,}44\\ \\text{kg}\\cdot\\text{m}^2"),
    ("q41", 3 * g / (2 * Q(12, 10)), Q(123, 10), "\\approx 12{,}3\\ \\text{N/m}"),
    ("q41", 3 * g * Q(6, 10), Q(1766, 100), "17{,}66"),
    ("q41", 40 * Q(144, 100) - 3 * g * Q(6, 10), Q(3994, 100), "39{,}94\\ \\text{N}\\cdot\\text{m/rad}"),
    ("q41", sqrt((40 * Q(144, 100) - 3 * g * Q(6, 10)) / Q(144, 100)), Q(527, 100), "\\approx 5{,}27\\ \\text{rad/s}"),
]


def fat(r_, z_):
    return 1 / sqrt((1 - r_**2)**2 + (2 * z_ * r_)**2)


def transm(r_, z_):
    return sqrt(1 + (2 * z_ * r_)**2) * fat(r_, z_)


# tópico 3
mw2_48 = 120 * (900 * rpm)**2 / 1000                       # kN/m
k48 = max(solve(Eq((yy - mw2_48)**2 + Q(4, 100) * mw2_48 * yy, 1200**2), yy))
w14, wn14 = 1200 * rpm, sqrt(Q(300000, 60))
k51 = 48 * Q(12, 10) * 10**5 / 8; wn51 = sqrt(k51 / 40); r51 = 1200 * rpm / wn51
w15, wn15 = 2 * pi * 20 / 5, sqrt(Q(400000, 1200))
w53, wn53 = 2 * pi * 15 / 6, sqrt(Q(250000, 1000)); r53 = w53 / wn53
d55 = Q(5, 100) * g / 20; u55 = d55 / (Q(3, 100) + d55)
w16 = 1800 * rpm; wn16 = w16 / sqrt(11)
u59 = max(solve(Eq(1 + Q(576, 10000) * yy, Q(225, 10000) * ((1 - yy)**2 + Q(576, 10000) * yy)), yy))
wn59 = 1500 * rpm / sqrt(u59)
z60 = 1 / sqrt(96)
u60 = max(solve(Eq(1 + 4 * z60**2 * yy, Q(1, 100) * ((1 - yy)**2 + 4 * z60**2 * yy)), yy))
wn60 = 2 * pi * 15 / sqrt(u60)
contas += [
    ("12-ressonancia", 5 / (1 - Q(3, 4)**2), Q(114, 10), "\\approx 11{,}4\\ \\text{mm}"),
    ("q43", Q(15, 1) / (Q(15, 10)**2 - 1), 12, "= 12\\ \\text{mm}"),
    ("q44", Q(10, 40), Q(25, 100), "r_1^2 = 0{,}25"),
    ("q44", 20 * (1 - Q(1, 4)), 15, "\\delta_{\\text{est}} = 15\\ \\text{mm}"),
    ("13-fator-de-amplificacao", (1 - Q(8, 10)**2)**2, Q(1296, 10000), "(1 - r^2)^2 = 0{,}1296"),
    ("13-fator-de-amplificacao", (2 * Q(5, 100) * Q(8, 10))**2, Q(64, 10000), "(2\\zeta r)^2 = 0{,}0064"),
    ("13-fator-de-amplificacao", fat(Q(8, 10), Q(5, 100)), Q(271, 100), "\\approx 2{,}71"),
    ("13-fator-de-amplificacao", 2 * fat(Q(8, 10), Q(5, 100)), Q(542, 100), "X \\approx 5{,}42\\ \\text{mm}"),
    ("13-fator-de-amplificacao", 2 / (2 * Q(5, 100)), 20, "= 20\\ \\text{mm}"),
    ("q46", 1 / fat(Q(125, 100), Q(1, 10)), Q(6156, 10000), "0{,}6156"),
    ("q47", 2 * pi / Q(1, 4), Q(2513, 100), "25{,}13\\ \\text{rad/s}"),
    ("q47", 30 / (Q(15, 1000) * 8 * pi) / (2 * 15 * 8 * pi), Q(106, 1000), "\\approx 0{,}106"),
    ("q48", mw2_48, 1066, "1066\\ \\text{kN/m}"),
    ("q48", Q(196, 100) * mw2_48, 2089, "2089\\,k"),
    ("q48", 1200**2 - mw2_48**2, 303800, "303\\,800"),
    ("q48", (900 * rpm) / sqrt(k48 * 1000 / 120), Q(69, 100), "r \\approx 0{,}69"),
    ("q48", 600 / (mw2_48 * 1000) * 1000, Q(563, 1000), "0{,}563\\ \\text{mm}"),
    ("14-desbalanceamento-rotativo", w14, Q(1257, 10), "125{,}7\\ \\text{rad/s}"),
    ("14-desbalanceamento-rotativo", wn14, Q(707, 10), "70{,}7\\ \\text{rad/s}"),
    ("14-desbalanceamento-rotativo", w14 / wn14, Q(178, 100), "r = 1{,}78"),
    ("14-desbalanceamento-rotativo", (w14 / wn14)**2 * fat(w14 / wn14, Q(8, 100)), Q(145, 100), "1{,}45\\ \\text{mm}"),
    ("14-desbalanceamento-rotativo", Q(2, 10) * (w14 / wn14)**2 * fat(w14 / wn14, Q(8, 100)), Q(29, 100), "\\approx 0{,}29\\ \\text{mm}"),
    ("q50", 1 / (2 * Q(5, 100)), 10, "= 10"),
    ("q51", k51, 720000, "720\\,000\\ \\text{N/m}"),
    ("q51", wn51, Q(1342, 10), "134{,}2\\ \\text{rad/s}"),
    ("q51", r51, Q(937, 1000), "r = 0{,}937"),
    ("q51", r51**2, Q(8773, 10000), "0{,}8773"),
    ("q51", 1 / fat(r51, Q(5, 100)), Q(1544, 10000), "0{,}1544"),
    ("15-movimento-da-base", w15, Q(251, 10), "25{,}1\\ \\text{rad/s}"),
    ("15-movimento-da-base", wn15, Q(183, 10), "18{,}3\\ \\text{rad/s}"),
    ("15-movimento-da-base", w15 / wn15, Q(138, 100), "r = 1{,}38"),
    ("15-movimento-da-base", (1 - (w15 / wn15)**2)**2, Q(80, 100), "(1 - r^2)^2 \\approx 0{,}80"),
    ("15-movimento-da-base", (2 * Q(4, 10) * w15 / wn15)**2, Q(121, 100), "(2\\zeta r)^2 \\approx 1{,}21"),
    ("15-movimento-da-base", transm(w15 / wn15, Q(4, 10)), Q(105, 100), "\\approx 1{,}05"),
    ("15-movimento-da-base", 20 * transm(w15 / wn15, Q(4, 10)), 21, "\\approx 21\\ \\text{mm}"),
    ("q53", w53, Q(1571, 100), "15{,}71\\ \\text{rad/s}"),
    ("q53", wn53, Q(1581, 100), "15{,}81\\ \\text{rad/s}"),
    ("q53", r53, Q(9935, 10000), "0{,}9935"),
    ("q53", sqrt(1 + (2 * Q(3, 10) * r53)**2), Q(1164, 1000), "1{,}164"),
    ("q53", 1 / fat(r53, Q(3, 10)), Q(596, 1000), "0{,}596"),
    ("q54", (2 * Q(6, 10) * 4)**2, Q(2304, 100), "23{,}04"),
    ("q54", 16 * fat(4, Q(6, 10)), Q(1016, 1000), "1{,}016"),
    ("q55", d55 * 1000, Q(245, 10), "24{,}5\\ \\text{mm}"),
    ("q55", u55, Q(4498, 10000), "0{,}4498"),
    ("q55", sqrt(u55), Q(6707, 10000), "0{,}6707"),
    ("16-transmissibilidade-e-isolamento", w16, Q(1885, 10), "188{,}5\\ \\text{rad/s}"),
    ("16-transmissibilidade-e-isolamento", wn16, Q(568, 10), "56{,}8\\ \\text{rad/s}"),
    ("16-transmissibilidade-e-isolamento", 300 * wn16**2 / 1000, 969, "969\\ \\text{kN/m}"),
    ("16-transmissibilidade-e-isolamento", g / wn16**2 * 1000, Q(304, 100), "3{,}04\\ \\text{mm}"),
    ("q57", sqrt(Q(136, 100)), Q(1166, 1000), "1{,}166"),
    ("q57", sqrt(Q(6436, 100)), Q(8022, 1000), "8{,}022"),
    ("q57", Q(100, 8), Q(125, 10), "12{,}5\\%"),
    ("q58", (1200 * rpm)**2 / 6, 2632, "2632"),
    ("q59", Q(450, 10000) + Q(576, 10000) - Q(1296, 1000000), Q(1013, 10000), "0{,}1013\\,u"),
    ("q59", u59, Q(9216, 1000), "u = 9{,}216"),
    ("q59", sqrt(u59), Q(3036, 1000), "r = 3{,}036"),
    ("q59", 1500 * rpm, Q(1571, 10), "157{,}1\\ \\text{rad/s}"),
    ("q59", wn59, Q(5174, 100), "51{,}74\\ \\text{rad/s}"),
    ("q60", z60, Q(102, 1000), "\\approx 0{,}102"),
    ("q60", 800 * g / Q(5, 100) / 1000, 157, "157\\ \\text{kN/m}"),
    ("q60", u60, Q(1347, 100), "u = 13{,}47"),
    ("q60", sqrt(u60), Q(367, 100), "r \\approx 3{,}67"),
    ("q60", 2 * pi * 15, Q(9425, 100), "94{,}25\\ \\text{rad/s}"),
    ("q60", wn60, Q(2568, 100), "25{,}68\\ \\text{rad/s}"),
    ("q60", 800 * wn60**2 / 1000, 527, "527\\ \\text{kN/m}"),
    ("17-impulso-degrau-e-forca-periodica", Q(5, 10) / 2, Q(25, 100), "0{,}25\\ \\text{m/s}"),
    ("17-impulso-degrau-e-forca-periodica", Q(5, 10) / (2 * 20) * 1000, Q(125, 10), "12{,}5\\ \\text{mm}"),
    ("q62", Q(2, 5), Q(4, 10), "0{,}4\\ \\text{m/s}"),
    ("q63", Q(25, 10) / (1 - Q(1, 4)), Q(333, 100), "3{,}33\\ \\text{mm}"),
]

# lista da P1 (blocos/p1.json)
w64 = (2 * pi / Q(9, 10))**2
y64 = max(solve(Eq(w64 * (Q(36, 1000) + Q(4, 10) * yy**2), 8 * Q(4, 10)**2 + g * (Q(3, 10) * Q(3, 10) + Q(4, 10) * yy)), yy))
m65 = 2000 / g; d65 = log(Q(12, 1) / Q(75, 10)); z65 = d65 / sqrt(4 * pi**2 + d65**2)
wd65 = 2 * pi / Q(2, 10); wn65 = wd65 / sqrt(1 - z65**2)
k66 = 3 * 4000 / Q(8, 10)**3; wn66 = sqrt(k66 / 25); r66 = 1 / sqrt(1 - 2 * Q(2, 10)**2)
wn68 = sqrt(Q(300000, 1100))
contas += [
    ("q64", Q(3, 10) * Q(6, 10)**2 / 3, Q(36, 1000), "0{,}036 + 0{,}4\\,y^2"),
    ("q64", 8 * Q(4, 10)**2, Q(128, 100), "= 1{,}28"),
    ("q64", g * Q(9, 100), Q(8829, 10000), "0{,}8829"),
    ("q64", 8 * Q(4, 10)**2 + g * Q(9, 100), Q(2163, 1000), "k_t = 2{,}163"),
    ("q64", w64, Q(4874, 100), "48{,}74"),
    ("q64", w64 * Q(4, 10), Q(1950, 100), "19{,}50\\,y^2"),
    ("q64", 8 * Q(4, 10)**2 + g * Q(9, 100) - w64 * Q(36, 1000), Q(4083, 10000), "0{,}4083"),
    ("q65", m65, Q(2039, 10), "203{,}9\\ \\text{kg}"),
    ("q65", d65, Q(4700, 10000), "0{,}4700"),
    ("q65", z65, Q(746, 10000), "0{,}0746"),
    ("q65", wd65, Q(3142, 100), "31{,}42\\ \\text{rad/s}"),
    ("q65", wn65, Q(3150, 100), "31{,}50\\ \\text{rad/s}"),
    ("q65", m65 * wn65**2 / 1000, 202, "202\\ \\text{kN/m}"),
    ("q65", 2 * z65 * m65 * wn65, 958, "958\\ \\text{N}\\cdot\\text{s/m}"),
    ("q66", k66, 23438, "23\\,438\\ \\text{N/m}"),
    ("q66", wn66, Q(3062, 100), "30{,}62\\ \\text{rad/s}"),
    ("q66", r66, Q(1043, 1000), "= 1{,}043"),
    ("q66", r66 * wn66, Q(3192, 100), "31{,}92\\ \\text{rad/s}"),
    ("q67", 6 * Q(15, 10)**2 / 3 + 2 * Q(15, 10)**2, 9, "= 9\\ \\text{kg}\\cdot\\text{m}^2"),
    ("q67", 3000 * Q(15, 10)**2, 6750, "6750\\,\\theta"),
    ("q67", 80 * Q(1, 2)**2, 20, "20\\,\\dot\\theta"),
    ("q67", sqrt(Q(6750, 9)), Q(274, 10), "\\approx 27{,}4\\ \\text{rad/s}"),
    ("q67", 20 / (2 * sqrt(6750 * 9)), Q(406, 10000), "\\approx 0{,}0406"),
    ("q68", wn68, Q(1651, 100), "16{,}51\\ \\text{rad/s}"),
    ("q68", wn68 * 8 / (2 * pi), Q(2103, 100), "21{,}03\\ \\text{m/s}"),
    ("q69", Q(2000, 5), 400, "= 400"),
]
# 4. P2: vibração livre de N graus de liberdade (unidades 18 a 24 e a lista da P2)
W2 = symbols("W2", positive=True)                         # omega ao quadrado


def frequencias(M_, K_):
    """As raízes de det([k] − ω²[m]) = 0, em ordem crescente, e as frequências."""
    raizes_ = sorted(solve((Matrix(K_) - W2 * Matrix(M_)).det(), W2), key=float)
    return raizes_, [sqrt(r_) for r_ in raizes_]


def nula(expr):
    return all(simplify(e) == 0 for e in Matrix([expr]))


# 18: as matrizes saem das derivadas segundas da energia potencial
x1, x2, k3, l1, l2 = symbols("x1 x2 k3 l1 l2", positive=True)
V18 = k1 * x1**2 / 2 + k2 * (x2 - x1)**2 / 2 + k3 * x2**2 / 2
assert Matrix(2, 2, lambda i, j: diff(V18, (x1, x2)[i], (x1, x2)[j])) == Matrix([[k1 + k2, -k2], [-k2, k2 + k3]]), "[k] de duas massas e três molas"
V_carro = k1 * (x - l1 * th)**2 / 2 + k2 * (x + l2 * th)**2 / 2
assert expand(diff(V_carro, x, th) - (k2 * l2 - k1 * l1)) == 0, "acoplamento elástico do carro: k2 l2 − k1 l1"
assert expand(diff(V_carro, th, 2) - (k1 * l1**2 + k2 * l2**2)) == 0 and diff(V_carro, x, 2) == k1 + k2
M18, K18 = Matrix([[2, 0], [0, 1]]), Matrix([[500, -200], [-200, 200]])
assert K18 == Matrix(2, 2, lambda i, j: diff(V18, (x1, x2)[i], (x1, x2)[j])).subs({k1: 300, k2: 200, k3: 0})

# 19: carrinho com pêndulo; a energia cinética, as matrizes linearizadas e a equação do pêndulo sem linearizar
Mc, mp, lp, X_, TH, XD, THD = symbols("M m_p l_p X_ TH XD THD")
T19 = Mc * XD**2 / 2 + mp * ((XD + lp * cos(TH) * THD)**2 + (lp * sin(TH) * THD)**2) / 2
V19 = k * X_**2 / 2 + mp * g * lp * (1 - cos(TH))
assert simplify(T19 - ((Mc + mp) * XD**2 / 2 + mp * lp * cos(TH) * XD * THD + mp * lp**2 * THD**2 / 2)) == 0
assert nula(Matrix(2, 2, lambda i, j: diff(T19, (XD, THD)[i], (XD, THD)[j]).subs(TH, 0)) - Matrix([[Mc + mp, mp * lp], [mp * lp, mp * lp**2]]))
assert nula(Matrix(2, 2, lambda i, j: diff(V19, (X_, TH)[i], (X_, TH)[j]).subs(TH, 0)) - Matrix([[k, 0], [0, mp * g * lp]]))
xt, tt = Function("x")(t), Function("theta")(t)
no_tempo = {XD: diff(xt, t), THD: diff(tt, t), X_: xt, TH: tt}
eq_pendulo = (diff(diff(T19, THD).subs(no_tempo, simultaneous=True), t) - diff(T19, TH).subs(no_tempo, simultaneous=True)
              + diff(V19, TH).subs(no_tempo, simultaneous=True))
assert simplify(eq_pendulo - (mp * lp**2 * diff(tt, t, 2) + mp * lp * cos(tt) * diff(xt, t, 2) + mp * g * lp * sin(tt))) == 0, \
    "q75: os termos com x'θ' se cancelam"

# 20: o exemplo de duas massas
r20, w20 = frequencias(M18, K18)
assert expand((K18 - W2 * M18).det() / 2) == W2**2 - 450 * W2 + 30000
modos20 = [Matrix([1, (500 - 2 * r_) / 200]) for r_ in r20]
assert all(nula((K18 - r_ * M18) * X_m) for r_, X_m in zip(r20, modos20))
X1m, X2m = modos20

# 21: sistema solto: det[k] = 0, uma frequência zero e o modo 2 com o centro de massa parado
m1, m2 = symbols("m1 m2", positive=True)
M21, K21 = Matrix([[m1, 0], [0, m2]]), Matrix([[k, -k], [-k, k]])
assert K21.det() == 0 and expand((K21 - W2 * M21).det() - W2 * (m1 * m2 * W2 - k * (m1 + m2))) == 0
w21 = k * (m1 + m2) / (m1 * m2)
assert nula((K21 - w21 * M21) * Matrix([1, -m1 / m2])) and nula(K21 * Matrix([1, 1]))
w21_ex = sqrt(w21.subs({k: 6 * 10**6, m1: 20000, m2: 30000}))

# 22: ortogonalidade e as constantes da resposta livre
assert nula(X1m.T * M18 * X2m) and nula(X1m.T * K18 * X2m), "modos ortogonais em relação a [m] e a [k]"
x0_22 = K18.inv() * Matrix([0, 12])
C22 = [(X_m.T * M18 * x0_22)[0] / (X_m.T * M18 * X_m)[0] for X_m in modos20]
assert nula(C22[0] * X1m + C22[1] * X2m - x0_22), "as constantes pela ortogonalidade refazem x(0)"
n22 = (X1m.T * M18 * X1m)[0]

# 23: o par de autovalores de um modo e o amortecimento proporcional
z23, wn23, lam = symbols("zeta_23 omega_23 lambda", positive=True)
sig23, wd23 = -z23 * wn23, wn23 * sqrt(1 - z23**2)
assert expand((lam - sig23 - sym_I * wd23) * (lam - sig23 + sym_I * wd23) - (lam**2 + 2 * z23 * wn23 * lam + wn23**2)) == 0
assert simplify(sqrt(sig23**2 + wd23**2) - wn23) == 0 and simplify(-sig23 / sqrt(sig23**2 + wd23**2) - z23) == 0
al, be = symbols("alpha beta", positive=True)
for r_, X_m in zip(r20, modos20):          # projetado num modo, [c] = α[m] + β[k] vira 2 ζi ωi
    c_modal = (X_m.T * (al * M18 + be * K18) * X_m)[0] / (X_m.T * M18 * X_m)[0]
    assert simplify(c_modal / (2 * sqrt(r_)) - (al / sqrt(r_) + be * sqrt(r_)) / 2) == 0

# 24: três massas iguais entre paredes; a mola no meio não mexe no modo 2 (q94)
K24 = Matrix([[2, -1, 0], [-1, 2, -1], [0, -1, 2]])
autos24 = [2 - sqrt(2), 2, 2 + sqrt(2)]
modos24 = [Matrix([1, sqrt(2), 1]), Matrix([1, 0, -1]), Matrix([1, -sqrt(2), 1])]
assert set(K24.eigenvals()) == set(autos24) and all(nula((K24 - a_ * eye(3)) * X_m) for a_, X_m in zip(autos24, modos24))
K94 = K24 + Matrix([[0, 0, 0], [0, 1, 0], [0, 0, 0]])
assert nula((K94 - 2 * eye(3)) * modos24[1]) and sorted(K94.eigenvals(), key=float) == [1, 2, 4]

# a lista e as questões
r79, w79 = frequencias([[1200, 0], [0, 1600]], [[55000, 4000], [4000, 107200]])
th79 = [-(55000 - 1200 * r_) / 4000 for r_ in r79]
V98 = mp * g * lp * (2 - cos(x1) - cos(x2)) + k * A**2 * (x2 - x1)**2 / 2      # x1 e x2 são os ângulos
assert nula(Matrix(2, 2, lambda i, j: diff(V98, (x1, x2)[i], (x1, x2)[j]).subs({x1: 0, x2: 0}))
            - Matrix([[mp * g * lp + k * A**2, -k * A**2], [-k * A**2, mp * g * lp + k * A**2]]))
r98, w98 = frequencias([[2, 0], [0, 2]], [[2 * g + 8, -8], [-8, 2 * g + 8]])
sig96 = [(Q(1, 2) / w_ + Q(2, 1000) * w_) / 2 * w_ for w_ in w20]
contas += [
    ("18-equacoes-do-movimento", K18[0, 0], 500, r"500 & -200 \\ -200 & 200"),
    ("20-frequencias-e-modos", r20[0], Q(8139, 100), r"\omega^2 = 81{,}39"),
    ("20-frequencias-e-modos", r20[1], Q(3686, 10), r"368{,}6"),
    ("20-frequencias-e-modos", w20[0], Q(902, 100), r"\omega_1 = 9{,}02\ \text{rad/s}"),
    ("20-frequencias-e-modos", w20[1], Q(1920, 100), r"\omega_2 = 19{,}20\ \text{rad/s}"),
    ("20-frequencias-e-modos", X1m[1], Q(1686, 1000), r"\{1;\ 1{,}686\}"),
    ("20-frequencias-e-modos", X2m[1], Q(-1186, 1000), r"\{1;\ -1{,}186\}"),
    ("21-modo-de-corpo-rigido", w21_ex, Q(224, 10), r"= 22{,}4\ \text{rad/s}"),
    ("21-modo-de-corpo-rigido", Q(-20, 30), Q(-667, 1000), r"\{1;\ -0{,}667\}"),
    ("22-resposta-livre", x0_22[0], Q(4, 100), r"\{x(0)\} = \{0{,}04;\ 0{,}10\}"),
    ("22-resposta-livre", x0_22[1], Q(10, 100), r"\{x(0)\} = \{0{,}04;\ 0{,}10\}"),
    ("22-resposta-livre", C22[0], Q(513, 10000), r"= 0{,}0513\ \text{m}"),
    ("22-resposta-livre", C22[1], Q(-113, 10000), r"C_2 = 0{,}04 - C_1 = -0{,}0113\ \text{m}"),
    ("22-resposta-livre", C22[0] * 1000, Q(513, 10), r"x_1 &= 51{,}3\cos 9{,}02t"),
    ("22-resposta-livre", -C22[1] * 1000, Q(113, 10), r"- 11{,}3\cos 19{,}20t"),
    ("22-resposta-livre", C22[0] * X1m[1] * 1000, Q(866, 10), r"x_2 &= 86{,}6\cos 9{,}02t"),
    ("22-resposta-livre", C22[1] * X2m[1] * 1000, Q(134, 10), r"+ 13{,}4\cos 19{,}20t"),
    ("22-resposta-livre", n22, Q(4843, 1000), r"\sqrt{4{,}843}"),
    ("22-resposta-livre", 1 / sqrt(n22), Q(454, 1000), r"\{0{,}454;\ 0{,}766\}"),
    ("22-resposta-livre", X1m[1] / sqrt(n22), Q(766, 1000), r"\{0{,}454;\ 0{,}766\}"),
    ("23-amortecimento-e-autovalores-complexos", sqrt(Q(12, 10)**2 + Q(1194, 100)**2), 12, r"= 12{,}0\ \text{rad/s}"),
    ("23-amortecimento-e-autovalores-complexos", Q(12, 10) / sqrt(Q(12, 10)**2 + Q(1194, 100)**2), Q(1, 10), r"\zeta = 1{,}2/12{,}0 = 0{,}10"),
    ("23-amortecimento-e-autovalores-complexos", sqrt(4 + Q(3995, 100)**2), 40, r"\omega_n = 40{,}0\ \text{rad/s}"),
    ("23-amortecimento-e-autovalores-complexos", 2 / sqrt(4 + Q(3995, 100)**2), Q(5, 100), r"\zeta = 2{,}0/40{,}0 = 0{,}05"),
    ("23-amortecimento-e-autovalores-complexos", log(100) / 2, Q(230, 100), r"\ln 100/2{,}0 = 2{,}30\ \text{s}"),
    ("23-amortecimento-e-autovalores-complexos", log(100) / Q(12, 10), Q(384, 100), r"\ln 100/1{,}2 = 3{,}84\ \text{s}"),
    ("23-amortecimento-e-autovalores-complexos", Q(2, 1000) * w20[0] / 2, Q(90, 10000), r"= 0{,}0090"),
    ("23-amortecimento-e-autovalores-complexos", Q(2, 1000) * w20[1] / 2, Q(192, 10000), r"= 0{,}0192"),
    ("24-o-que-os-modos-dizem", sqrt(autos24[0] * 1000), Q(242, 10), r"\omega_1 = 24{,}2"),
    ("24-o-que-os-modos-dizem", sqrt(autos24[1] * 1000), Q(447, 10), r"\omega_2 = 44{,}7"),
    ("24-o-que-os-modos-dizem", sqrt(autos24[2] * 1000), Q(584, 10), r"\omega_3 = 58{,}4\ \text{rad/s}"),
    ("q79", -(55000 * 1600 + 107200 * 1200) / Q(1200 * 1600), -Q(1128, 10), r"\omega^4 - 112{,}8\,\omega^2 + 3062{,}5 = 0"),
    ("q79", Q(55000 * 107200 - 4000**2, 1200 * 1600), Q(30625, 10), r"\omega^4 - 112{,}8\,\omega^2 + 3062{,}5 = 0"),
    ("q79", r79[0], Q(4545, 100), r"\omega^2 = 45{,}45"),
    ("q79", r79[1], Q(6739, 100), r"67{,}39"),
    ("q79", w79[0], Q(674, 100), r"\omega_1 \approx 6{,}74\ \text{rad/s}"),
    ("q79", w79[1], Q(821, 100), r"\omega_2 \approx 8{,}21\ \text{rad/s}"),
    ("q79", w79[0] / (2 * pi), Q(107, 100), r"1{,}07\ \text{Hz}"),
    ("q79", w79[1] / (2 * pi), Q(131, 100), r"1{,}31\ \text{Hz}"),
    ("q79", th79[0], Q(-116, 1000), r"\Theta/X \approx -0{,}116\ \text{rad/m}"),
    ("q79", th79[1], Q(647, 100), r"\approx 6{,}47\ \text{rad/m}"),
    ("q79", -1 / th79[0], Q(86, 10), "cerca de 8,6 m atrás"),
    ("q79", 1 / th79[1], Q(155, 1000), r"$0{,}155\ \text{m}$ no modo 2"),
    ("q79", sqrt(Q(55000, 1200)), Q(677, 100), r"\sqrt{55\,000/1200} = 6{,}77"),
    ("q79", sqrt(Q(107200, 1600)), Q(819, 100), r"\sqrt{107\,200/1600} = 8{,}19"),
    ("q98", w98[0], Q(313, 100), r"\sqrt{g/l} = 3{,}13\ \text{rad/s}"),
    ("q98", w98[1], Q(422, 100), r"\sqrt{17{,}81} = 4{,}22\ \text{rad/s}"),
    ("q98", w98[1]**2, Q(1781, 100), r"\sqrt{17{,}81}"),
    ("q98", w98[1] - w98[0], Q(1088, 1000), r"\pi/1{,}088"),
    ("q98", pi / (w98[1] - w98[0]), Q(289, 100), r"\pi/1{,}088 = 2{,}89\ \text{s}"),
]
respostas_p2 = {
    "q72": diff(V_carro, th, 2).subs({k1: 30, k2: 25, l1: Q(12, 10), l2: Q(16, 10)}),
    "q74": diff(200 * x1**2 - 150 * x1 * x2 + 75 * x2**2, x1, 2),
    "q77": frequencias(eye(2), [[200, -100], [-100, 200]])[1][1],
    "q78": frequencias([[5, Q(1, 2)], [Q(1, 2), Q(1, 4)]], [[200, 0], [0, g / 2]])[1][0],
    "q81": sqrt(w21.subs({k: Q(15, 10) * 10**6, m1: 8000, m2: 12000})),
    "q82": sqrt(1200 * Q(8, 10) / (Q(2, 10) * Q(6, 10))) / (2 * pi) / 5 * 60,
    "q84": 5 * cos(2) - 5 * cos(sqrt(300) * Q(2, 10)),
    "q85": (X1m.T * M18 * Matrix([0, Q(1, 2)]))[0] / n22 / w20[0] * 1000,
    "q86": Abs((X2m.T * M18 * K18.inv() * Matrix([15, 0]))[0] / (X2m.T * M18 * X2m)[0] * X2m[1]) * 1000,
    "q88": 3 / sqrt(585) * 100,
    "q90": solve([al / 10 + 10 * be - Q(4, 100), al / 40 + 40 * be - Q(4, 100)], [al, be])[al],
    "q93": (modos24[0] / 2)[1] * 10,
    "q95": frequencias([[10, 1], [1, Q(1, 2)]], [[4000, 0], [0, 400]])[1][0],
    "q96": log(100) / min(sig96, key=float),
    "q97": sqrt(6 * 10**6 * Q(20000 * 30000, 50000)) / 1000,
    "q100": frequencias([[100, 0], [0, 50]], [[16 * 10**5, -5 * 10**5], [-5 * 10**5, 2 * 10**5]])[1][0] / (2 * pi),
}

respostas_lista = {
    "q64": y64,
    "q65": 2 * m65 * wn65 / 1000,
    "q66": r66 * wn66 * 60 / (2 * pi),
    "q68": wn68 * 8 / (2 * pi) * Q(36, 10),
    "q69": g / 400 * 1000,
}

# as fórmulas dos resumos estão escritas lá (e conferidas acima: as da P1 na seção 1, as da P2 na seção 4)
FORMULAS_RESUMO = {
    "p1": ["k = \\left.\\dfrac{dF}{dx}\\right|_{x^*}", "k_{eq} = k\\left(\\dfrac{a}{b}\\right)^2", "k = \\dfrac{3EI}{L^3}",
           "k = \\dfrac{48EI}{L^3}", "J_O = J_G + m d^2", "\\omega_n = \\sqrt{\\dfrac{k}{m}} = \\sqrt{\\dfrac{g}{\\delta_{\\text{est}}}}",
           "\\omega_n = \\sqrt{\\dfrac{mgd}{J_O}}", "\\zeta = \\dfrac{c}{2\\sqrt{km}}",
           "\\delta = \\dfrac{1}{N}\\ln\\dfrac{x_1}{x_{N+1}} = \\dfrac{2\\pi\\zeta}{\\sqrt{1 - \\zeta^2}}",
           "x_{\\text{máx}} = \\dfrac{v_0}{e\\,\\omega_n}",
           "\\dfrac{X}{\\delta_{\\text{est}}} = \\dfrac{1}{\\sqrt{(1 - r^2)^2 + (2\\zeta r)^2}}",
           "\\dfrac{MX}{me} = \\dfrac{r^2}{\\sqrt{(1 - r^2)^2 + (2\\zeta r)^2}}",
           "T = \\dfrac{\\sqrt{1 + (2\\zeta r)^2}}{\\sqrt{(1 - r^2)^2 + (2\\zeta r)^2}}",
           "x = \\dfrac{F_0}{k}(1 - \\cos\\omega_n t)"],
    "p2": ["\\det\\left([k] - \\omega^2[m]\\right) = 0", "m_{ij} = \\dfrac{\\partial^2 T}{\\partial\\dot q_i\\,\\partial\\dot q_j}",
           "k_{ij} = \\dfrac{\\partial^2 V}{\\partial q_i\\,\\partial q_j}", "\\omega_2 = \\sqrt{\\dfrac{k(m_1 + m_2)}{m_1 m_2}}",
           "\\{X\\}^{(i)T}[m]\\{X\\}^{(j)} = 0", "C_i = \\dfrac{\\{X\\}^{(i)T}[m]\\{x(0)\\}}{\\{X\\}^{(i)T}[m]\\{X\\}^{(i)}}",
           "\\omega_n = |\\lambda| = \\sqrt{\\sigma^2 + \\omega_d^2}", "\\zeta = -\\sigma/|\\lambda|",
           "\\zeta_i = \\dfrac12\\left(\\dfrac{\\alpha}{\\omega_i} + \\beta\\,\\omega_i\\right)"],
}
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

# 3. Respostas das questões numéricas
respostas = {
    "q05": 3 * 210 * 10**9 * I_q05 / Q(1, 2)**3 / 1000,
    "q06": 1 / (1 / kv_q06 + 1 / kc_q06),
    "q07": 2000 * Q(3, 8)**2 + 5000 * Q(6, 8)**2,
    "q09": 3 + Q(2, 100) / Q(1, 10)**2,
    "q10": 2 * Q(3, 10) * Q(5, 100) / Q(15, 10000),
    "q11": Q(12, 10) * Q(9, 10)**2 / 3 + Q(5, 10) * Q(3, 10)**2 + Q(15, 10) * Q(9, 10)**2,
    "q13": (900 * rpm)**2 * Q(5, 10000),
    "q14": sqrt(2**2 + (Q(3, 10) / 100 * 1000)**2),
    "q16": sqrt(g / Q(5, 1000)) / (2 * pi),
    "q17": 80 / (Q(5, 4)**2 - 1),
    "q18": 1 / (2 * pi * sqrt(Q(1, 2) * 20 * Q(1, 10**6))),
    "q20": sqrt(80 * 10**9 * pi * Q(1, 100)**4 / 32 / Q(1, 2) / Q(5, 100)) / (2 * pi),
    "q21": max(solve(Eq((Q(12, 10) / (2 * pi))**2 * g * (Q(15, 100) + Q(3, 10) * yy), Q(5, 100) + Q(3, 10) * yy**2), yy)),
    "q22": sqrt(800 * Q(15, 100)**2 / (Q(2, 100) + 2 * Q(5, 100)**2)) / (2 * pi),
    "q24": sqrt(Q(2000, 1) / (4 + Q(12, 10) / 3)),
    "q25": sqrt(2 * Q(600, 1) / (3 * 6)) / (2 * pi),
    "q27": 800 / (2 * sqrt(32000 * 80)) * 100,
    "q28": 2 * pi / (30 * sqrt(1 - Q(2, 10)**2)),
    "q29": sqrt(Q(3000**2, 4 * 100) / (3 * 8 * 10**6)) * 1000,
    "q31": d31 / sqrt(4 * pi**2 + d31**2) * 100,
    "q32": log(10) / (Q(2, 1) / (2 * Q(1, 2))),
    "q33": k33 / wn33**2,
    "q35": Q(5, 100) * 400 / 5,
    "q36": x36 * 1000,
    "q37": v37 / (E * wn37) * 1000,
    "q39": 2 * 800 * Q(3, 10)**2 / (g * Q(6, 10)),
    "q40": 2 * pi / sqrt((2 * 500 * Q(4, 10)**2 - 10 * g * Q(8, 10)) / (10 * Q(8, 10)**2)),
    "q43": Q(300, 20000) * 1000 / Abs(1 - Q(3, 2)**2),
    "q44": 15 / (1 - Q(3, 4)),
    "q46": Q(50, 4000) * 1000 * fat(Q(25, 20), 40 / (2 * sqrt(Q(4000 * 10)))),
    "q47": 30 / (Q(15, 1000) * 2 * pi / Q(1, 4)),
    "q48": k48,
    "q50": Q(2, 100) / 80 * 1000 / (2 * Q(5, 100)),
    "q51": Q(2, 100) / 40 * 1000 * r51**2 * fat(r51, Q(5, 100)),
    "q53": 25 * transm(r53, Q(3, 10)),
    "q54": Q(12, 10) / (16 * fat(4, Q(6, 10))),
    "q55": sqrt(u55) * sqrt(Q(20, 1) / Q(5, 100)),
    "q57": transm(3, Q(1, 10)) * 100,
    "q58": g / ((1200 * rpm)**2 / 6) * 1000,
    "q59": 300 * wn59**2 / 1000,
    "q62": Q(2, 5) / 20 * 1000,
    "q63": Q(50, 40000) * 1000 / Abs(1 - Q(9, 4)),
    **respostas_lista,
    **respostas_p2,
}

# o formato das questões (ids, níveis, alternativas, critérios) é conferido pelo ferramentas/pacote.py; aqui, só as
# contas: toda numérica tem resposta conferida, e toda discursiva tem ao menos uma conta da resolução conferida
numericas = {i for i, q in QUESTOES.items() if q["tipo"] == "numero"}
assert numericas == set(respostas), f"numéricas sem conta: {numericas - set(respostas)}; contas sem questão: {set(respostas) - numericas}"
for i in numericas:
    assert perto(QUESTOES[i]["resposta"]["valor"], respostas[i]), (i, QUESTOES[i]["resposta"]["valor"], float(respostas[i]))
discursivas = {i for i, q in QUESTOES.items() if q["tipo"] == "discursiva"}
sem_conta = discursivas - {onde for onde, *_ in contas}
assert not sem_conta, f"discursivas sem conta no SymPy: {sem_conta}"

print(f"SEM0172: {len(contas)} contas escritas, {len(respostas)} respostas numéricas e {len(discursivas)} discursivas conferidas no SymPy.")
