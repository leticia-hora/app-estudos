É a questão mais certa da primeira prova: uma peça anda ou gira junto de outra, separada por uma película fina de óleo, e é preciso achar a viscosidade, a força, o torque ou a potência. O caminho é sempre o mesmo:

- a velocidade da superfície que se move ($V$ numa translação, $\omega r$ numa rotação);
- numa folga fina, o perfil é linear, e $\tau = \mu\,V/h$, com $V$ a velocidade **relativa** entre as duas superfícies;
- a força é $\tau A$; o torque é a soma de $r\,\tau\,dA$, que vira uma integral quando a velocidade muda com o raio;
- o equilíbrio (velocidade constante) ou a potência, $P = M\omega$.

Como no Hibbeler, o torque é $M$ e a folga é $h$.

## Pistão que desce dentro de um cilindro

![Pistão de diâmetro D_p e comprimento L descendo com velocidade V constante dentro de um cilindro de diâmetro D_c. Entre os dois há uma folga h cheia de óleo. O peso W aponta para baixo, e a força do óleo, para cima, na lateral do pistão.](../figuras/pistao-cilindro.svg)

Com velocidade constante, o peso equilibra a força do óleo na lateral do pistão, de área $\pi D_p L$. A folga é $h = (D_c - D_p)/2$, metade da diferença entre os diâmetros:

$$W = \tau\,\pi D_p L = \mu\,\frac{V}{h}\,\pi D_p L \quad\Rightarrow\quad \mu = \frac{W\,h}{\pi D_p L V}$$

Se a folga não é tão fina perto do raio, o perfil na coroa deixa de ser uma reta: a velocidade varia com o logaritmo do raio, e a conta exata dá

$$\mu = \frac{W\,\ln(R_c/R_p)}{2\pi L V}$$

As duas coincidem quando $h \ll R$, porque $\ln(1 + h/R_p) \approx h/R_p$. A prova costuma pedir as duas e o erro da hipótese linear.

**Exemplo.** Um pistão de $3\ \text{N}$, com $60{,}0\ \text{mm}$ de diâmetro e $80\ \text{mm}$ de comprimento, desce a $0{,}8\ \text{m/s}$ num cilindro de $60{,}4\ \text{mm}$. A folga é $h = 0{,}2\ \text{mm}$, e o perfil linear dá $\mu = 3 \cdot 0{,}0002 / (\pi \cdot 0{,}06 \cdot 0{,}08 \cdot 0{,}8) \approx 0{,}0497\ \text{Pa}\cdot\text{s}$. A conta exata dá $0{,}0496\ \text{Pa}\cdot\text{s}$: o erro é de 0,33%.

## Eixo girando num mancal

A superfície do eixo anda com $V = \omega R$. A tensão $\tau = \mu\omega R/h$ age em toda a área lateral $2\pi R L$, sempre com braço $R$:

$$M = \tau\,(2\pi R L)\,R = \frac{2\pi\mu\omega R^3 L}{h} \qquad P = M\omega$$

O óleo esquenta com o uso, a viscosidade cai e o torque também.

## Disco girando sobre um filme de óleo

![Disco de raio R girando com velocidade angular ω sobre um filme de óleo de espessura h, em cima de uma parede fixa. Um anel fino de raio r e largura dr mostra onde a tensão é calculada.](../figuras/disco-filme.svg)

Agora a velocidade muda com o raio, $u = \omega r$, e a tensão também: $\tau = \mu\omega r/h$. Num anel de raio $r$ e largura $dr$, a área é $dA = 2\pi r\,dr$ e o torque é $dM = r\,\tau\,dA$. Somando os anéis:

$$M = \int_0^R \frac{\mu\omega r}{h}\,r\,2\pi r\,dr = \frac{\pi\mu\omega R^4}{2h}$$

O raio entra na quarta potência: a borda do disco faz quase todo o trabalho. Numa **embreagem**, os dois discos giram; só a diferença entre as rotações cisalha o óleo, então a conta usa $\omega_1 - \omega_2$.

**Exemplo.** Discos de $20\ \text{cm}$ de diâmetro, com $2\ \text{mm}$ de óleo de $\mu = 0{,}30\ \text{Pa}\cdot\text{s}$, giram a $1500$ e $1300\ \text{rpm}$. A diferença é $200\ \text{rpm} \approx 20{,}9\ \text{rad/s}$, e o torque transmitido é $M = \pi \cdot 0{,}30 \cdot 20{,}9 \cdot 0{,}1^4 / (2 \cdot 0{,}002) \approx 0{,}493\ \text{N}\cdot\text{m}$.

## Cone e placa

No viscosímetro de cone e placa, a folga cresce com o raio, $h = r\,\operatorname{tg}\,\theta$, na mesma proporção que a velocidade. A tensão fica igual em todo o cone, $\tau = \mu\omega/\operatorname{tg}\,\theta$, e o torque é

$$M = \frac{2\pi\mu\omega R^3}{3\,\operatorname{tg}\,\theta}$$

O Hibbeler mostra também o viscosímetro rotativo de cilindros, que é o mancal visto ao contrário: mede-se $M$ e calcula-se $\mu$.

**Para guardar:**
- rpm vira rad/s ($\times 2\pi/60$), e milímetro vira metro antes de tudo;
- a folga é a diferença entre os **raios**, e não entre os diâmetros;
- quando a velocidade muda com o raio, integre o torque anel por anel.
