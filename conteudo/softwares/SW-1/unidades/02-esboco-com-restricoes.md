Todo sólido começa num esboço, um desenho 2D num plano. O esboço só é uma base confiável quando está **totalmente definido**: cada linha tem posição e tamanho fixados por restrições, e nada se mexe sozinho quando uma cota muda.

## Entrar no Sketcher
- Na árvore, clique no plano **xy** e depois no ícone **Sketch**. A vista gira para ficar de frente para o plano, e as barras viram as do Sketcher.
- Os eixos **H** (horizontal) e **V** (vertical) se cruzam na origem da peça: é nela que o esboço vai se ancorar.

## O retângulo do suporte

![Esboço do suporte: um retângulo de 60 por 40 milímetros centrado na origem, com as cotas 60 e 40 e a simetria em relação aos eixos H e V; as linhas totalmente definidas ficam verdes](../figuras/esboco-suporte.svg)

- Com **Centered Rectangle** (o retângulo pelo centro), clique na origem e depois num canto qualquer.
- Com **Constraint** (o ícone da cota), clique numa linha horizontal e ponha **60 mm**; numa vertical, **40 mm**. Para mudar um valor, dê duplo clique na cota.
- O retângulo pelo centro já sai simétrico em relação à origem. Se você usou o **Rectangle** comum, selecione as duas linhas verticais e o eixo V e escolha **Symmetry** em **Constraints Defined in Dialog Box**.

## As cores dizem o que falta
- **Branco:** falta restrição; a linha ainda pode se mexer.
- **Verde:** totalmente definida. É o que se quer.
- **Roxo:** restrição demais; apague a cota repetida.
- **Vermelho:** restrições que se contradizem; desfaça a última.

Com o retângulo todo verde, saia com **Exit Workbench**. O esboço aparece na árvore como **Sketch.1**: renomeie para **Perfil da base** (botão direito → **Properties** → **Feature Name**).
