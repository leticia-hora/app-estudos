Um sólido, quando você aplica uma tensão de cisalhamento (uma força tangente à superfície), deforma um pouco e para. Um **fluido** não para: sob qualquer tensão de cisalhamento, por menor que seja, ele continua se deformando enquanto ela durar. Essa é a definição, e ela vale para líquidos e gases.

Na mecânica dos fluidos, a matéria é tratada como um **meio contínuo**: propriedades como a pressão e a velocidade têm um valor em cada ponto, e não importa que o fluido seja feito de moléculas. Essa hipótese só falha em gases muito rarefeitos, como na reentrada de um veículo espacial.

## O experimento das placas

![Duas placas paralelas separadas por uma distância h, com fluido entre elas. A placa de baixo está parada; a de cima anda com velocidade U. A velocidade do fluido cresce em linha reta de zero, embaixo, até U, em cima.](../figuras/placas-paralelas.svg)

Coloque um fluido entre duas placas paralelas, separadas por $h$. A placa de baixo fica parada; a de cima é puxada com velocidade constante $U$. O fluido gruda nas duas placas (é a **condição de não escorregamento**): embaixo ele fica parado, em cima anda com $U$. Entre elas, a velocidade cresce em linha reta:

$$u(y) = U\,\frac{y}{h}$$

Para muitos fluidos comuns, como a água, o ar e os óleos, a tensão de cisalhamento é proporcional à taxa com que a velocidade muda com a altura. Esses são os **fluidos newtonianos**:

$$\tau = \mu\,\frac{du}{dy}$$

A constante $\mu$ é a **viscosidade dinâmica**, em $\text{Pa}\cdot\text{s}$. No perfil linear das placas, $du/dy = U/h$, então $\tau = \mu U / h$. A **viscosidade cinemática** é $\nu = \mu/\rho$, em $\text{m}^2/\text{s}$.

**Exemplo.** Um óleo com $\mu = 0{,}30\ \text{Pa}\cdot\text{s}$ preenche uma folga de $h = 2\ \text{mm}$, e a placa de cima, com $0{,}4\ \text{m}^2$, anda a $U = 1{,}5\ \text{m/s}$:

$$\tau = \frac{0{,}30 \cdot 1{,}5}{0{,}002} = 225\ \text{Pa} \qquad F = \tau A = 225 \cdot 0{,}4 = 90\ \text{N}$$

**Para guardar:** dobrar a velocidade dobra a força; dobrar a folga corta a força pela metade. Fluidos como o sangue, as tintas e o ketchup não seguem essa reta: são **não newtonianos**.
