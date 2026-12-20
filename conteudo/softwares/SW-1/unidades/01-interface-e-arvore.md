O CATIA V5, da Dassault Systèmes, é o programa de projeto 3D mais usado na indústria aeronáutica. Nesta trilha, cada desafio é feito do zero, um por vez, e cada unidade diz onde clicar. Os nomes dos comandos ficam em inglês, como aparecem na tela.

## A tela

![Tela do CATIA V5: a árvore de especificações à esquerda, a área 3D no centro com os três planos de referência, as barras de ferramentas nas bordas e a bússola no canto superior direito](../figuras/interface.svg)

- **Árvore de especificações**, à esquerda: tudo o que você cria aparece nela, na ordem em que foi feito.
- **Área 3D**, no centro, com os três planos de referência: **xy**, **yz** e **zx**.
- **Barras de ferramentas**, nas bordas: mudam conforme o **workbench**, o ambiente de trabalho. Os desta trilha são o **Sketcher** (esboços), o **Part Design** (sólidos), o **Assembly Design** (montagens), o **Drafting** (desenhos) e o **Generative Shape Design** (superfícies).
- **Bússola**, no canto: mostra a orientação da vista.

## Mexer na vista com o mouse
- **Arrastar:** segure o botão do meio e mova o mouse.
- **Girar:** segure o botão do meio e, junto, o esquerdo (ou o direito), e mova.
- **Aproximar:** segure o botão do meio, dê um clique no esquerdo e mova o mouse para cima ou para baixo.

## A primeira peça
- Em **File → New**, escolha **Part** e dê o nome **SUPORTE-001**.
- A árvore mostra a peça, os três planos e o **PartBody**, o corpo onde os sólidos vão entrar.
- Salve em **File → Save** como **SUPORTE-001.CATPart**, numa pasta só desta trilha.

## A árvore é a receita da peça
Cada recurso depende dos que vieram antes: o furo depende da placa, que depende do esboço. Mudar um recurso lá em cima refaz tudo o que vem depois. Por isso a ordem e os nomes importam: uma árvore com "Pad.1, Pocket.3, Hole.7" não diz nada; uma com "Base, Furo da bucha, Furos de fixação" se explica sozinha.
