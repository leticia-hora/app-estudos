A carga de uma máquina muda: partida, regime, sobrecarga. A **soma de Miner** junta o estrago de cada nível.

## Cada nível gasta uma fração da vida

![Curva S N com dois níveis de tensão: no nível 1, a peça recebe n1 dos N1 ciclos que aguenta; no nível 2, n2 dos N2.](../figuras/miner.svg)

No nível $i$, a peça aguenta $N_i$ ciclos e recebe $n_i$. Ela gasta $n_i/N_i$ da vida e quebra quando a soma chega a $C$:

$$\frac{n_1}{N_1} + \frac{n_2}{N_2} + \dots = C$$

Nos ensaios, $C$ varia de $0{,}7$ a $2{,}2$. No projeto, usa-se $C = 1$. Se a carga se repete em **blocos**, como um dia de trabalho, a vida, em blocos, é o inverso da soma de um bloco.

## O limite que desce

![Depois da sobrecarga, a curva da peça é uma reta paralela à original, que passa pelo ponto da vida que resta; o limite de fadiga desce.](../figuras/limite-rebaixado.svg)

A sobrecarga deixa trincas, e o limite de fadiga cai. Na disciplina, a reta da peça usada é **paralela** à original e passa pela vida que resta, $N_1 - n_1$. Pela semelhança:

$$S'_F = S_F\left(1 - \frac{n_1}{N_1}\right)^{1/m}$$

Com vários níveis, o parêntese é 1 menos a soma dos danos.

- Numa peça nova, os níveis abaixo de $S_F$ não gastam vida.
- Depois de uma sobrecarga, eles podem gastar, porque o limite desceu.
- A soma não vê a ordem: a carga alta antes da baixa costuma estragar mais do que o contrário.

## Quando a incógnita é a carga
Muitas vezes a vida é dada, e falta a carga, a espessura ou a pressão. Se os níveis são proporcionais, $S_i = c_i\,S$, a soma fica com uma incógnita só:

$$S = 0{,}9\,\sigma_{rt}\left(\frac{10^3}{\sum n_i\,c_i^m}\right)^{1/m}$$

Confira no fim se cada $S_i$ ficou entre $S_F$ e $0{,}9\,\sigma_{rt}$, onde a reta vale.

**Exemplo.** A peça da unidade 16 recebe por dia 2000 ciclos a $220\ \text{MPa}$ e $10\,000$ a $180\ \text{MPa}$. Ela aguenta $99\,000$ no primeiro nível e $276\,000$ no segundo:

$$D = \frac{2000}{99\,000} + \frac{10\,000}{276\,000} = 0{,}0564$$

São $1/0{,}0564 \approx 17{,}7$ dias de vida. Depois de 10 dias, o dano é $0{,}564$, e o limite de fadiga desce:

$$S'_F = 140 \times (1 - 0{,}564)^{1/5{,}12}$$

Ele passa de $140$ para $119\ \text{MPa}$.
