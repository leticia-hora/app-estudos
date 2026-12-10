A equação $p = p_0 + \gamma h$ vira instrumento de medida: uma coluna de líquido mede pressão.

## O barômetro

Num tubo fechado em cima, cheio de mercúrio e virado numa cuba, o mercúrio desce até a pressão no topo ser quase zero (só o vapor de mercúrio, que se despreza). A atmosfera segura a coluna:

$$p_{\text{atm}} = \gamma_{\text{Hg}}\, h$$

Com $SG = 13{,}6$ e $p_{\text{atm}} = 101{,}325\ \text{kPa}$, a coluna tem $h \approx 0{,}759\ \text{m}$: os famosos $760\ \text{mm}$ de mercúrio. Com água, ela passaria de $10\ \text{m}$. É por isso que o barômetro usa mercúrio.

## O manômetro de tubo em U

![Um tubo em U com mercúrio no fundo, ligado a um tanque de água no ponto A. Do ponto A, desce-se h1 em água até o mercúrio; do outro lado, o mercúrio sobe h2 até a superfície aberta para a atmosfera.](../figuras/manometro-u.svg)

Para somar as colunas, use uma regra de caminhada. Comece num ponto de pressão conhecida e percorra o tubo até o outro:
- **descendo** uma altura $h$ num fluido, some $\gamma h$;
- **subindo**, subtraia $\gamma h$;
- ao mudar de fluido, troque o $\gamma$.

Na figura, saindo de A e chegando à superfície aberta (pressão manométrica zero):

$$p_A + \gamma_{\text{água}}\, h_1 - \gamma_{\text{Hg}}\, h_2 = 0$$

**Exemplo.** Com $h_1 = 0{,}10\ \text{m}$, $h_2 = 0{,}15\ \text{m}$, $\gamma_{\text{água}} = 9810\ \text{N/m}^3$ e $SG_{\text{Hg}} = 13{,}6$:

$$p_A = 13{,}6 \cdot 9810 \cdot 0{,}15 - 9810 \cdot 0{,}10 \approx 19\,031\ \text{Pa} \approx 19{,}0\ \text{kPa}$$

Esse é o valor manométrico. A pressão absoluta soma a atmosfera.

**Para guardar:** a mesma regra resolve qualquer manômetro, inclusive o **diferencial**, que liga dois tubos e mede a diferença $p_A - p_B$. Nos trechos com gás, o $\gamma$ é tão pequeno que a coluna costuma ser desprezada.
