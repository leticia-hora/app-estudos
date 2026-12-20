Uma montagem (o arquivo CATProduct) não copia as peças: ela aponta para os arquivos CATPart e guarda onde cada uma fica. Este desafio monta três peças: o suporte, a bucha e um pino que passa por ela.

![Montagem explodida: o suporte embaixo, a bucha acima do furo central e o pino acima da bucha, os três alinhados por um mesmo eixo vertical](../figuras/montagem.svg)

## As peças
- Separe a bucha do suporte: num CATPart novo, **BUCHA-001**, modele o tubo com as mesmas medidas (20 mm por fora, 16 mm por dentro e 10 mm de comprimento). No **SUPORTE-001**, apague o corpo **Bucha**, depois de guardar uma cópia do arquivo.
- Crie o **PINO-001**: um cilindro de 16 mm de diâmetro e 30 mm de comprimento.

## Montar
- **File → New → Product**, com o nome **CONJUNTO-SUPORTE**.
- Selecione o produto na árvore e use **Insert → Existing Component** para trazer as três peças.
- **Fix Component** no suporte: ele vira a referência que não se mexe.
- **Coincidence Constraint** entre o eixo do furo do suporte e o eixo da bucha (passe o mouse sobre a face cilíndrica até aparecer o eixo).
- **Coincidence** entre a face de cima da bucha e a face de cima do suporte, com as normais no mesmo sentido.
- Para o pino: eixo com eixo e uma **Offset Constraint** de 10 mm entre a ponta dele e a face de baixo do suporte.
- **Update All** aplica as restrições. Uma restrição com o símbolo de atualização ainda não foi aplicada.

## Número e nome
Cada peça tem um **Part Number**, o código (como BUCHA-001), que é o mesmo em qualquer montagem. Cada ocorrência dela na montagem tem um **Instance Name** (como BUCHA-001.1). Confira os dois em **Properties → Product**.
