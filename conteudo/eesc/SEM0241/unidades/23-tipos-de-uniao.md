O eixo gira, e a engrenagem, a polia ou o volante precisam girar com ele. A parte da roda que abraça o eixo é o **cubo**. A união entre os dois leva o momento de torção, às vezes uma força axial, e quase sempre precisa desmontar.

![Três seções de um cubo no eixo: por atrito, com a pressão em toda a volta; por forma, com uma chaveta; e por forma com aperto, com uma cunha que também empurra o cubo.](../figuras/tipos-de-uniao.svg)

## As três famílias
- **Por atrito:** a pressão entre o cubo e o eixo segura. São o ajuste forçado, o assento cônico e o cubo partido.
  - Não abre rasgo no eixo, centra bem e aceita a inversão do giro.
  - Se a carga passa do atrito, o cubo escorrega.
- **Por forma:** uma peça ou um dente trava o giro. São o pino, a chaveta plana, a meia-lua e o eixo estriado.
  - É fácil de montar e de desmontar.
  - O rasgo concentra tensão no eixo, e a folga bate a cada inversão.
- **Por forma, com aperto:** uma cunha entra à força entre o eixo e o cubo. São as chavetas inclinadas.
  - Somam a forma e o atrito, mas empurram o cubo para um lado e tiram a roda de centro.

## O tamanho do cubo
![Corte de um cubo no eixo, com o comprimento L, a espessura S, o diâmetro d do eixo e o diâmetro D do cubo.](../figuras/medidas-do-cubo.svg)

O projeto começa por uma estimativa, que depois se verifica:

$$L = x\sqrt[3]{M_t} \qquad S = y\sqrt[3]{M_t}$$

O diâmetro do cubo é $D = d + 2S$. Os fatores vêm de uma tabela, conforme a união e o material do cubo:
- aço, por atrito: $x$ de 0,21 a 0,35 e $y$ de 0,18 a 0,26;
- aço, com chaveta: $x$ de 0,35 a 0,46 e $y$ de 0,14 a 0,18;
- ferro fundido, com chaveta: $x$ de 0,53 a 0,70 e $y$ de 0,18 a 0,21.

**Cuidado com a unidade.** A tabela é antiga: o momento entra em ${\text{kgf}\cdot\text{cm}}$, e as medidas saem em centímetros. Um ${\text{N}\cdot\text{m}}$ vale $10{,}2\ {\text{kgf}\cdot\text{cm}}$.

O comprimento do cubo fica entre uma e duas vezes a largura da roda. Se a conta pede mais que o dobro, troque a união por outra mais compacta.

**Exemplo.** Uma chaveta une um cubo de aço a um eixo de $50\ \text{mm}$, com $M_t = 300\ {\text{N}\cdot\text{m}}$. O momento vale $3060\ {\text{kgf}\cdot\text{cm}}$ e a raiz cúbica dele é $14{,}5$. Com $x = 0{,}40$ e $y = 0{,}16$, o cubo tem $L = 58\ \text{mm}$, $S = 23\ \text{mm}$ e $D = 96\ \text{mm}$.
