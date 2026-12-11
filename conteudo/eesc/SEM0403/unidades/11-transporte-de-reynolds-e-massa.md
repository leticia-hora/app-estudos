As leis da física (conservação da massa, segunda lei de Newton, primeira lei da termodinâmica) valem para um **sistema**: uma porção fixa de matéria. Num escoamento, o fluido não para quieto; é mais prático olhar uma região fixa do espaço, o **volume de controle**, com fluido entrando e saindo pela **superfície de controle**.

## O teorema de transporte de Reynolds

![Um tanque como volume de controle, desenhado com linha tracejada. Água entra por um tubo em cima, com vazão mássica de entrada, e sai por um tubo embaixo, com vazão de saída. O nível h do tanque muda com o tempo. Na entrada, o vetor normal n aponta para fora, contra a velocidade.](../figuras/vc-tanque.svg)

O teorema faz a ponte. Para uma grandeza $B$ do sistema, com $b$ o quanto dela há por unidade de massa:

$$\frac{dB_{\text{sist}}}{dt} = \frac{d}{dt}\int_{VC} \rho b\, dV + \int_{SC} \rho b\, \vec V \cdot \vec n\, dA$$

A variação no sistema é a variação dentro do volume de controle mais o que sai pela superfície menos o que entra. Com $\vec n$ apontando para fora, $\vec V \cdot \vec n$ é positivo onde o fluido sai e negativo onde entra.

## Conservação da massa

Com $B$ a massa ($b = 1$), a massa do sistema não muda:

$$\frac{d}{dt}\int_{VC} \rho\, dV + \sum \dot m_{\text{sai}} - \sum \dot m_{\text{entra}} = 0$$

Em regime permanente, a primeira parcela some e o que entra é igual ao que sai.

**Exemplo.** Um tanque de água com $0{,}5\ \text{m}^2$ de base recebe $2\ \text{kg/s}$ e perde $0{,}5\ \text{kg/s}$. A massa dentro dele cresce $1{,}5\ \text{kg/s}$, e o nível sobe

$$\frac{dh}{dt} = \frac{1{,}5}{1000 \cdot 0{,}5} = 0{,}003\ \text{m/s} = 3\ \text{mm/s}$$

## Perfis e superfícies de controle bem escolhidas

Quando a velocidade varia ao longo de uma seção, a vazão é a integral $\int \rho\, \vec V \cdot \vec n\, dA$, como na unidade de vazão. Escolha a superfície de controle:
- perpendicular ao escoamento nas entradas e saídas, para $\vec V \cdot \vec n = \pm V$;
- rente às paredes sólidas, por onde nada passa;
- cortando onde você conhece a velocidade ou quer descobrir alguma coisa.

Um caso que a prova cobra: um escoamento uniforme encontra uma placa e sai com um perfil mais lento perto dela. A massa que falta na saída escapou pela fronteira de cima do volume de controle, e é a continuidade que dá esse valor.
