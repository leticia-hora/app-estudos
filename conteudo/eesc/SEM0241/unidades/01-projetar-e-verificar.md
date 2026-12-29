Um eixo, uma chaveta e um rolamento são **elementos de máquinas**: peças que aparecem em quase todo equipamento e que se projetam pelo mesmo caminho. A disciplina parte das cargas e chega às dimensões de cada peça, com uma justificativa para cada escolha.

![Ciclo do projeto: função e cargas, esboço, pré-dimensionamento, verificação e desenho; quando a verificação reprova ou sobra demais, o ciclo volta ao pré-dimensionamento.](../figuras/ciclo-de-projeto.svg)

## O caminho do projeto
- **Esboço:** antes de qualquer conta, um croqui com a forma da peça, os apoios e as cargas.
- **Pré-dimensionamento:** uma conta rápida, com hipóteses simples, que dá a primeira medida.
- **Verificação:** a peça esboçada, agora com entalhes, acabamento e cargas reais, passa pelos critérios.
- **Redimensionamento:** se a peça não passa, ou se sobra demais, a medida muda e a verificação se repete.

O pré-dimensionamento pode errar; a verificação, não. Por isso o primeiro usa poucas contas e coeficientes folgados, e a segunda usa tudo o que se sabe da peça.

## Os critérios
Cada modo de falhar tem o seu critério:
- **Quebrar ou escoar:** a tensão fica abaixo da tensão admissível.
- **Deformar demais:** a flecha e a inclinação ficam abaixo das admissíveis.
- **Vibrar:** a rotação fica longe da velocidade crítica.
- **Cansar ou gastar:** a vida calculada passa da vida pedida.

O **coeficiente de segurança** é a razão entre o que a peça aguenta e o que ela recebe, na mesma grandeza:

$$n = \frac{\text{resistência}}{\text{tensão}}$$

## Adotar e justificar
O enunciado de projeto quase nunca traz todos os dados. Um dado adotado vale quando vem com três coisas: o valor, a faixa de onde ele saiu e o motivo da escolha dentro da faixa.

- **Justificado:** "choque médio pede de 1,2 a 1,5; adotado 1,3, porque o acionamento é por engrenagens com folga pequena".
- **Sem justificativa:** "adotado 1,3".

## Medidas normalizadas
A conta dá um número quebrado, e a peça se fabrica numa medida de série: barras, ferramentas, chavetas e rolamentos só existem em certos tamanhos. Arredonde para cima e **refaça a conta** com a medida adotada, porque é ela que vai para o desenho. As tolerâncias apertadas ficam só nas superfícies funcionais, como os assentos dos rolamentos; nas outras, só encarecem a peça.

**Exemplo.** Uma haste redonda recebe um momento de flexão de $250\ {\text{N}\cdot\text{m}}$, com tensão admissível de $80\ \text{MPa}$:

$$d = \sqrt[3]{\frac{32\,M_f}{\pi\,\sigma_{adm}}} \approx 31{,}7\ \text{mm}$$

Com a medida de série $d = 35\ \text{mm}$, a tensão cai para $59{,}4\ \text{MPa}$, e a admissível fica $1{,}35$ vez maior que ela.
