Um eixo que não quebra ainda pode falhar. Se ele se deforma demais, os dentes e os mancais trabalham tortos; se gira perto da frequência natural, vibra até quebrar.

## Flecha e inclinação

![Eixo entre dois mancais com um disco no meio, deformado: a flecha f no centro e a inclinação teta no mancal.](../figuras/flecha-do-eixo.svg)

Com a força no meio de um vão $L$:

$$f = \frac{F L^3}{48\,E\,I}, \qquad I = \frac{\pi d^4}{64}$$

Valores admissíveis usuais:
- flecha de até $0{,}0002\,L$, em máquinas em geral;
- inclinação no mancal de até $0{,}001\ \text{rad}$ nos de deslizamento, $0{,}008$ nos rolamentos fixos de esferas e $0{,}05$ nos autocompensadores.

O $E$ é quase o mesmo em todos os aços: trocar por um mais resistente **não** muda a flecha. O que muda é a geometria: o vão, ao cubo, e o diâmetro, à quarta.

No eixo com degraus, os trechos trabalham em série. Na torção:

$$\frac{1}{k_t} = \sum \frac{L_i}{G\,I_{t,i}}$$

## Velocidade crítica

![Amplitude da vibração em função da rotação, com um pico na velocidade crítica e a faixa proibida entre 0,7 e 1,3 dela.](../figuras/faixa-critica.svg)

Um disco de massa $m$ num eixo de rigidez $k$ tem a frequência natural $\omega = \sqrt{k/m}$. O desbalanceamento empurra uma vez por volta. Quando a rotação coincide com essa frequência, a amplitude dispara:

$$n_{crit} = \frac{30}{\pi}\sqrt{\frac{k}{m}} = \frac{30}{\pi}\sqrt{\frac{g}{f_{est}}}$$

A $f_{est}$ é a flecha causada só pelo peso do disco.
- Trabalhe fora da faixa de $0{,}7$ a $1{,}3\,n_{crit}$.
- Acima dela, a partida precisa cruzar a crítica depressa.
- A torção também tem a sua crítica, com $k_t$ e o momento de inércia do disco.

**Exemplo.** Um eixo de $40\ \text{mm}$ com vão de $600\ \text{mm}$ leva um disco de $60\ \text{kg}$ no meio. A rigidez é $48EI/L^3 = 5864\ \text{N/mm}$. O peso dá uma flecha de $0{,}100\ \text{mm}$, abaixo de $0{,}0002 \times 600 = 0{,}12\ \text{mm}$. A crítica fica em $2985\ \text{rpm}$: trabalhe abaixo de $2090$ ou acima de $3880\ \text{rpm}$.
