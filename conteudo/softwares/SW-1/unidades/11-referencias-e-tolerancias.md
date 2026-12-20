Uma cota com ± diz quanto o tamanho pode variar, mas não diz se o furo pode sair torto ou fora do lugar. A tolerância geométrica (GD&T, nas normas ASME Y14.5 e ISO 1101) diz isso, a partir de referências que imitam como a peça é montada.

## As referências
- **A**: a face de baixo do suporte, que apoia na estrutura.
- **B**: uma borda maior, que encosta num batente.
- **C**: uma borda menor.

Primeiro a peça apoia em A, depois encosta em B e por fim em C: é a ordem em que ela é posicionada de verdade.

## O quadro de tolerância

![Quadro de tolerância do furo da bucha: o símbolo de posição, o diâmetro de 0,1 com o modificador de máximo material e as referências A, B e C; ao lado, a zona de tolerância, um cilindro de 0,1 milímetro de diâmetro em volta da posição exata](../figuras/quadro-tolerancia.svg)

- **Posição** do furo da bucha: $\varnothing 0{,}1$ em relação a A, B e C. O eixo do furo tem de ficar dentro de um cilindro de 0,1 mm de diâmetro em volta da posição exata, ou seja, a até $0{,}05\ \text{mm}$ dela para qualquer lado.
- **Perpendicularidade** do furo em relação a A: a bucha entra reta.
- **Planeza** da face A: a peça apoia sem balançar.

## O máximo material
O modificador Ⓜ (máximo material) dá uma folga a mais quando o furo sai maior: um furo maior aceita mais desalinhamento na montagem. Num furo de $\varnothing 10{,}0$ a $\varnothing 10{,}1$ com posição $\varnothing 0{,}1$ Ⓜ, o furo feito com $\varnothing 10{,}1$ pode estar a $\varnothing 0{,}2$ da posição exata:

$$\varnothing = 0{,}1 + (10{,}1 - 10{,}0) = 0{,}2\ \text{mm}$$

## No CATIA
No Drafting, use **Datum Feature** para as referências e **Geometrical Tolerance** para o quadro. No 3D, o workbench **Functional Tolerancing & Annotation** põe as mesmas anotações direto na peça.

Escreva ao lado de cada tolerância o motivo funcional ("a bucha precisa entrar sem forçar"): tolerância sem motivo vira custo sem benefício.
