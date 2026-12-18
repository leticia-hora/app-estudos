Com Darcy, Moody e as perdas localizadas, dá para resolver um sistema inteiro. A equação da energia entre dois pontos conhecidos (quase sempre as superfícies de dois reservatórios) amarra tudo.

## Os três tipos de problema

- **Achar a perda ou a pressão**, com a vazão e o tubo dados: calcule $V$, $Re$, $f$ e $h_L$ direto.
- **Achar a vazão**, com a perda disponível e o tubo dados: $V$ é desconhecida, então $Re$ e $f$ também. É preciso **iterar**.
- **Achar o diâmetro**, com a vazão e a perda dadas: também se itera, agora em $D$.

## Iterando para achar a vazão

**Exemplo.** Dois reservatórios com $10\ \text{m}$ de desnível são ligados por $100\ \text{m}$ de tubo de aço comercial de $5\ \text{cm}$ ($\varepsilon/D = 0{,}0009$), com entrada e saída ($\sum K = 1{,}5$). Entre as duas superfícies livres, toda a altura vira perda:

$$10 = \left(f \frac{100}{0{,}05} + 1{,}5\right) \frac{V^2}{2 \cdot 9{,}81}$$

O roteiro:
- chute $f = 0{,}02$, típico de tubos de aço: a equação dá $V \approx 2{,}17\ \text{m/s}$;
- com essa velocidade, $Re \approx 108\,000$, e Haaland dá $f \approx 0{,}0215$;
- de novo: $V \approx 2{,}10\ \text{m/s}$, e $f$ quase não muda.

Converge em duas ou três voltas: $V \approx 2{,}10\ \text{m/s}$ e $Q \approx 4{,}12\ \text{L/s}$. Na prova, use o diagrama de Moody em vez de Haaland; o roteiro é o mesmo.

## Série e paralelo

![Dois arranjos de tubos. Em série, um tubo depois do outro: a mesma vazão passa pelos dois, e as perdas se somam. Em paralelo, o escoamento se divide entre dois ramos que se juntam de novo: as vazões se somam, e a perda de carga é a mesma nos dois ramos.](../figuras/serie-paralelo.svg)

- **Em série:** a mesma vazão passa por todos os tubos, e as perdas se **somam**.
- **Em paralelo:** as vazões dos ramos se **somam**, e a perda de carga é **a mesma** em todos os ramos, porque eles começam e terminam nos mesmos dois pontos.

No paralelo, o ramo mais curto ou mais largo leva mais vazão, até as perdas se igualarem.

## Bomba entre reservatórios

Com uma bomba, a equação entre as superfícies livres dá a carga que ela precisa entregar:

$$h_{\text{bomba}} = (z_2 - z_1) + \left(f \frac{L}{D} + \sum K\right) \frac{V^2}{2g}$$

A potência do motor é $\gamma Q h_{\text{bomba}}/\eta$. Se a vazão é dada, o problema é direto; se é a bomba que é dada, por uma curva, a vazão sai do cruzamento dessa curva com a do sistema.
