Três aplicações de Bernoulli aparecem o tempo todo: medir velocidade com o tubo de Pitot, medir vazão com o Venturi e achar a velocidade de um jato que sai de um tanque.

## Jato que sai de um tanque

Do topo de um reservatório grande (velocidade desprezível, pressão atmosférica) até um orifício a uma profundidade $h$, onde sai um jato livre (também na pressão atmosférica):

$$V = \sqrt{2 g h}$$

É a **fórmula de Torricelli**: a mesma velocidade de uma pedra que cai de uma altura $h$. Com $h = 3\ \text{m}$, $V = \sqrt{2 \cdot 9{,}81 \cdot 3} \approx 7{,}67\ \text{m/s}$.

## Tubo de Pitot

O tubo de Pitot tem um furo de frente para o escoamento, onde o fluido para (pressão de estagnação $p_0$), e furos laterais, que sentem a pressão estática $p$. Pela diferença:

$$V = \sqrt{\frac{2 (p_0 - p)}{\rho}}$$

É assim que um avião mede a velocidade em relação ao ar.

## Medidor Venturi

![Um tubo Venturi: a seção 1, larga, afunila até a garganta 2, estreita, e depois volta a abrir. Um manômetro em U liga as duas seções e mostra um desnível do líquido manométrico.](../figuras/venturi.svg)

No Venturi, o tubo afunila até uma garganta. A velocidade sobe e a pressão cai. Bernoulli entre a seção 1 e a garganta 2, mais a continuidade $V_1 A_1 = V_2 A_2$, dão a vazão:

$$Q = A_2 \sqrt{\frac{2 (p_1 - p_2)}{\rho \left[1 - (A_2/A_1)^2\right]}}$$

**Exemplo.** Água num Venturi de $10\ \text{cm}$ com garganta de $5\ \text{cm}$, com $p_1 - p_2 = 15\ \text{kPa}$. A razão de áreas é $(A_2/A_1)^2 = 1/16$:

$$V_2 = \sqrt{\frac{2 \cdot 15\,000}{1000 \cdot 15/16}} \approx 5{,}66\ \text{m/s} \qquad Q = \frac{\pi \cdot 0{,}05^2}{4} \cdot 5{,}66 \approx 11{,}1\ \text{L/s}$$

## A armadilha do manômetro

Quando a diferença de pressão vem de um manômetro em U com mercúrio e água por cima, a coluna de água dos dois ramos não se cancela inteira: $p_1 - p_2 = (\gamma_{\text{Hg}} - \gamma_{\text{água}})\,\Delta h$. Usar só $\gamma_{\text{Hg}}\,\Delta h$ é o erro mais comum.
