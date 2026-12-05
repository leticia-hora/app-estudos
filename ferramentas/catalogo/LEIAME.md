# Scripts do catálogo (Bloco 1)

Usados para montar `conteudo/catalogos/eesc-18063.json` a partir da grade do Júpiter Web. Ficam aqui para refazer o catálogo se a grade mudar.

- `parse_grade.py`: lê a página da grade salva do Júpiter (HTML) e gera um JSON com disciplinas e subtotais. Precisa do `beautifulsoup4`.
- `build_data.py`: monta o catálogo e as trilhas no formato do app. Ele também gerava o `katex.css` com fontes embutidas do app antigo; essa parte não é mais usada, porque o KaTeX agora fica em `app/vendor/katex/`.
- `confere_catalogo.py`: compara o catálogo com a página do Júpiter, item por item.

As páginas salvas do Júpiter não entram no repositório. Os caminhos dentro dos scripts são os da sessão do Bloco 1: ajuste antes de rodar.
