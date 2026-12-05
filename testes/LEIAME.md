# Testes

Cada arquivo `*.test.mjs` roda com Node e termina com erro se algo falhar. A validação automática roda todos nos pull requests.

```
TZ=America/Sao_Paulo node testes/calc.test.mjs
```

- `calc.test.mjs`: as contas puras de `app/core/calc.js` (corrente, tempo por matéria, totais) contra contas feitas à mão. Veio do Bloco 1 (`t16calc.mjs`) com os dados em `dados16.mjs`. Precisa continuar passando quando `calc.js` virar módulo ES (2.1).

Os testes de tela do Bloco 1 dependiam do banco do artifact e estão em `legado/bloco1/testes/` só como referência.
