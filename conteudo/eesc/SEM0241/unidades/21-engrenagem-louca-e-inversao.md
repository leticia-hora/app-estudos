Duas situações de prova mudam o ciclo de tensão do eixo: a engrenagem intermediária e a máquina que inverte o giro.

## A engrenagem louca

![Três engrenagens em linha: a motora, a louca no meio e a movida; na louca, as duas forças tangenciais têm o mesmo sentido, e as radiais se cancelam.](../figuras/engrenagem-louca.svg)

A **engrenagem louca** fica entre a motora e a movida, para inverter o sentido ou vencer a distância entre os eixos.
- O momento entra por um dente e sai por outro: o eixo dela **não leva torção**.
- Com os três centros em linha, as tangenciais se somam, $2F_t$, e as radiais se cancelam.
- A cada volta, o dente é empurrado de um lado e depois do outro: a flexão nele é alternada.

O $k$ da flexão no eixo depende da montagem:
- **o eixo gira com a roda:** alternada simétrica;
- **o eixo fica parado,** com a roda sobre rolamentos: contínua, e a conta é a estática;
- **parado, com a máquina ligando e desligando:** pulsatória.

## A inversão do giro

![Momentos numa seção do eixo nos dois sentidos de giro: a parte das tangenciais inverte, a das radiais não, e a soma muda de tamanho.](../figuras/inversao-do-giro.svg)

Quando o giro inverte, a tangencial troca de sentido e a radial não. Num eixo com duas rodas, ou com roda e correia, a soma muda de tamanho, e o momento na seção crítica também. **Verifique os dois sentidos** e fique com o pior.

Na torção, conte o sinal do **momento**, e não o do giro:
- momento que inverte sob carga: alternada, e o limite passa de $\tau_e$ para $S_{Fat}$, o de fadiga na torção:

$$H = \frac{S_{Faf}\,\beta_{kt}}{S_{Fat}\,\beta_{kf}}$$

- momento que liga e desliga, sempre no mesmo sentido: pulsatória, com o $S_{Fk}$ da torção para $k = 2$.

**Exemplo.** O eixo da unidade 20 passa a inverter o momento de torção. Com $S_{Fat} = 170\ \text{MPa}$:

$$H = \frac{300 \times 1{,}6}{170 \times 1{,}8} = 1{,}57$$

A tensão de confronto vai de $57{,}5$ para $59{,}4\ \text{MPa}$. O aumento é pequeno porque ali a flexão domina. Num eixo com muita torção e pouca flexão, a mesma mudança pode reprovar o projeto.
