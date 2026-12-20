Uma nervura dá a forma do perfil da asa e liga o revestimento às longarinas. Para ficar leve, ela tem furos de alívio; para não flambar, tem uma aba nas bordas. Este desafio usa um contorno simplificado; o perfil NACA de verdade vem na unidade 12.

![Nervura simplificada vista de lado: uma chapa de 300 milímetros de comprimento e 60 de altura, com o bordo de ataque arredondado, três furos de alívio de 30 milímetros e uma aba fina em volta do contorno](../figuras/nervura.svg)

## A chapa
- Peça nova, **NERVURA-001**. Crie os parâmetros **c = 300 mm** (a corda), **h = 60 mm** (a altura) e **t = 2 mm** (a espessura).
- Esboço no plano **xy**: um retângulo de **c** por **h**, com o canto de baixo à esquerda na origem. Troque o lado esquerdo por um arco de raio **h / 2**, tangente às duas linhas: é o bordo de ataque.
- **Pad** de **t**. Renomeie para **Alma**.

## Os furos de alívio
- **Hole** de **30 mm**, passante, com o centro em $x = 75\ \text{mm}$ e na metade da altura.
- **Rectangular Pattern** do furo na direção da corda: **3** instâncias, com espaçamento de **75 mm**. Os furos ficam em 75, 150 e 225 mm.
- Confira a sobra de material: com $h = 60\ \text{mm}$ e o furo de $30\ \text{mm}$ no meio, sobram $15\ \text{mm}$ em cima e embaixo. Menos que uns 10 mm, a chapa fica fraca demais em volta do furo.

## A aba
- Esboço na face da alma com o mesmo contorno: **Project 3D Elements** copia as bordas.
- **Pad** com a opção **Thick**: altura de **15 mm** e espessura de **1,6 mm** para dentro. É a aba que vai rebitada no revestimento.
- Renomeie para **Aba** e confira a árvore: Alma, Furo de alívio, Padrão dos furos, Aba.
