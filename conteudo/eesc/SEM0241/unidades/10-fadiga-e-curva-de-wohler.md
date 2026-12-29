Uma peça pode quebrar com uma tensão bem abaixo do escoamento, se essa tensão se repetir muitas vezes. É a **fadiga**, a causa mais comum de quebra em máquinas.

![Seção quebrada de um eixo: a trinca começa no canto do rasgo de chaveta, avança com marcas de praia e termina numa zona áspera do lado oposto.](../figuras/fratura-por-fadiga.svg)

## Como a peça quebra
- **Início:** a trinca nasce na superfície ou logo abaixo, quase sempre num entalhe, num risco ou num defeito.
- **Propagação:** ela cresce um pouco a cada ciclo. Essa parte da seção fica lisa, com marcas de praia.
- **Ruptura:** o que sobra da seção não aguenta mais e quebra de uma vez. Essa zona fica áspera.

Não há aviso, porque a peça quase não se deforma antes de quebrar.

Três condições causam a fadiga: tensão máxima alta, diferença grande entre a máxima e a mínima e muitos ciclos. Entalhes, acabamento grosseiro, corrosão, tração residual e sobrecargas aceleram o processo. O que conta é o número de ciclos, e não o tempo: sem corrosão nem calor, a frequência não importa.

## A curva de Wöhler
O ensaio flete um corpo de prova polido que gira e conta os ciclos até a quebra. Repetido com várias tensões, ele dá a **curva de Wöhler**, ou curva $S\text{–}N$, em escalas logarítmicas.

![Curva de Wöhler em escalas logarítmicas: a zona I até mil ciclos, a zona II, inclinada, até N c, e a zona III, horizontal no limite de fadiga do aço; a curva do alumínio continua a descer.](../figuras/curva-de-wohler.svg)

- **Zona I, até mil ciclos:** o cálculo é o da carga estática.
- **Zona II, de mil ciclos até o número crítico:** a vida é finita. Nos aços, $N_c$ fica entre $10^6$ e $10^7$ ciclos.
- **Zona III:** abaixo do **limite de fadiga** $S_F$, a vida é infinita.

O alumínio, o cobre, o magnésio e os plásticos não têm esse patamar. O $S_F$ deles é dado a $10^8$ ciclos, por convenção, e não garante vida infinita.

Peças iguais, na mesma tensão, quebram em números de ciclos bem diferentes. A curva é uma média de muitos ensaios, e por isso o projeto precisa de coeficientes de segurança.

## Sem ensaio
Nos aços, uma primeira estimativa sai da tensão de ruptura:
- flexão: $S_F$ de $0{,}4$ a $0{,}6\,\sigma_{rt}$;
- força axial: de $0{,}3$ a $0{,}4\,\sigma_{rt}$;
- torção: de $0{,}18$ a $0{,}3\,\sigma_{rt}$.

**Exemplo.** Um eixo a $1500\ \text{rpm}$ chega a $10^7$ ciclos em $10^7/(1500 \times 60) = 111\ \text{h}$, menos de cinco dias. Por isso quase todo eixo se projeta para a vida infinita.
