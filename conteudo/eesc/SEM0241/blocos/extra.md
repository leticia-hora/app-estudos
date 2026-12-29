## O que cai na prova
- **Quase nunca cai.** Os mancais de deslizamento e os especiais estão no programa, mas não aparecem como problema nas provas do acervo. Estude depois da P2, se sobrar tempo.
- **Se cair,** o mais provável é o projeto completo, com consulta e com os gráficos do livro na mão: medidas, película mínima, viscosidade, atrito, temperatura, escolha do óleo e rotação em que o eixo descola.
- **Vale também** uma pergunta curta de escolha: deslizamento ou rolamento, e por quê.

## Conceitos-chave
- **Viscosidade:** a resistência do óleo a escorregar em camadas. A dinâmica entra na conta, e a cinemática está no catálogo.
- **Três regimes:** no limite, as pontas se tocam; no misto, a carga se divide; na película completa, o óleo separa tudo.
- **O mancal que se corrige:** à direita do mínimo da curva de atrito, óleo mais quente quer dizer menos atrito e menos calor. À esquerda, o aquecimento dispara.
- **A cunha:** folga que se fecha, movimento e viscosidade. Sem um dos três, não há pressão.
- **Película mínima:** pelo menos três vezes a rugosidade. É ela que decide o projeto.
- **O óleo entra no lado sem carga.** Um rasgo na parte carregada corta a pressão.
- **O ponto de trabalho:** o óleo esquenta até o calor gerado empatar com o retirado.
- **Partida e parada:** é onde a bucha se gasta. Por isso ela é de metal macio.
- **Hidrostático:** a bomba faz a pressão, e a película existe mesmo com o eixo parado.
- **Magnético:** a atração cresce quando a folga diminui. Sem controle, o eixo bate.

![Gráfico do mancal: a película mínima relativa e a largura dão o número de que sai a viscosidade.](../figuras/grafico-da-viscosidade.svg)

## Fórmulas
- Tensão no óleo: $\tau = \eta\,\dfrac{v}{h}$.
- Viscosidade cinemática: $\nu = \dfrac{\eta}{\rho}$.
- Pressão média: $p = \dfrac{F}{b\,d}$.
- Folga relativa: $\psi = \dfrac{D - d}{d}$.
- Folga de cada lado: $c = \dfrac{\psi\,d}{2}$.
- Petroff: $\mu = \dfrac{\pi\,\eta\,\omega}{p\,\psi}$.
  - **Hipóteses:** eixo no centro da folga, com pouca carga. Com carga, use o gráfico.
- Película mínima: $h_0 = c - e$.
- Viscosidade necessária: $\eta = N\,\dfrac{p\,\psi^2}{\omega}$, com $N = \eta\,\omega/(p\,\psi^2)$ lido no gráfico.
  - **Quando:** você já escolheu a película, a largura e a folga.
- Rotação de toque: $\omega = N\,\dfrac{p\,\psi^2}{\eta}$, com $N$ lido em $h_0$ igual à rugosidade.
  - **Quando:** partida, com o óleo frio, e parada, com o óleo quente.
- Calor do atrito: $P_{at} = \mu\,F\,v$.
- Temperatura sem óleo circulando: $T = T_{ar} + \dfrac{\mu\,p\,v}{\alpha}$.
  - **Hipóteses:** $\alpha$ contado na área $b\,d$, com o ar parado.
- Vazão de óleo: $q = \dfrac{P_{at}}{\rho\,c_p\,\Delta T}$.
- Bucha sem óleo de fora: $p\,v = \dfrac{\pi\,F\,n}{b}$.
- Apoio hidrostático circular: $F = \dfrac{\pi\,p_b\,(R^2 - r^2)}{2\ln(R/r)}$.

## Armadilhas
- Usar a folga diametral no lugar da folga de cada lado: a película sai o dobro.
- Pôr a pressão em MPa junto com a viscosidade em Pa·s.
- Comparar a viscosidade dinâmica da conta com a cinemática do catálogo.
- Ler a viscosidade do óleo a 40 °C, e não na temperatura de trabalho.
- Abrir uma ranhura na parte carregada, ou em toda a volta no meio da bucha.
- Escolher um óleo grosso demais por segurança: ele aumenta o atrito e a temperatura.
- Engrossar o eixo para baixar o $p\,v$: o diâmetro some da conta.

## Sei fazer?
- [39-atrito-e-viscosidade] Escolher entre deslizamento e rolamento, com o motivo, e reconhecer os três regimes
- [39-atrito-e-viscosidade] Calcular o atrito do óleo com o eixo centrado
- [40-mancal-hidrodinamico] Explicar como a cunha de óleo levanta o eixo e achar a película mínima
- [40-mancal-hidrodinamico] Ler o gráfico do mancal para achar a viscosidade e o atrito
- [41-projeto-do-mancal] Escolher as medidas, achar a temperatura e escolher o óleo
- [41-projeto-do-mancal] Calcular a vazão de óleo e a rotação em que o eixo toca a bucha
- [42-mancais-especiais] Escolher um mancal especial para cada caso e verificar o $p\,v$ e o apoio hidrostático
