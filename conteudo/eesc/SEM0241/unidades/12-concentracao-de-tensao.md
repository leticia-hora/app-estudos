Um furo, um degrau ou um rasgo desvia o caminho da força. As tensões se apertam ao lado do entalhe e ficam bem maiores que a média da seção.

![Placa tracionada com um furo: as linhas de força se apertam ao lado do furo, e a tensão na borda é bem maior que a nominal.](../figuras/fluxo-no-entalhe.svg)

## O fator estático

$$\alpha_k = \frac{\sigma_{\text{máx}}}{\sigma_n}$$

A tensão nominal $\sigma_n$ é a da seção que sobra depois do entalhe. O $\alpha_k$ (o $K_t$ do Shigley) só depende da geometria e do tipo de carga. Ele sai de gráficos, em função de razões como $D/d$ e $r/d$.

- **Dúctil com carga estática:** o pico escoa, a tensão se redistribui, e o fator fica fora da conta.
- **Frágil:** o pico abre a trinca, e o fator entra sempre.
- **Fadiga:** entra nos dois materiais, porque a trinca nasce no pico.

## O fator de fadiga
Na fadiga, a peça perde menos do que o $\alpha_k$ diria. O fator $\beta_k$ (o $K_f$ do Shigley) é a razão entre os limites de fadiga sem e com o entalhe:

$$\beta_k = 1 + \eta_k(\alpha_k - 1)$$

O $\eta_k$ é a **sensibilidade ao entalhe**, de 0 a 1:
- cresce com a resistência do aço: o mais resistente sente mais o entalhe;
- cresce com o raio do entalhe: um raio minúsculo pesa menos do que o $\alpha_k$ sugere.

A flexão, a torção e a força axial têm fatores diferentes. Os gráficos de $\beta_k$ valem para o ciclo alternado simétrico; usar o mesmo valor com outro $k$ fica a favor da segurança.

## Aliviar o entalhe

![Três degraus de eixo: canto vivo, com as linhas de força apertadas; raio grande, com as linhas suaves; e canal de alívio, para a peça que encosta no ressalto.](../figuras/alivio-de-entalhe.svg)

- **Raio grande:** de $0{,}05$ a $0{,}1$ do diâmetro menor.
- **Degrau pequeno:** diâmetros vizinhos próximos.
- **Canal de alívio:** quando a peça que encosta não deixa espaço para o raio.

A chaveta e o cubo apertado também concentram tensão no eixo, e o $\beta_k$ deles vem de tabela.

**Exemplo.** Num degrau com $D = 48$, $d = 40$ e $r = 4\ \text{mm}$, o gráfico dá $\alpha_k = 1{,}6$, e a sensibilidade é $0{,}8$: $\beta_k = 1 + 0{,}8 \times 0{,}6 = 1{,}48$. O limite de fadiga cai para $1/1{,}48$, ou $68\%$ do que era.
