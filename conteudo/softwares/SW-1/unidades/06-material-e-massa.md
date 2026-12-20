## O material
- Clique em **Apply Material**, abra a aba **Metal** e arraste **Aluminium** para a peça na árvore. Para ver a cor do material, ligue **View → Render Style → Shading with Material**.
- A biblioteca padrão traz um alumínio genérico, com $2710\ \text{kg/m}^3$. A liga das nervuras costuma ser a **2024-T3**, com $\rho = 2780\ \text{kg/m}^3$: dê duplo clique no material na árvore e, na aba **Analysis**, mude **Density**.

## A massa
- Clique em **Measure Inertia** e depois na peça. A janela mostra o volume, a massa e o centro de gravidade.
- Confira com uma conta à mão, só da alma com os furos (sem a aba e sem o arredondamento do bordo de ataque):

![Conta da massa da alma: a chapa de 300 por 60 por 2 milímetros, menos os três furos de 30 milímetros de diâmetro](../figuras/conta-massa.svg)

$$V = 300 \cdot 60 \cdot 2 - 3 \cdot \pi \cdot 15^2 \cdot 2$$

$$V = 36\,000 - 1350\pi \approx 31\,759\ \text{mm}^3$$

$$m = \rho V = 2780 \cdot 31\,759 \times 10^{-9}\ \text{kg}$$

$$m \approx 0{,}0883\ \text{kg} = 88{,}3\ \text{g}$$

O CATIA vai dar um pouco mais, por causa da aba, e um pouco menos, por causa do arredondamento. Uma diferença grande indica um parâmetro errado ou a densidade padrão no lugar da 2780.

## Uma árvore que outra pessoa entende
- Nomes que dizem o que o recurso é: **Alma**, **Furo de alívio**, **Padrão dos furos**, **Aba**.
- Parâmetros com nomes curtos e a unidade certa (**c**, **h**, **t**), e a fórmula quando um depende do outro.
- Nada sobrando: esboços soltos, recursos desativados e corpos vazios saem da árvore.
