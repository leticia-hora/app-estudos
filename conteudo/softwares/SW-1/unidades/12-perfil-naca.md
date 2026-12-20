Os perfis NACA de 4 dígitos foram definidos pelo NACA, o antecessor da NASA, nos anos 1930, e são um bom começo porque têm fórmula. No **NACA MPXX**:
- **M** é a curvatura máxima, em porcentagem da corda;
- **P** é onde ela fica, em décimos da corda;
- **XX** é a espessura máxima, em porcentagem da corda.

O **NACA 2412** tem curvatura de 2% em 40% da corda e espessura de 12%. O **NACA 0012** é simétrico, sem curvatura.

![Perfil NACA 2412: a corda em linha tracejada, do bordo de ataque ao de fuga, a linha média um pouco acima dela, com a curvatura máxima de 2% em 40% da corda, e a espessura de 12% distribuída em volta da linha média](../figuras/perfil-naca.svg)

## A espessura
Com $x$ em fração da corda ($0 \le x \le 1$) e $t$ a espessura máxima em fração da corda ($t = 0{,}12$ no 0012), a meia espessura é

$$\begin{aligned} y_t = 5t\,\big(&0{,}2969\sqrt{x} - 0{,}1260x \\ &- 0{,}3516x^2 + 0{,}2843x^3 \\ &- 0{,}1015x^4\big) \end{aligned}$$

Ela é máxima perto de $x = 0{,}30$. No NACA 0012 com corda de 200 mm, em $x = 0{,}3$: $y_t \approx 0{,}0600 \cdot 200 = 12{,}0\ \text{mm}$, ou 24 mm de espessura total.

## A linha média
Com $m$ a curvatura máxima e $p$ a posição dela, a linha média é, para $x \le p$,

$$y_c = \frac{m}{p^2}\left(2px - x^2\right)$$

e, para $x > p$,

$$y_c = \frac{m}{(1-p)^2}\left(1 - 2p + 2px - x^2\right)$$

No 2412 ($m = 0{,}02$ e $p = 0{,}4$), a linha média sobe até $y_c = 0{,}02c$ em $x = 0{,}4$: 4 mm numa corda de 200 mm. A espessura é aplicada perpendicular à linha média.

## Os pontos no CATIA
- Gere de 30 a 60 pontos de cada lado, mais juntos perto do bordo de ataque, com $x = \frac{1}{2}(1 - \cos\beta)$ e $\beta$ de 0 a $\pi$, numa planilha ou com o programa da trilha de Python.
- No **Generative Shape Design**, a planilha de macro que vem com o CATIA (**GSD_PointSplineLoftFromExcel.xls**) cria os pontos e a **Spline** a partir das coordenadas. Sem ela, crie os pontos com **Point** (pelas coordenadas) e passe uma **Spline** por eles.
- Com o coeficiente 0,1015, o bordo de fuga fica com uma pequena espessura; feche com uma linha reta entre os dois últimos pontos.
