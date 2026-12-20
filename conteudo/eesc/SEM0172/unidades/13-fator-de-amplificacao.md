Com amortecimento, a equação do movimento forçado é

$$m\ddot x + c\dot x + kx = F_0\cos\omega t$$

e a resposta permanente é $x_p = X\cos(\omega t - \phi)$, com

$$\frac{X}{\delta_{\text{est}}} = \frac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$

$$\operatorname{tg}\phi = \frac{2\zeta r}{1 - r^2}$$

A razão $X/\delta_{\text{est}}$ é o **fator de amplificação**. Com as grandezas do sistema, a mesma amplitude é $X = F_0/\sqrt{(k - m\omega^2)^2 + (c\omega)^2}$, a forma que aparece em várias provas.

![Fator de amplificação em função da razão de frequências r, para fatores de amortecimento de 0 a 1. Todas as curvas começam em 1. Com pouco amortecimento, há um pico alto perto de r igual a 1; o pico cai e se desloca um pouco para a esquerda quando o amortecimento aumenta; para r grande, todas caem para zero.](../figuras/curva-amplificacao.svg)

## O que a curva mostra
- Para $r \to 0$, o fator vale 1: a força lenta só deforma a mola.
- Perto de $r = 1$, é o amortecimento que limita a amplitude. Na ressonância, $X/\delta_{\text{est}} = 1/(2\zeta)$, o **fator de qualidade** $Q$.
- O pico exato fica um pouco antes, em $r = \sqrt{1 - 2\zeta^2}$, e vale $\dfrac{1}{2\zeta\sqrt{1 - \zeta^2}}$. Para $\zeta > 1/\sqrt2$, não há pico.
- Para $r$ grande, o fator cai como $1/r^2$, e o amortecimento quase não importa.

## A fase

A resposta atrasa $\phi$ em relação à força: $\phi$ vai de $0$ (força lenta) a $180°$ (força rápida) e passa por $90°$ **exatamente na ressonância**, qualquer que seja $\zeta$. Nos ensaios, a fase de $90°$ é o jeito mais seguro de achar a frequência natural.

## Medir o amortecimento na ressonância

Na ressonância, $k - m\omega^2 = 0$, e só o amortecedor segura a força: $X = F_0/(c\,\omega_n)$. Medindo a amplitude e a frequência na ressonância, sai

$$c = \frac{F_0}{X\,\omega_n}$$

**Exemplo.** Uma máquina de $200\ \text{kg}$ sobre apoios de $500\ \text{kN/m}$, com $\zeta = 0{,}05$, sofre uma força de $1\ \text{kN}$ a $40\ \text{rad/s}$. Com $\omega_n = 50\ \text{rad/s}$, $r = 0{,}8$ e $\delta_{\text{est}} = 2\ \text{mm}$, vem $(1 - r^2)^2 = 0{,}1296$ e $(2\zeta r)^2 = 0{,}0064$:

$$\frac{X}{\delta_{\text{est}}} = \frac{1}{\sqrt{0{,}1296 + 0{,}0064}} \approx 2{,}71$$

e $X \approx 5{,}42\ \text{mm}$. Se a força passasse lentamente pela ressonância, a amplitude chegaria a $\delta_{\text{est}}/(2\zeta) = 20\ \text{mm}$.
