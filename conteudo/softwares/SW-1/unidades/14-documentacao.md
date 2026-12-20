Um projeto só é útil se outra pessoa (ou você, daqui a seis meses) conseguir achar o arquivo certo e entender o que foi decidido.

## Números e nomes
- Cada peça tem um **número** fixo, como SUPORTE-001, e um **nome** que diz o que ela é. O número não muda quando a peça muda; a revisão, sim.
- O nome do arquivo segue o número e a revisão: **SUPORTE-001_A.CATPart** para a revisão A.

## Revisões

![Tabela de revisões do suporte: a revisão A, com a primeira versão, e a B, com o furo da bucha mudado de 20 para 25 milímetros, cada uma com o motivo e a data](../figuras/revisoes.svg)

- A primeira versão é a **A**. Toda mudança que altera a forma, o ajuste ou a função gera uma revisão nova (**B**, **C**…), com o que mudou, por quê e quando.
- Guarde as revisões antigas: elas explicam o caminho até a atual.
- No CATIA, a revisão fica em **Properties → Product → Revision**, e aparece na legenda do desenho.

## O resumo do projeto
Uma página com:
- o objetivo (o que a peça ou a montagem faz) e os requisitos;
- as hipóteses e as decisões, cada uma com o motivo;
- a lista de arquivos, com o número, a revisão e o que cada um tem;
- prints da árvore, do sólido e do desenho;
- o que ficou para depois.

## Onde guardar
Uma pasta por projeto, com subpastas para os modelos, os desenhos e os prints, e o resumo na raiz. No GitHub, o README faz o papel do resumo, e o histórico guarda as versões. Numa empresa, o sistema de gestão do ciclo de vida do produto (PLM) faz esse papel; os exemplos desta trilha são públicos e acadêmicos, sem nada interno de empresa.
