Com o croqui e os diagramas, falta a primeira medida. O pré-dimensionamento trata a carga como estática e cobre a fadiga com uma tensão admissível baixa.

## O momento equivalente
Por von Mises, a flexão e a torção da mesma seção valem um só momento de flexão:

$$M_{eq} = \sqrt{M_f^2 + \tfrac{3}{4}M_t^2}$$

$$d = \sqrt[3]{\frac{32\,M_{eq}}{\pi\,\sigma_{adm}}} = 2{,}17\sqrt[3]{\frac{M_{eq}}{\sigma_{adm}}}$$

A tensão admissível é a dos quatro fatores (unidade 09). No eixo que gira, a flexão alterna, e o fator do tipo de carga fica entre 2 e 3.

![Eixo com degraus e, dentro dele, a linha tracejada do diâmetro mínimo de cada seção, que cresce com a raiz cúbica do momento equivalente; o eixo adotado fica sempre por fora dela.](../figuras/envelope-do-eixo.svg)

A mesma conta, feita em cada seção, dá a linha tracejada: o diâmetro mínimo. O eixo de verdade tem degraus e fica por fora dela.

## Adotar o diâmetro
- Some de 10 a 30%: o rasgo de chaveta e os degraus ainda não entraram na conta.
- Vá para uma medida de série. Os furos dos rolamentos, a partir de 20 mm, andam de 5 em 5.
- Dê aos outros trechos os degraus que a montagem pede.

## Quando só se conhece a torção
Antes de fixar os comprimentos, não há momento de flexão. A torção sozinha dá um primeiro número, com uma $\tau_{adm}$ baixa, para deixar lugar para a flexão:

$$d = 1{,}72\sqrt[3]{\frac{M_t}{\tau_{adm}}}$$

## Eixo vazado
Com $x = d_i/d_e$, o módulo da seção fica multiplicado por $1 - x^4$, e o diâmetro externo sai de

$$d_e = 2{,}17\sqrt[3]{\frac{M_{eq}}{\sigma_{adm}(1 - x^4)}}$$

**Exemplo.** Na seção crítica, $M_f = 480$ e $M_t = 290\ {\text{N}\cdot\text{m}}$. O aço tem $\sigma_e = 350\ \text{MPa}$. Com $a = 1$, $b = 2$, $c = 1$ e $d = 2$, $\sigma_{adm} = 87{,}5\ \text{MPa}$. Então $M_{eq} = 542\ {\text{N}\cdot\text{m}}$ e o diâmetro mínimo é $39{,}8\ \text{mm}$. Com 10 a 30% a mais, ele fica entre 44 e 52 mm: adote 45 mm e verifique à fadiga.
