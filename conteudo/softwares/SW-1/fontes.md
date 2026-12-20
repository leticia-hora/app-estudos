# Fontes · SW-1 CATIA V5

O texto, as figuras e as questões foram escritos por nós, com exemplos públicos ou acadêmicos (o suporte com bucha, a nervura simplificada e o trecho de asa com perfil NACA). Nada da Embraer entra neste pacote (C04): o estudo dos documentos internos de padronização é pelos prompts do Copilot, na página da trilha.

## Consultadas
- **Documentação do CATIA V5**, da Dassault Systèmes, nos guias do Sketcher, do Part Design, do Assembly Design, do Drafting, do Generative Shape Design e do Functional Tolerancing & Annotation: os nomes dos comandos, das janelas e das opções, que ficam em inglês, como na tela.
- **Relatório NACA 460** (E. N. Jacobs, K. E. Ward e R. M. Pinkerton, 1933), *The characteristics of 78 related airfoil sections from tests in the variable-density wind tunnel*, e **Theory of Wing Sections** (I. H. Abbott e A. E. von Doenhoff, 1959): a numeração dos perfis de 4 dígitos, a distribuição de espessura (com o coeficiente 0,1015, de bordo de fuga aberto) e a linha média.
- **ASME Y14.5** e **ISO 1101**: as referências, o quadro de tolerância, a tolerância de posição e o modificador de máximo material.
- **ABNT NBR 10067** (vistas, no 1º diedro) e **NBR 10126** (cotagem): as regras de desenho técnico citadas nas unidades 9 e 10.

## Valores usados
- Massa específica da liga de alumínio 2024-T3: 2780 kg/m³ (valor de referência dos manuais de materiais aeronáuticos, como o MMPDS).
- Massa específica do alumínio genérico da biblioteca de materiais do CATIA: 2710 kg/m³.
- As medidas do suporte, da bucha, do pino, da nervura e do trecho de asa são do exemplo, escolhidas para as contas darem números redondos.

## Conferido no SymPy
O `verificacao.py` confere as contas das unidades (a fórmula D = L/3, a massa da alma, os graus de liberdade, a escala, a tolerância de posição com máximo material, a espessura e a linha média do perfil NACA e a área em planta do trecho de asa), com o trecho exato que tem de estar no texto, e as 14 respostas numéricas.
