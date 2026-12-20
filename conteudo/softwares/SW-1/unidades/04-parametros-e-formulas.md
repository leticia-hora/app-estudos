No design relacional, as medidas que dependem umas das outras ficam ligadas por fórmulas, e mudar uma atualiza as outras. Aqui, a largura da placa comanda o furo, e o furo comanda a bucha.

## Os parâmetros
- Clique em **f(x)** (Formula). Em **New Parameter of type**, escolha **Length** e crie **L = 60 mm** (a largura), **e = 10 mm** (a espessura) e **D = 20 mm** (o diâmetro do furo).
- Para ver os parâmetros na árvore, ligue **Parameters** e **Relations** em **Tools → Options → Infrastructure → Part Infrastructure → Display**.

## As fórmulas

![Os parâmetros e as fórmulas da peça: a largura L comanda o diâmetro D do furo, com D igual a L dividido por 3, e D e a espessura e comandam a bucha, com diâmetro interno D menos 4 milímetros e comprimento e](../figuras/parametros.svg)

- Dê duplo clique na cota de 60 mm do **Perfil da base**; no campo do valor, botão direito → **Edit formula**, e escreva **L**. A cota passa a mostrar **f(x)**.
- Faça o mesmo com o comprimento da **Base** (**e**) e com o diâmetro do **Furo da bucha** (**D**).
- Agora a regra: selecione **D** na janela do **f(x)** e clique em **Add Formula**, com **L / 3**. Assim, $D = L/3$: com $L = 60\ \text{mm}$, o furo tem $20\ \text{mm}$.

## A bucha, no mesmo arquivo
- Em **Insert → Body**, crie um corpo novo e renomeie para **Bucha**. Ele fica ativo (sublinhado na árvore).
- Num esboço na face de cima, desenhe dois círculos com centro na origem: o externo com diâmetro **D** e o interno com **D - 4mm** (a parede tem 2 mm).
- **Pad** de comprimento **e**, para dentro da placa. A bucha ocupa o furo inteiro.

## O teste
Mude **L** para **75 mm** no **f(x)** e clique em **Update**. O furo vai para $75/3 = 25\ \text{mm}$, e a bucha vai junto: 25 mm por fora e 21 mm por dentro. Mude **e** para 12 mm: a placa e a bucha engrossam juntas. Se algum recurso não acompanhar, alguma cota ainda está com um número solto, e não com o parâmetro.
