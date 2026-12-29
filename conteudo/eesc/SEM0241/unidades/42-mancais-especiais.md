A cunha de óleo só se forma com rotação. Um telescópio que dá uma volta por dia, uma máquina de alimentos ou um eixo a $100\,000\ \text{rpm}$ pedem outra solução.

## Buchas que dispensam o óleo de fora
![Bucha porosa em volta do eixo, com óleo nos poros, e o limite de uso: pressão, velocidade e o produto das duas.](../figuras/bucha-porosa.svg)

- **Porosa:** pó de bronze prensado e aquecido até grudar, com óleo nos poros. Girando, ela esquenta e solta o óleo; parada, puxa de volta.
- **De plástico,** como o PTFE: roda a seco, sem sujar o produto.

O limite delas é o calor do atrito, que cresce com o produto da pressão pela velocidade:

$$p\,v = \frac{\pi\,F\,n}{b}$$

O diâmetro some da conta: só a largura baixa o $p\,v$. No bronze poroso, ele vai até 1,76 MPa·m/s.

## Hidrostático
![Apoio hidrostático: a bomba empurra o óleo por um restritor até a bolsa, no meio do apoio.](../figuras/apoio-hidrostatico.svg)

Uma bomba enche a **bolsa** de óleo e levanta a peça antes de ela se mover. Num apoio circular, com pressão $p_b$ na bolsa:

$$F = \frac{\pi\,p_b\,(R^2 - r^2)}{2\ln(R/r)}$$

- O atrito é quase zero, mesmo na partida.
- O **restritor** dá firmeza: se a carga aumenta, a película afina, passa menos óleo, e a pressão na bolsa sobe.
- Se a bomba para, a peça desce.

## A gás
![Mancal a ar: folhas finas de metal, presas na caixa, formam cunhas de ar em volta do eixo.](../figuras/mancal-de-folhas.svg)

O ar é centenas de vezes menos viscoso que o óleo: quase não há atrito, mas a carga é pequena. Serve para rotação muito alta e onde o óleo contamina. Na máquina de ciclo de ar de muitos aviões, que resfria a cabine, o eixo flutua entre folhas finas de metal.

## Magnético
![Mancal magnético: dois eletroímãs puxam o eixo, um sensor mede a posição e um controlador corrige a corrente.](../figuras/mancal-magnetico.svg)

Eletroímãs puxam o eixo, que flutua sem tocar em nada. A força segue a corrente $I$ e a folga $g$:

$$F \propto \left(\frac{I}{g}\right)^2$$

Sozinho, ele é instável: se o eixo chega perto do ímã, é puxado com mais força ainda. Por isso há um sensor e um controlador, que corrige a corrente o tempo todo, e um rolamento de segurança, para a falta de energia.

**Exemplo.** Um apoio hidrostático com $R = 100$ e $r = 50\ \text{mm}$ sustenta $40\ \text{kN}$. A bolsa precisa de $p_b = 2 \times 40\,000 \times \ln 2/[\pi\,(100^2 - 50^2)] = 2{,}35\ \text{MPa}$.
