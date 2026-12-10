# Testes

Cada arquivo `*.test.mjs` roda com Node e termina com erro se algo falhar. A validação automática roda todos nos pull requests.

```
TZ=America/Sao_Paulo node testes/calc.test.mjs
```

- `calc.test.mjs`: as contas puras de `app/core/calc.js` (corrente, tempo por matéria, totais) contra contas feitas à mão. Veio do Bloco 1 (`t16calc.mjs`) com os dados em `dados16.mjs`.
- `casca.test.mjs`: as rotas (`app/core/rotas.js`) e os arquivos da casca: tudo o que o `index.html` carrega, direto ou pelos `import` dos módulos, existe e está na lista do `sw.js`, para o app abrir offline, e os ícones do manifest existem.
- `backup.test.mjs`: o backup de `app/core/backup.js`: ida e volta do arquivo, mesclagem registro a registro (vale o mais novo, e a lápide de um registro apagado também viaja), o importador da v0.5 e arquivos inválidos. Só dados sintéticos.
- `componentes.test.mjs`: a marcação de `app/ui/componentes.js`: os segmentos (feitos, o atual e os restantes), o anel da meta (fica entre vazio e cheio, sem quebrar com meta zero) e os dias da semana, com o estado de cada dia escrito para o leitor de tela.
- `disciplinas.test.mjs`: o catálogo e a matrícula de `app/features/disciplinas/catalogo.js`, com o catálogo do repositório e registros sintéticos: a junção das obrigatórias com as adicionadas, a busca sem acento, os períodos, "abre caminho para", a matrícula (com o `desde`) e a conferência da disciplina adicionada pelo código.

Os testes de tela do Bloco 1 dependiam do banco do artifact e estão em `legado/bloco1/testes/` só como referência.
