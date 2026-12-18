"""Verificação do pacote SEM0403 no SymPy: as fórmulas das unidades, os exemplos dos textos, as respostas
numéricas e as contas das resoluções-modelo das questões discursivas. A validação (ferramentas/validar.py) roda
este arquivo em todo PR; o formato do pacote é conferido à parte, pelo ferramentas/pacote.py.
Uso: python3 verificacao.py (de dentro da pasta do pacote)
"""
import json
from pathlib import Path
from sympy import Function, Rational as Q, cos, diff, dsolve, Eq, exp, integrate, log, pi, simplify, sin, solve, sqrt, symbols

AQUI = Path(__file__).resolve().parent
g = Q(981, 100)
gama_agua = 1000 * g          # N/m³, com ρ = 1000 kg/m³
R_ar = 287                    # J/(kg·K)
patm = 101325                 # Pa, atmosfera padrão
graus = pi / 180

QUESTOES = {q["id"]: q for arq in [*sorted((AQUI / "questoes").glob("*.json")), *sorted((AQUI / "blocos").glob("*.json"))]
            for q in json.loads(arq.read_text(encoding="utf-8"))}


def perto(a, b, rel=Q(1, 200)):
    """a e b iguais a menos de 0,5% (o valor escrito é arredondado)."""
    return abs(float(a) - float(b)) <= float(rel) * abs(float(b))


# 1. Fórmulas das unidades
y, h, U, mu, z, p0, gama, rho, R, t = symbols("y h U mu z p0 gamma rho R theta", positive=True)
u = U * y / h
assert u.subs(y, 0) == 0 and u.subs(y, h) == U, "perfil das placas: não escorregamento nas duas placas"
assert simplify(mu * diff(u, y) - mu * U / h) == 0, "τ = μ du/dy = μU/h no perfil linear"

p = Function("p")
sol = dsolve(Eq(p(z).diff(z), -gama), p(z), ics={p(0): p0}).rhs   # z para cima, superfície livre em z = 0
prof = symbols("prof", positive=True)
assert simplify(sol.subs(z, -prof) - (p0 + gama * prof)) == 0, "dp/dz = -γ integrada dá p = p0 + γh"
assert simplify(p0 + integrate(gama, (z, 0, prof)) - (p0 + gama * prof)) == 0

# 05: força e centro de pressão numa placa retangular (largura b, comprimento a ao longo dela, topo em y1)
b, a, y1, th = symbols("b a y1 theta_p", positive=True)
yy = symbols("yy", positive=True)
F = integrate(gama * yy * sin(th) * b, (yy, y1, y1 + a))
yc = y1 + a / 2
assert simplify(F - gama * yc * sin(th) * b * a) == 0, "F_R = γ \\bar h A"
yR = integrate(gama * yy * sin(th) * b * yy, (yy, y1, y1 + a)) / F
assert simplify(yR - (yc + (b * a**3 / 12) / (yc * b * a))) == 0, "y_P = \\bar y + I_xc/(\\bar y A)"

# 06 e 07: Torricelli e o Venturi saem de Bernoulli com a continuidade
V, V1, V2, A1, A2, dp = symbols("V V1 V2 A1 A2 dp", positive=True)
assert solve(Eq(rho * g * h, rho * V**2 / 2), V) == [sqrt(2 * g * h)], "V = √(2gh)"
V2_sol = solve(Eq(dp, rho * V2**2 / 2 - rho * (V2 * A2 / A1)**2 / 2), V2)[0]
assert simplify(V2_sol**2 - 2 * dp / (rho * (1 - (A2 / A1)**2))) == 0, "Venturi: Q = A2 √(2Δp/(ρ(1 − (A2/A1)²)))"

# 08: cilindro no escoamento potencial; φ = U (r + R²/r) cos θ
r = symbols("r", positive=True)
phi = U * (r + R**2 / r) * cos(t)
Vs = (diff(phi, t) / r).subs(r, R)
assert simplify(Vs + 2 * U * sin(t)) == 0, "velocidade na superfície: |V_s| = 2U sen θ"
assert simplify(diff(phi, r).subs(r, R)) == 0, "a superfície do cilindro é uma linha de corrente"
Cp = 1 - (Vs / U)**2
assert simplify(Cp - (1 - 4 * sin(t)**2)) == 0, "C_p = 1 − 4 sen²θ"
assert integrate(Cp * cos(t), (t, 0, 2 * pi)) == 0 and integrate(Cp * sin(t), (t, 0, 2 * pi)) == 0, "d'Alembert"
assert set(solve(Eq(Cp, 0), t)) >= {pi / 6, 5 * pi / 6}, "C_p = 0 em 30° e 150°"

# 09 e 10: o escoamento no canto, u = 2x e v = -2y
x, x0, tt = symbols("x x0 t", positive=True)
f = Function("f")
assert dsolve(Eq(f(x).diff(x), -2 * f(x) / (2 * x)), f(x)).rhs.has(1 / x), "linha de corrente: xy = C"
xt = Function("xt")
assert simplify(dsolve(Eq(xt(tt).diff(tt), 2 * xt(tt)), xt(tt), ics={xt(0): x0}).rhs - x0 * exp(2 * tt)) == 0, "x = x0 e^(2t)"
uc, vc = 2 * x, -2 * y
ax_c, ay_c = uc * diff(uc, x) + vc * diff(uc, y), uc * diff(vc, x) + vc * diff(vc, y)
assert simplify(ax_c - 4 * x) == 0 and simplify(ay_c - 4 * y) == 0, "a = (4x, 4y) no canto"
# perfil laminar no tubo: Q = πR²u_max/2 e fluxo de quantidade de movimento 4/3 do uniforme
um = symbols("u_max", positive=True)
up = um * (1 - r**2 / R**2)
Q_tubo = integrate(up * 2 * pi * r, (r, 0, R))
M_tubo = integrate(up**2 * 2 * pi * r, (r, 0, R))
assert simplify(Q_tubo - pi * R**2 * um / 2) == 0, "Q = πR²u_max/2"
assert simplify(M_tubo / ((Q_tubo / (pi * R**2))**2 * pi * R**2) - Q(4, 3)) == 0, "β = 4/3 no perfil laminar"
q30 = {R: Q(2, 100), um: Q(1, 2)}

# 18 a 20: continuidade diferencial, função corrente e as soluções exatas de Navier-Stokes
u18 = 3 * x**2 - y**2
v18 = -integrate(diff(u18, x), y)
assert simplify(diff(u18, x) + diff(v18, y)) == 0 and v18.subs(y, 0) == 0, "v = -6xy pela continuidade"
psi = 2 * x * y
assert diff(psi, y) == uc and -diff(psi, x) == vc, "ψ = 2xy dá u = 2x, v = -2y"
G, hh, th7 = symbols("G hh theta7", positive=True)   # G = -dp/dx
uf = Function("uf")
couette = dsolve(Eq(uf(y).diff(y, 2), 0), uf(y), ics={uf(0): 0, uf(hh): U}).rhs
assert simplify(couette - U * y / hh) == 0, "Couette: u = U y/h"
poise = dsolve(Eq(mu * uf(y).diff(y, 2), -G), uf(y), ics={uf(0): 0, uf(hh): 0}).rhs
assert simplify(poise - G / (2 * mu) * y * (hh - y)) == 0, "Poiseuille plano"
assert simplify(poise.subs(y, hh / 2) - G * hh**2 / (8 * mu)) == 0 and simplify(integrate(poise, (y, 0, hh)) - G * hh**3 / (12 * mu)) == 0
u_tubo = G / (4 * mu) * (R**2 - r**2)
assert simplify(mu / r * diff(r * diff(u_tubo, r), r) + G) == 0 and u_tubo.subs(r, R) == 0, "Hagen-Poiseuille satisfaz NS"
Q_hp = integrate(u_tubo * 2 * pi * r, (r, 0, R))
assert simplify(Q_hp - pi * R**4 * G / (8 * mu)) == 0, "Q = πR⁴(-dp/dx)/8μ"
Dt, Vt = symbols("Dt Vt", positive=True)
G_de_V = solve(Eq(Vt, (Q_hp / (pi * R**2)).subs(R, Dt / 2)), G)[0]
assert simplify(G_de_V * Dt / (rho * Vt**2 / 2) * rho * Vt * Dt / mu) == 64, "f = 64/Re sai de Hagen-Poiseuille"
filme = dsolve(Eq(mu * uf(y).diff(y, 2), -rho * g * sin(th7)), uf(y), ics={uf(0): 0, uf(y).diff(y).subs(y, hh): 0}).rhs
assert simplify(filme - rho * g * sin(th7) / mu * (hh * y - y**2 / 2)) == 0, "filme: u = ρg sen θ (hy − y²/2)/μ"
q57 = {G: 2000, mu: Q(1, 2), hh: Q(1, 100)}
q60 = {rho: 900, mu: Q(9, 100), th7: pi / 6, hh: Q(2, 1000)}

# 21: teorema Pi no arrasto da esfera; colunas F, D, V, ρ, μ e linhas M, L, T
from sympy import Matrix
dim = Matrix([[1, 0, 0, 1, 1], [1, 1, 1, -3, -1], [-2, 0, -1, 0, -1]])
assert 5 - dim.rank() == 2, "5 grandezas e 3 dimensões: 2 grupos"
for grupo in ([-1, 2, 2, 1, 0], [0, 1, 1, 1, -1]):     # F/(ρV²D²) e ρVD/μ
    assert dim * Matrix(grupo) == Matrix([0, 0, 0]), f"grupo não adimensional: {grupo}"
assert Matrix([[1, 1, 0, 0, 1, 1, 0], [-1, 1, 1, 1, -3, -1, 1], [-2, -1, 0, 0, 0, -1, 0]]).rank() == 3, "q62: 7 − 3 = 4"

# 26: viscosidade em folgas finas (#93)
W_, Dp_, Rp_, Rc_, L_, V_, h_, w_, R_, th_ = symbols("W D_p R_p R_c L V h omega R theta_c", positive=True)
mu_lin = solve(Eq(W_, mu * V_ / h_ * pi * Dp_ * L_), mu)[0]
assert simplify(mu_lin - W_ * h_ / (pi * Dp_ * L_ * V_)) == 0, "pistão, perfil linear: μ = W h/(π D_p L V)"
rr = symbols("rr", positive=True)
A_, B_ = symbols("A_ B_")
u_an = A_ * log(rr) + B_                                  # (1/r) d/dr (r du/dr) = 0 na coroa
assert simplify(diff(rr * diff(u_an, rr), rr)) == 0
cte = solve([Eq(u_an.subs(rr, Rp_), V_), Eq(u_an.subs(rr, Rc_), 0)], [A_, B_])
tau_p = mu * diff(u_an.subs(cte), rr).subs(rr, Rp_)
mu_coroa = solve(Eq(W_, -tau_p * 2 * pi * Rp_ * L_), mu)[0]
assert simplify(mu_coroa - W_ * log(Rc_ / Rp_) / (2 * pi * L_ * V_)) == 0, "pistão na coroa: μ = W ln(R_c/R_p)/(2π L V)"
eps_ = symbols("epsilon", positive=True)                  # folga fina: as duas coincidem quando h/R_p → 0
assert simplify((mu_coroa.subs(Rc_, Rp_ * (1 + eps_)) / mu_lin.subs({Dp_: 2 * Rp_, h_: eps_ * Rp_})).series(eps_, 0, 1).removeO()) == 1
assert simplify(mu * w_ * R_ / h_ * 2 * pi * R_ * L_ * R_ - 2 * pi * mu * w_ * R_**3 * L_ / h_) == 0, "mancal: M = 2πμωR³L/h"
M_disco = integrate(mu * w_ * rr / h_ * rr * 2 * pi * rr, (rr, 0, R_))
assert simplify(M_disco - pi * mu * w_ * R_**4 / (2 * h_)) == 0, "disco: M = πμωR⁴/(2h)"
M_cone = integrate(mu * w_ * rr / (rr * sin(th_) / cos(th_)) * rr * 2 * pi * rr, (rr, 0, R_))
assert simplify(M_cone - 2 * pi * mu * w_ * R_**3 / (3 * sin(th_) / cos(th_))) == 0, "cone e placa: M = 2πμωR³/(3 tg θ)"

# 13 e P2: pás, foguete e os discos que espremem
rho_, Aj, Vj, uu, tt = symbols("rho A_j V_j u t", positive=True)
P_serie = rho_ * Aj * Vj * (Vj - uu) * uu * (1 - cos(th_))
assert solve(diff(P_serie, uu), uu) == [Vj / 2], "série de pás: potência máxima com u = V/2"
P_uma = rho_ * Aj * (Vj - uu)**2 * uu * (1 - cos(th_))
assert Vj / 3 in solve(diff(P_uma, uu), uu), "pá só: potência máxima com u = V/3"
m0_, md_, Ve_ = symbols("m_0 mdot V_e", positive=True)
V_fog = Ve_ * log(m0_ / (m0_ - md_ * tt)) - g * tt
assert simplify((m0_ - md_ * tt) * diff(V_fog, tt) - (md_ * Ve_ - (m0_ - md_ * tt) * g)) == 0, "foguete: V = V_e ln(m0/m) − g t"
h_fog = Ve_ * ((m0_ - md_ * tt) / md_ * log((m0_ - md_ * tt) / m0_) + tt) - g * tt**2 / 2
amostra = {Ve_: 2000, m0_: 2000, md_: 40, tt: 17}            # log de m/m0 com m < m0: confere num ponto qualquer
assert abs(float((diff(h_fog, tt) - V_fog).subs(amostra))) < 1e-9 and simplify(h_fog.subs(tt, 0)) == 0, "foguete: a altura integra a velocidade"
V0_ = symbols("V_0", positive=True)
assert simplify(solve(Eq(pi * rr**2 * V0_, 2 * pi * rr * h_ * symbols("Vr")), symbols("Vr"))[0] - V0_ * rr / (2 * h_)) == 0, "discos: V_r = V0 r/(2h)"

# P3: Couette entre cilindros coaxiais (viscosímetro)
Ri_, Re_c = symbols("R_i R_e", positive=True)
v_th = A_ * rr + B_ / rr
assert simplify(diff(diff(rr * v_th, rr) / rr, rr)) == 0, "v_θ = A r + B/r resolve Navier-Stokes em θ"
cte_c = solve([Eq(v_th.subs(rr, Ri_), w_ * Ri_), Eq(v_th.subs(rr, Re_c), 0)], [A_, B_])
tau_c = (mu * rr * diff(v_th.subs(cte_c) / rr, rr)).subs(rr, Ri_)
M_coax = simplify(-tau_c * 2 * pi * Ri_ * L_ * Ri_)
assert simplify(M_coax - 4 * pi * mu * w_ * L_ * Ri_**2 * Re_c**2 / (Re_c**2 - Ri_**2)) == 0, "M = 4πμωL R_i² R_e²/(R_e² − R_i²)"

# 2. Contas escritas: (onde, valor calculado, valor escrito, trecho que tem de estar no texto).
# "onde" é o id de uma unidade (o trecho fica no texto dela) ou de uma questão (no enunciado, nos critérios ou na
# resolução); assim as resoluções-modelo das discursivas também passam pelo SymPy
tau_ex = Q(30, 100) * Q(3, 2) / Q(2, 1000)
w = 1200 * 2 * pi / 60
R_eixo, D, L, folga = Q(25, 1000), Q(50, 1000), Q(1, 10), Q(1, 10000)
torque = Q(5, 100) * w * R_eixo / folga * pi * D * L * R_eixo

# q15: comporta inclinada a 60°, articulada na borda de cima
q15_y1 = 1 / sin(60 * graus)
q15_yc = q15_y1 + Q(3, 2)
q15_hc = q15_yc * sin(60 * graus)
q15_F = gama_agua * q15_hc * 6
q15_yR = q15_yc + Q(9, 2) / (q15_yc * 6)
q15_P = q15_F * (q15_yR - q15_y1) / 3
# q21: Venturi com manômetro de mercúrio
q21_dp = (Q(136, 10) - 1) * gama_agua * Q(2, 10)
q21_V2 = sqrt(2 * q21_dp / (1000 * Q(15, 16)))
q21_Q = pi / 4 * Q(75, 1000)**2 * q21_V2

# tópico 5
jato_m = 1000 * pi * Q(5, 100)**2 / 4 * 20          # jato de 5 cm a 20 m/s
q36_V = Q(3, 100) / (pi * Q(1, 10)**2 / 4)
q36_pA = 200000 * pi * Q(1, 10)**2 / 4
q42_V1 = Q(5, 100) / (pi * Q(15, 100)**2 / 4)
q42_V2 = Q(5, 100) / (pi * Q(1, 10)**2 / 4)
q42_hb = 320000 / gama_agua + (q42_V2**2 - q42_V1**2) / (2 * g) + Q(1, 2)

# tópico 6: fator de atrito turbulento (Haaland explícita; Colebrook por iteração de ponto fixo)
nu_agua = Q(1004, 10**9)


def haaland(e, Re):
    return (1 / (-Q(18, 10) * log((e / Q(37, 10))**Q(111, 100) + Q(69, 10) / Re, 10)))**2


def colebrook(e, Re):
    x = 8.0
    for _ in range(60):
        x = float(-2 * log(e / Q(37, 10) + Q(251, 100) * x / Re, 10))
    return 1 / x**2


def perda(f, L, D, V, K=0):
    return (f * L / D + K) * V**2 / (2 * g)


ex15_Re = Q(1, 10) * Q(2, 100) / nu_agua
ex15_f = 64 / ex15_Re
e_aco5 = Q(45, 1000) / 50
q48_Re = 2 * Q(5, 100) / nu_agua
q48_f = haaland(e_aco5, q48_Re)
assert perto(q48_f, colebrook(e_aco5, q48_Re), Q(2, 100)), "Haaland a menos de 2% de Colebrook"
q48_hL = perda(q48_f, 50, Q(5, 100), 2, 3)


def vazao_ex17():
    V = sqrt(2 * g * 10 / (Q(2, 100) * 100 / Q(5, 100) + Q(15, 10)))
    passos = [V]
    for _ in range(5):
        f17 = haaland(e_aco5, V * Q(5, 100) / nu_agua)
        V = sqrt(2 * g * 10 / (f17 * 100 / Q(5, 100) + Q(15, 10)))
        passos.append(V)
    return passos


ex17 = vazao_ex17()
q51_V = Q(1, 100) / (pi * Q(8, 100)**2 / 4)
q51_Re = q51_V * Q(8, 100) / nu_agua
q51_f = haaland(Q(45, 1000) / 80, q51_Re)
q51_hb = 25 + perda(q51_f, 200, Q(8, 100), q51_V, 4)

q66_Vm = 25 * 4 * Q(142, 160)    # Reynolds igual, com a viscosidade de cada ar na sua temperatura

# tópico 9: camada limite (perfil linear no volume de controle), arrasto e sustentação
nu_ar = Q(15, 10**6)
dl = symbols("dl", positive=True)
u_lin = U * y / dl
assert simplify(integrate(rho * (U - u_lin), (y, 0, dl)) - rho * U * dl / 2) == 0, "massa que sai por cima"
D_lin = rho * U**2 * dl - integrate(rho * u_lin**2, (y, 0, dl)) - rho * U * dl / 2 * U
assert simplify(D_lin - rho * integrate(u_lin * (U - u_lin), (y, 0, dl))) == 0 and simplify(D_lin - rho * U**2 * dl / 6) == 0, "D = ρU²δ/6"
q69 = {rho: Q(12, 10), U: 10, dl: Q(5, 1000)}
arrasto = lambda CD, rho_, V, A: CD * rho_ * V**2 / 2 * A
q72_F = arrasto(Q(32, 100), Q(12, 10), 30, Q(22, 10))
v_estol = lambda m, S, CL: sqrt(2 * m * g / (Q(1225, 1000) * S * CL))

contas = [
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
    ("q04", torque, 0.617, "0{,}617"),
    # tópico 2: força em superfícies planas
    ("05-forca-em-superficies-planas", gama_agua * 2 * 2, 39240, "39\\,240\\ \\text{N}"),
    ("05-forca-em-superficies-planas", 2 + Q(8, 12) / 4, 2.17, "2{,}17\\ \\text{m}"),
    ("05-forca-em-superficies-planas", (20000 + gama_agua * 2) * 2, 79200, "79{,}2\\ \\text{kN}"),
    ("q15", q15_hc, 2.299, "2{,}299\\ \\text{m}"),
    ("q15", q15_yc, 2.655, "2{,}655\\ \\text{m}"),
    ("q15", q15_F, 135321, "135\\,321\\ \\text{N}"),
    ("q15", q15_yR, 2.937, "2{,}937\\ \\text{m}"),
    ("q15", q15_yR - q15_y1, 1.783, "1{,}783\\ \\text{m}"),
    ("q15", q15_P, 80404, "80\\,404\\ \\text{N}"),
    ("q15", q15_P, 80400, "P \\approx 80{,}4\\ \\text{kN}"),
    # tópico 3: Bernoulli
    ("06-equacao-de-bernoulli", Q(12, 10) * 50**2 / 2, 1500, "= 1500\\ \\text{Pa}"),
    ("07-pitot-venturi-e-jatos", sqrt(2 * g * 3), 7.67, "7{,}67\\ \\text{m/s}"),
    ("07-pitot-venturi-e-jatos", sqrt(2 * 15000 / (1000 * Q(15, 16))), 5.66, "5{,}66\\ \\text{m/s}"),
    ("07-pitot-venturi-e-jatos", pi / 4 * Q(5, 100)**2 * sqrt(32) * 1000, 11.1, "11{,}1\\ \\text{L/s}"),
    ("08-escoamento-em-torno-do-cilindro", Q(12, 10) * 10**2 / 2, 60, "= 60\\ \\text{Pa}"),
    ("08-escoamento-em-torno-do-cilindro", 60 * (1 - 4), -180, "-180\\ \\text{Pa}"),
    ("q18", sqrt(2 * g * 4), 8.86, "8{,}86\\ \\text{m/s}"),
    ("q20", sqrt(2 * 1200), 176 / Q(36, 10), "176\\ \\text{km/h}"),
    ("q21", q21_dp, 24721, "24\\,721\\ \\text{Pa}"),
    ("q21", q21_V2, 7.26, "7{,}26\\ \\text{m/s}"),
    ("q21", q21_Q * 1000, 32.1, "32{,}1\\ \\text{L/s}"),
    # tópico 4: cinemática
    ("10-aceleracao-e-vazao", sqrt(ax_c.subs(x, 1)**2 + ay_c.subs(y, 1)**2), 5.66, "5{,}66\\ \\text{m/s}^2"),
    ("10-aceleracao-e-vazao", pi / 4 * Q(1, 10)**2 * 2, 0.0157, "0{,}0157\\ \\text{m}^3/\\text{s}"),
    ("10-aceleracao-e-vazao", pi / 4 * Q(1, 10)**2 * 2 * 1000, 15.7, "15{,}7\\ \\text{kg/s}"),
    ("10-aceleracao-e-vazao", 2 * 2**2, 8, "vai a $8\\ \\text{m/s}$"),
    ("q27", log(5) / 2, 0.805, "0{,}805\\ \\text{s}"),
    ("q30", Q_tubo.subs(q30) * 1000, 0.314, "0{,}314\\ \\text{L/s}"),
    ("q30", 1000 * M_tubo.subs(q30), 0.105, "0{,}105\\ \\text{N}"),
    ("q30", (1000 * (um / 2)**2 * pi * R**2).subs(q30), 0.0785, "0{,}0785\\ \\text{N}"),
    # tópico 5: volume de controle
    ("11-transporte-de-reynolds-e-massa", Q(15, 10) / (1000 * Q(1, 2)), 0.003, "0{,}003\\ \\text{m/s}"),
    ("12-quantidade-de-movimento", jato_m, 39.3, "39{,}3\\ \\text{kg/s}"),
    ("12-quantidade-de-movimento", jato_m * 20, 785, "785\\ \\text{N}"),
    ("q36", q36_V, 3.82, "3{,}82\\ \\text{m/s}"),
    ("q36", 30 * q36_V, 114.6, "114{,}6\\ \\text{N}"),
    ("q36", q36_pA, 1570.8, "1570{,}8\\ \\text{N}"),
    ("q36", 30 * q36_V + q36_pA, 1685, "F_y \\approx +1685\\ \\text{N}"),
    ("q36", sqrt(2) * (30 * q36_V + q36_pA), 2383, "2383\\ \\text{N}"),
    ("13-volume-de-controle-movel", jato_m * Q(15, 20), 29.5, "29{,}5\\ \\text{kg/s}"),
    ("13-volume-de-controle-movel", jato_m * Q(15, 20) * 15, 442, "442\\ \\text{N}"),
    ("13-volume-de-controle-movel", jato_m * Q(15, 20) * 15 * 5, 2210, "2{,}21\\ \\text{kW}"),
    ("13-volume-de-controle-movel", Q(20000, 1000) - g, 10.19, "10{,}19\\ \\text{m/s}^2"),
    ("q38", 1000 * Q(2, 1000) * 25 * 2 * 15, 1500, "1500\\ \\text{N}"),
    ("q39", Q(7500, 500) - g, 5.19, "5{,}19\\ \\text{m/s}^2"),
    ("q39", Q(7500, 400) - g, 8.94, "8{,}94\\ \\text{m/s}^2"),
    ("14-equacao-da-energia", gama_agua * Q(2, 100) * 35, 6867, "6867\\ \\text{W}"),
    ("14-equacao-da-energia", gama_agua * Q(2, 100) * 35 / Q(3, 4), 9156, "9156\\ \\text{W}"),
    ("q42", q42_V1, 2.83, "2{,}83\\ \\text{m/s}"),
    ("q42", q42_V2, 6.37, "6{,}37\\ \\text{m/s}"),
    ("q42", 320000 / gama_agua, 32.62, "32{,}62"),
    ("q42", (q42_V2**2 - q42_V1**2) / (2 * g), 1.66, "1{,}66"),
    ("q42", q42_hb, 34.8, "34{,}8\\ \\text{m}"),
    ("q42", gama_agua * Q(5, 100) * q42_hb / Q(8, 10), 21323, "21\\,323\\ \\text{W}"),
    # tópico 6: tubulações
    ("15-reynolds-e-perda-de-carga", ex15_Re, 1992, "\\approx 1992$"),
    ("15-reynolds-e-perda-de-carga", ex15_f, 0.0321, "0{,}0321"),
    ("15-reynolds-e-perda-de-carga", perda(ex15_f, 10, Q(2, 100), Q(1, 10)) * 1000, 8.19, "8{,}19\\ \\text{mm}"),
    ("16-moody-e-perdas-localizadas", q48_Re, 99600, "Re \\approx 99\\,600"),
    ("16-moody-e-perdas-localizadas", q48_f, 0.0216, "f \\approx 0{,}0216"),
    ("16-moody-e-perdas-localizadas", colebrook(e_aco5, q48_Re), 0.0218, "Colebrook, $0{,}0218$"),
    ("17-sistemas-de-tubulacoes", ex17[0], 2.17, "V \\approx 2{,}17\\ \\text{m/s}"),
    ("17-sistemas-de-tubulacoes", ex17[0] * Q(5, 100) / nu_agua, 108000, "Re \\approx 108\\,000"),
    ("17-sistemas-de-tubulacoes", haaland(e_aco5, ex17[0] * Q(5, 100) / nu_agua), 0.0215, "f \\approx 0{,}0215"),
    ("17-sistemas-de-tubulacoes", ex17[-1], 2.10, "V \\approx 2{,}10\\ \\text{m/s}"),
    ("17-sistemas-de-tubulacoes", ex17[-1] * pi * Q(5, 100)**2 / 4 * 1000, 4.12, "Q \\approx 4{,}12\\ \\text{L/s}"),
    ("q48", q48_f * 50 / Q(5, 100) * 4 / (2 * g), 4.41, "4{,}41\\ \\text{m}"),
    ("q48", 3 * 4 / (2 * g), 0.61, "0{,}61\\ \\text{m}"),
    ("q48", q48_hL, 5.02, "5{,}02\\ \\text{m}"),
    ("q48", gama_agua * q48_hL / 1000, 49.2, "49{,}2\\ \\text{kPa}"),
    ("q48", gama_agua * perda(colebrook(e_aco5, q48_Re), 50, Q(5, 100), 2, 3) / 1000, 49.7, "49{,}7\\ \\text{kPa}"),
    ("q51", q51_V, 1.99, "1{,}99\\ \\text{m/s}"),
    ("q51", q51_Re, 158500, "158\\,500"),
    ("q51", q51_f, 0.0193, "f \\approx 0{,}0193"),
    ("q51", perda(q51_f, 200, Q(8, 100), q51_V), 9.76, "9{,}76\\ \\text{m}"),
    ("q51", q51_hb, 35.6, "h_{\\text{bomba}} \\approx 35{,}6\\ \\text{m}"),
    ("q51", gama_agua * Q(1, 100) * q51_hb / Q(7, 10), 4984, "4984\\ \\text{W}"),
    # tópico 7: Navier-Stokes
    ("q57", poise.subs(y, hh / 2).subs(q57), 0.05, "= 0{,}05\\ \\text{m/s}"),
    ("q57", integrate(poise, (y, 0, hh)).subs(q57), 3.33e-4, "3{,}33 \\times 10^{-4}\\ \\text{m}^2/\\text{s}"),
    ("q60", filme.subs(y, hh).subs(q60), 0.0981, "0{,}0981\\ \\text{m/s}"),
    ("q60", integrate(filme, (y, 0, hh)).subs(q60), 1.31e-4, "1{,}31 \\times 10^{-4}\\ \\text{m}^2/\\text{s}"),
    # tópico 8: semelhança
    ("22-modelos-e-semelhanca", 30 * 5 * Q(10, 10**7) / Q(15, 10**6), 10, "= 10\\ \\text{m/s}$"),
    ("22-modelos-e-semelhanca", 30 * 5, 150, "seriam $150\\ \\text{m/s}$"),
    ("22-modelos-e-semelhanca", 1000 * Q(12, 10000) * 3**2 * 5**2, 270, "= 270\\ \\text{N}"),
    ("q66", q66_Vm, 88.75, "88{,}75\\ \\text{m/s}"),
    ("q66", q66_Vm / 337, 0.263, "Ma \\approx 0{,}263"),
    ("q66", 400 * Q(1164, 1247) * (25 / q66_Vm)**2 * 16, 474, "474\\ \\text{N}"),
    # tópico 9: escoamento externo
    ("23-camada-limite", 5 / nu_ar, 3.33e5, "3{,}33 \\times 10^5"),
    ("23-camada-limite", 5 / sqrt(5 / nu_ar) * 1000, 8.66, "8{,}66\\ \\text{mm}"),
    ("q69", (rho * U * dl / 2).subs(q69), 0.03, "= 0{,}03\\ \\text{kg/s}"),
    ("q69", (rho * U**2 * dl / 6).subs(q69), 0.1, "= 0{,}1\\ \\text{N/m}"),
    ("24-arrasto", arrasto(Q(3, 10), Q(12, 10), 30, 2), 324, "= 324\\ \\text{N}"),
    ("24-arrasto", arrasto(Q(3, 10), Q(12, 10), 30, 2) * 30, 9720, "= 9720\\ \\text{W}"),
    ("24-arrasto", arrasto(Q(3, 10), Q(12, 10), 40, 2), 576, "F_A = 576\\ \\text{N}"),
    ("24-arrasto", arrasto(Q(3, 10), Q(12, 10), 40, 2) * 30, 17280, "17\\,280\\ \\text{W}"),
    ("q72", q72_F, 380.2, "380{,}2\\ \\text{N}"),
    ("q72", q72_F * 25, 9504, "9504\\ \\text{W}"),
    ("q72", q72_F * 10**5 / 10**6, 38.0, "38{,}0\\ \\text{MJ}"),
    ("q72", q72_F * 10**5 / Q(3, 10) / 10**6, 126.7, "126{,}7\\ \\text{MJ}"),
    ("q72", q72_F * 10**5 / Q(3, 10) / (32 * 10**6), 3.96, "3{,}96\\ \\text{L}"),
    ("25-sustentacao", 2 * pi * 5 * graus, 0.55, "cerca de $0{,}55$"),
    ("25-sustentacao", v_estol(1000, 16, Q(16, 10)), 25.0, "25{,}0\\ \\text{m/s}"),
    ("25-sustentacao", v_estol(1000, 16, Q(16, 10)) * Q(36, 10), 90, "Cerca de $90\\ \\text{km/h}$"),
    ("q75", v_estol(1200, 18, Q(15, 10)) * Q(36, 10), 96, "cerca de $96\\ \\text{km/h}$"),
]


# unidade 26, unidade 13 e as questões dos blocos (#93)
mu26_lin = 3 * Q(2, 10000) / (pi * Q(6, 100) * Q(8, 100) * Q(8, 10))
mu26_ex = 3 * log(Q(302, 300)) / (2 * pi * Q(8, 100) * Q(8, 10))
dw26 = 200 * 2 * pi / 60
q78_lin = 5 * Q(5, 1000) / (pi * Q(9, 100) * Q(6, 100) * Q(3, 2))
q78_cor = 5 * log(Q(50, 45)) / (2 * pi * Q(6, 100) * Q(3, 2))
q79_F = gama_agua * Q(11, 4) * Q(3, 2)
q79_yP = Q(11, 4) + Q(9, 32) / (Q(11, 4) * Q(3, 2))
q79_P = (q79_F * (q79_yP - 2) + 20000 * Q(3, 2) * Q(3, 4)) / Q(3, 2)
q84_F = gama_agua * Q(13, 2) * Q(9, 10)
q84_yP = Q(13, 2) + Q(3, 40) / (Q(13, 2) * Q(9, 10))
q85_p1 = gama_agua * (Q(136, 10) * Q(14, 100) - Q(6, 100))
q85_V2 = sqrt(2 * q85_p1 / (1000 * Q(15, 16)))
q85_Q = pi / 4 * Q(4, 100)**2 * q85_V2
q85_F = 1000 * q85_Q * q85_V2 * (1 - cos(60 * graus))
q88_Vb = 2000 * log(Q(5, 2)) - g * 30
q88_h = 2000 * (20 * log(Q(2, 5)) + 30) - g * 30**2 / 2


def iterar_vazao(dz, L, D, e, nu, K=0):
    """vazão entre reservatórios com a perda distribuída (Colebrook), por ponto fixo."""
    f = Q(2, 100)
    for _ in range(40):
        V = sqrt(2 * g * dz / (f * L / D + K))
        f = colebrook(e / D, V * D / nu)
    return V, f


q92_V, q92_f = iterar_vazao(10, 200, Q(1, 10), Q(45, 10**6), Q(1, 10**6))
q94_w = 120 * 2 * pi / 60
q94_mu = Q(5, 100) * (Q(33, 1000)**2 - Q(30, 1000)**2) / (4 * pi * q94_w * Q(1, 10) * Q(30, 1000)**2 * Q(33, 1000)**2)
q94_lin = Q(5, 100) * Q(3, 1000) / (2 * pi * Q(30, 1000)**3 * q94_w * Q(1, 10))
contas += [
    ("26-viscosidade-em-folgas-finas", mu26_lin, 0.0497, "0{,}0497\\ \\text{Pa}\\cdot\\text{s}"),
    ("26-viscosidade-em-folgas-finas", mu26_ex, 0.0496, "0{,}0496\\ \\text{Pa}\\cdot\\text{s}"),
    ("26-viscosidade-em-folgas-finas", round(float((mu26_lin - mu26_ex) / mu26_ex * 100), 2), 0.33, "o erro é de 0,33%"),
    ("26-viscosidade-em-folgas-finas", dw26, 20.9, "20{,}9\\ \\text{rad/s}"),
    ("26-viscosidade-em-folgas-finas", pi * Q(3, 10) * dw26 * Q(1, 10)**4 / (2 * Q(2, 1000)), 0.493, "0{,}493\\ \\text{N}\\cdot\\text{m}"),
    ("13-volume-de-controle-movel", 2000 * log(2) - g * 50, 896, "896\\ \\text{m/s}"),
    ("q78", q78_lin, 0.982, "0{,}982\\ \\text{Pa}\\cdot\\text{s}"),
    ("q78", q78_cor, 0.932, "0{,}932\\ \\text{Pa}\\cdot\\text{s}"),
    ("q78", round(float((q78_lin - q78_cor) / q78_cor * 100), 1), 5.5, "cerca de 5,5%"),
    ("q79", q79_F / 1000, 40.5, "40{,}5\\ \\text{kN}"),
    ("q79", q79_yP, 2.818, "2{,}818\\ \\text{m}"),
    ("q79", q79_P / 1000, 37.1, "37{,}1\\ \\text{kN}"),
    ("q84", q84_F / 1000, 57.4, "57{,}4\\ \\text{kN}"),
    ("q84", q84_yP, 6.513, "6{,}513\\ \\text{m}"),
    ("q84", q84_F * Q(45, 100) / Q(8, 10) / 1000, 32.3, "32{,}3\\ \\text{kN}"),
    ("q85", q85_p1 / 1000, 18.1, "18{,}1\\ \\text{kPa}"),
    ("q85", q85_V2, 6.21, "6{,}21\\ \\text{m/s}"),
    ("q85", q85_Q * 1000, 7.81, "7{,}81\\ \\text{L/s}"),
    ("q85", q85_F, 24.2, "24{,}2\\ \\text{N}"),
    ("q88", Q(40 * 2000, 2000) - g, 30.2, "30{,}2\\ \\text{m/s}^2"),
    ("q88", q88_Vb, 1538, "1538\\ \\text{m/s}"),
    ("q88", q88_h / 1000, 18.9, "18{,}9\\ \\text{km}"),
    ("q92", q92_f, 0.0183, "0{,}0183"),
    ("q92", q92_V, 2.31, "2{,}31\\ \\text{m/s}"),
    ("q92", pi / 4 * Q(1, 10)**2 * q92_V * 1000, 18.2, "18{,}2\\ \\text{L/s}"),
    ("q94", q94_mu, 0.611, "0{,}611\\ \\text{Pa}\\cdot\\text{s}"),
    ("q94", q94_lin, 0.704, "0{,}704\\ \\text{Pa}\\cdot\\text{s}"),
]

# as fórmulas dos resumos (conferidas acima, na seção 1, ou nas unidades) têm de estar escritas neles
FORMULAS_RESUMO = {
    "p1": ["\\mu = \\dfrac{W h}{\\pi D_p L V}", "\\mu = \\dfrac{W \\ln(R_c/R_p)}{2\\pi L V}", "M = \\dfrac{2\\pi\\mu\\omega R^3 L}{h}",
           "M = \\dfrac{\\pi\\mu\\omega R^4}{2h}", "F_R = \\gamma\\,\\bar h\\,A", "y_P = \\bar y + \\dfrac{\\bar I_x}{\\bar y\\,A}",
           "V = \\sqrt{2gh}", "V_s = 2U\\,\\operatorname{sen}\\,\\theta"],
    "p2": ["F = \\dot m V (1 - \\cos\\theta)", "máxima com $u = V/2$", "V = V_e \\ln\\dfrac{m_0}{m} - g t",
           "h_{\\text{bomba}} = \\dfrac{p_2}{\\gamma}"],
    "p3": ["h_L = f\\,\\dfrac{L}{D}\\,\\dfrac{V^2}{2g}", "f = \\dfrac{64}{Re}", "Q = \\dfrac{\\pi D^4\\, \\Delta p}{128\\, \\mu L}",
           "M = \\dfrac{4\\pi\\mu\\omega L R_i^2 R_e^2}{R_e^2 - R_i^2}", "\\delta = \\dfrac{5{,}00\\, x}{\\sqrt{Re_x}}",
           "C_{Af} = \\dfrac{1{,}328}{\\sqrt{Re_L}}", "C_{Af} = \\dfrac{0{,}074}{Re_L^{1/5}}", "F_A = C_A A_p \\dfrac{\\rho V^2}{2}"],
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
    "q02": Q(10, 100) * Q(1, 2) / Q(1, 1000),
    "q03": (Q(2, 10) + Q(4, 10)) * 1 / Q(1, 1000) * Q(3, 10),
    "q04": torque * w,
    "q06": Q(85, 100) * gama_agua,
    "q07": (220000 + 100000) * Q(25, 1000) / (R_ar * Q(30015, 100)),
    "q09": 1025 * g * 10 / 1000,
    "q10": (Q(8, 10) * gama_agua * 2 + gama_agua * 3) / 1000,
    "q11": patm / gama_agua,
    "q12": gama_agua * (Q(136, 10) * Q(2, 10) + Q(9, 10) * Q(4, 10) - Q(3, 10)) / 1000,
    "q14": gama_agua * Q(3, 4) * Q(9, 4) / 1000,
    "q17": Q(12, 10) * 30**2 / 2,
    "q18": (gama_agua * 3 - 1000 * (sqrt(2 * g * 4) / 4)**2 / 2) / 1000,
    "q20": sqrt(2 * 1200 / 1),
    "q23": Q(12, 10) * 20**2 / 2 * (1 - 4 * sin(45 * graus)**2),
    "q26": Q(3, 3),
    "q27": log(5) / 2,
    "q29": sqrt(ax_c.subs(x, 2)**2 + ay_c.subs(y, 1)**2),
    "q32": (Q(3, 1000) - Q(1, 1000)) / (pi / 4) * 1000,
    "q33": 10 * Q(2, 100) - integrate(10 * y / Q(2, 100), (y, 0, Q(2, 100))),
    "q35": 1000 * pi * Q(3, 100)**2 / 4 * 15**2,
    "q38": 1000 * Q(2, 1000) * 25 * 2 * (25 - 10) * 10 / 1000,
    "q41": Q(9, 10) * gama_agua * 2 * 50 / 1000,
    "q44": 2300 * nu_agua / Q(4, 100) * 100,
    "q45": Q(64, 100) * 20 / Q(2, 100) * 900 * Q(1, 2)**2 / 2 / 1000,
    "q47": 5 * 3**2 / (2 * g),
    "q50": 30 * Q(2, 3),
    "q53": v18.subs({x: 1, y: 2}),
    "q54": psi.subs({x: 2, y: 2}) - psi.subs({x: 1, y: 1}),
    "q59": Q_hp.subs({G: 8000, mu: Q(1, 10), R: Q(5, 1000)}) * 10**6,
    "q62": 7 - 3,
    "q65": 10 * sqrt(Q(1, 25)),
    "q68": 5 * Q(1, 2) / sqrt(3 * Q(1, 2) / nu_ar) * 1000,
    "q71": arrasto(Q(47, 100), Q(12, 10), 20, pi * Q(11, 100)**2),
    "q74": arrasto(Q(1, 2), Q(1225, 1000), 60, 20) / 1000,
    "q75": v_estol(1200, 18, Q(15, 10)),
}
q93_V = Q(3, 100) / (pi / 4 * Q(15, 100)**2)
q93_f = colebrook(Q(45, 10**6) / Q(15, 100), q93_V * Q(15, 100) / Q(1, 10**6))
q93_h = 25 + (q93_f * 150 / Q(15, 100) + 5) * q93_V**2 / (2 * g)
q97_C = Q(74, 1000) / (4 * 2 / Q(1, 10**6))**Q(1, 5)
respostas.update({
    "q76": pi * Q(1, 10) * (500 * 2 * pi / 60) * Q(1, 10)**4 / (2 * Q(5, 10000)),
    "q77": pi * Q(1, 4) * (150 * 2 * pi / 60) * Q(15, 100)**4 / (2 * Q(15, 10000)),
    "q80": 3 * Q(8, 100) * sin(graus) / cos(graus) / (2 * pi * 20 * Q(5, 100)**3),
    "q81": pi / 4 * Q(1, 10)**2 * sqrt(2 * g * Q(1, 4) * (Q(136, 10) - 1) / (1 - Q(1, 16))) * 1000,
    "q82": sqrt(2 * g * 3 * (Q(12, 10) - Q(7, 10)) / Q(7, 10)),
    "q83": 120 + 20**2 / (2 * g) + 35,
    "q86": 1000 * Q(5, 1000) * 30 * 15 * 15 * (1 - cos(165 * graus)) / 1000,
    "q87": (1000 * ((Q(2, 100) / (pi / 4 * Q(4, 100)**2))**2 - (Q(2, 100) / (pi / 4 * Q(1, 10)**2))**2) / 2 * pi / 4 * Q(1, 10)**2
            - 20 * (Q(2, 100) / (pi / 4 * Q(4, 100)**2) - Q(2, 100) / (pi / 4 * Q(1, 10)**2))),
    "q89": Q(85, 100) * gama_agua * Q(5, 100) * (30 - 4) / 1000,
    "q90": gama_agua * (-2 - 2 * Q(5, 4)) / 1000,
    "q91": Q(1, 100) * Q(5, 100) / (2 * Q(5, 1000)),
    "q93": gama_agua * Q(3, 100) * q93_h / Q(3, 4) / 1000,
    "q95": (128 * Q(1, 10) * 10 * Q(2, 10**5) / (pi * Q(1, 100)**4) + 900 * g * 10 * sin(30 * graus)) / 1000,
    "q96": Q(32, 1000) * 16 * Q(1, 2) * 1 * 60**2 * 60 / 1000,
    "q97": 2 * q97_C * Q(1, 2) * 1000 * 4**2 * 2 * 2 * 4,
    "q98": 2 * 10 * Q(554, 1000) / Q(131, 100),
    "q99": 20 + Q(5, 100) * 2 / 2 / Q(1, 2),
})

# o formato das questões (ids, níveis, alternativas, critérios) é conferido pelo ferramentas/pacote.py; aqui, só as
# contas: toda numérica tem resposta conferida, e toda discursiva tem ao menos uma conta da resolução conferida
numericas = {i for i, q in QUESTOES.items() if q["tipo"] == "numero"}
assert numericas == set(respostas), f"numéricas sem conta: {numericas - set(respostas)}; contas sem questão: {set(respostas) - numericas}"
for i in numericas:
    assert perto(QUESTOES[i]["resposta"]["valor"], respostas[i]), (i, QUESTOES[i]["resposta"]["valor"], float(respostas[i]))
discursivas = {i for i, q in QUESTOES.items() if q["tipo"] == "discursiva"}
simbolicas = {"q24"}   # discursivas só simbólicas, conferidas na seção 1 (o cilindro)
sem_conta = discursivas - simbolicas - {onde for onde, *_ in contas}
assert not sem_conta, f"discursivas sem conta no SymPy: {sem_conta}"

print(f"SEM0403: {len(contas)} contas escritas, {len(respostas)} respostas numéricas e {len(discursivas)} discursivas conferidas no SymPy.")
