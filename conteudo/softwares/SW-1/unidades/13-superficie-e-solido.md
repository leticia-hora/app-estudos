Uma asa de verdade afila (a corda diminui da raiz para a ponta) e torce (o ângulo do perfil muda ao longo da envergadura). Este desafio monta um trecho de 500 mm entre dois perfis.

![Trecho de asa em perspectiva: o perfil da raiz, com corda de 200 milímetros, e o da ponta, com 120 milímetros e torcido 2 graus, a 500 milímetros um do outro, ligados por uma superfície contínua](../figuras/trecho-de-asa.svg)

## Os dois perfis
- Num **Geometrical Set** chamado **Perfis**, faça o perfil da raiz no plano **xy**, com corda de **200 mm**.
- Crie um plano paralelo a **500 mm** (**Plane**, tipo **Offset from plane**) e faça nele o perfil da ponta, com corda de **120 mm**. O afilamento é $\lambda = 120/200 = 0{,}6$.
- Torça a ponta em **2°**, com o bordo de ataque para baixo (**Rotate**, em torno de um eixo a 25% da corda). Essa torção faz a ponta entrar em estol depois da raiz.

## A superfície
- **Multi-sections Surface**: selecione o perfil da raiz e o da ponta, nessa ordem.
- Os **pontos de fechamento** (as setinhas em cada perfil) precisam estar no mesmo lugar, o bordo de fuga, e apontar no mesmo sentido; senão a superfície sai torcida em espiral. Botão direito num ponto troca a posição dele.
- Em **Coupling**, use **Ratio**, ou **Vertices** se os dois perfis tiverem o mesmo número de pontos.

## O sólido
- Feche as pontas com **Fill** em cada perfil e junte tudo com **Join**. O Join só aceita se as bordas fecharem; se reclamar, confira a junção no bordo de fuga.
- No Part Design, **Close Surface** transforma a superfície fechada num sólido.
- Para conferir a superfície, use **Connect Checker** nas bordas e **Porcupine Curvature Analysis** nos perfis: a curvatura deve variar sem saltos.

## A área em planta
Vista de cima, o trecho é um trapézio:

$$S = \frac{c_r + c_t}{2}\, b$$

$$S = \frac{200 + 120}{2} \cdot 500 = 80\,000\ \text{mm}^2$$
