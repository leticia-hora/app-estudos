Um corpo solto no espaço tem **6 graus de liberdade**: 3 translações e 3 rotações. Cada restrição tira alguns, e a montagem está pronta quando nenhuma peça tem grau de liberdade sobrando, a não ser os que o mecanismo precisa.

![Graus de liberdade da bucha: solta, ela tem 6; com o eixo coincidente com o do furo, sobram 2, girar e deslizar no eixo; com a face de cima coincidente com a do suporte, sobra 1, só girar](../figuras/graus-de-liberdade.svg)

## Contar
- A bucha solta: **6**.
- Com o eixo coincidente com o do furo, ela ainda gira em torno dele e desliza ao longo dele: sobram **2**.
- Com a face de cima coincidente com a do suporte, não desliza mais: sobra **1**, a rotação.
- Uma **Angle Constraint**, ou a coincidência de um plano da bucha com um do suporte, tira a última: **0**.

A bucha é simétrica, então a rotação que sobra não muda a forma da montagem, mas o CATIA conta assim mesmo. Confira em **Analyze → Degree(s) of Freedom**: o CATIA mostra os movimentos que ainda estão livres.

## Interferência
- Em **Analyze → Clash**, escolha **Between all components** e clique em **Apply**.
- O resultado separa **Clash** (as peças se invadem), **Contact** (só encostam) e **Clearance** (ficam mais perto que a folga pedida).
- A bucha de 20 mm no furo de 20 mm dá **Contact**. Com o furo de 19,9 mm, daria **Clash** de 0,05 mm de cada lado. No projeto de verdade, um ajuste com interferência é de propósito e vai especificado no desenho; no modelo, ele aparece como clash e precisa estar explicado.
