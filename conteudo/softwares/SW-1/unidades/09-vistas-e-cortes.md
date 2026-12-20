O desenho técnico é o que vai para a fabricação. No CATIA, ele nasce do 3D: as vistas são projeções da peça e se atualizam quando ela muda.

## A folha
- Com o **SUPORTE-001** aberto, **File → New → Drawing**. Escolha a norma **ISO** e o formato **A4** (ou A3), deitado.
- No Brasil, as vistas seguem o **1º diedro** (NBR 10067). Confira nas propriedades da folha: **Projection Method**, **First angle standard**.

## As vistas

![Folha com o desenho do suporte no 1º diedro: a vista de frente, a vista de cima embaixo dela, o corte A-A pelo furo da bucha ao lado e uma perspectiva no canto](../figuras/folha-vistas.svg)

- **Front View**: clique no ícone, vá para a janela do 3D e escolha a face que vai ser a vista principal. De volta à folha, ajuste a orientação com as setas e clique para soltar a vista.
- **Projection View**: passe o mouse em volta da vista principal; o CATIA mostra a projeção de cada lado. No 1º diedro, a vista de cima fica embaixo da de frente.
- **Offset Section View**: desenhe a linha de corte pelo centro do furo da bucha e pelos furos de fixação, com duplo clique para terminar. O corte **A-A** mostra a parede dos furos e a espessura da placa, que não aparecem bem nas vistas.
- **Isometric View**, num canto, ajuda quem lê.

## Quando a peça muda
Se o suporte mudar no 3D, o desenho mostra o aviso de atualização: **Update current sheet** refaz as vistas.
