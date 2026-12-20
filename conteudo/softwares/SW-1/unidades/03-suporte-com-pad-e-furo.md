Com o perfil verde, o suporte vira sólido em três passos: a placa, o furo da bucha e os furos de fixação.

![O suporte em perspectiva: uma placa de 60 por 40 por 10 milímetros com um furo central de 20 milímetros para a bucha e dois furos de fixação de 6 milímetros perto das bordas menores](../figuras/suporte.svg)

## A placa: Pad
- No Part Design, selecione o **Perfil da base** e clique em **Pad**.
- Em **Length**, ponha **10 mm** e confira a seta da direção. O **OK** cria o **Pad.1**; renomeie para **Base**.

## O furo da bucha: Hole
- Clique em **Hole** e na face de cima da placa. O furo nasce onde você clicou; para centralizar, clique no ícone de esboço dentro da janela do Hole e ponha o centro do furo na origem (restrição de coincidência).
- Em **Extension**, escolha **Up To Last** (atravessa a peça) e ponha o diâmetro de **20 mm**.
- Use **Hole**, e não **Pocket** com um círculo: o CATIA sabe que aquilo é um furo, e o desenho técnico depois mostra o eixo e a cota certos.

## Os furos de fixação
- Faça um **Hole** de **6 mm** a 8 mm de uma das bordas menores, no meio da largura.
- Para o segundo, use **Mirror** em relação ao plano **yz**: se a placa mudar de tamanho, o furo espelhado acompanha.

## O acabamento
- **Edge Fillet** de **3 mm** nos quatro cantos verticais da placa.
- Renomeie cada recurso. A árvore deve ler como uma frase: Base, Furo da bucha, Furo de fixação, Furo de fixação espelhado, Cantos arredondados.
