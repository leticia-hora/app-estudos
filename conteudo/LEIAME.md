# Conteúdo

- `catalogos/eesc-18063.json`: as 63 disciplinas obrigatórias do currículo 18063 da Mecânica EESC, conferidas item por item com o Júpiter Web no Bloco 1 (D11).
- `trilhas.json`: as trilhas de Aeronáutica, Softwares e Idiomas. Arquivo compartilhado: só a dona muda (Letícia).
- Pacotes: uma pasta por disciplina ou trilha, dentro da área: `eesc/`, `aeronautica/`, `softwares/`, `idiomas/`. O nome da área é o mesmo dos dados e das cores do design.

## Formato de um pacote (proposta; fechado na sub-etapa 3.1)
`pacote.json` (id, titulo, area, ementa, tópicos) · `unidades/*.md` (teoria em unidades de 5 a 10 min, fórmulas em LaTeX) · `questoes/*.json` (níveis N1 a N4, resolução, gabarito) · `figuras/*.svg` · `fontes.md` · `verificacao.py`.

## Regras
- Toda fórmula e resposta numérica tem um assert no `verificacao.py` do pacote (SymPy). A validação roda esse arquivo em todo pull request.
- Escrito por nós, com as fontes citadas no `fontes.md`. Nada copiado de livros, apostilas, slides ou provas.
- Nada da Embraer. A trilha CATIA usa exemplos públicos ou acadêmicos; o que depender de documentos da Embraer vira prompt para o Copilot da empresa.
- `indice.json` é gerado na publicação: não crie nem edite.
