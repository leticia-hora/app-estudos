# Testes do App de Estudos (Bloco 1)

Arquivos de verificação usados nas sub-etapas 1.1 a 1.6. Não são carregados pelo app.

Como rodar (numa sessão com Node 22 e Playwright com WebKit e Chromium):
1. Baixe os arquivos do artifact (read_file com paths) para uma pasta, mantendo app/ e testes/.
2. `node testes/server.mjs <pasta-do-app> 8765` (servidor com banco simulado que imita a API db do artifact).
3. Rode cada teste: `node testes/t12.mjs` (banco e backup), `t13` (catálogo), `t14` e `t14b` (matrícula e abas),
   `t15` (cronômetro com relógio controlado), `t16` (corrente e histórico) e `TZ=America/Sao_Paulo node testes/t16calc.mjs`.
4. Visual: `node testes/visual.mjs http://localhost:8765 <saida> inicio,disciplinas,... 1 <seed.json>`
   (360/390/430 px em WebKit com perfil de iPhone e 1280 px em Chromium, claro e escuro; mede estouro horizontal e erros).

Os caminhos de import do Playwright e do sharp apontam para /opt/npm-tools; ajuste se a sessão for outra.
Resultado do checkpoint do Bloco 1 (29/11/2026): 110 verificações, 0 falhas.

scripts/ (salvos como .py.txt; renomeie para .py): parse_grade.py e build_data.py geram data/catalogo-18063.json a partir da página do Júpiter;
confere_catalogo.py compara o catálogo com a página oficial item por item.
