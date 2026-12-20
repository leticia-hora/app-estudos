/* sw.js — service worker: o app abre sem internet.
   Responde do cache e atualiza o cache em segundo plano (stale-while-revalidate),
   então uma publicação nova aparece na abertura seguinte do app. */
// ponytail: só a casca entra no cache na instalação; o resto entra no primeiro uso. A página da disciplina baixa o
// pacote inteiro (unidades, questões, figuras e o KaTeX) em segundo plano, então ele abre offline depois da primeira visita.
const CACHE = "app-estudos-1";  // troque o número só se a forma de guardar mudar
// o que o app precisa para abrir offline já na primeira vez; testes/casca.test.mjs confere se cada arquivo existe
const CASCA = [
  "./",
  "manifest.webmanifest",
  "app/ui/fontes.css",
  "app/ui/tokens.css",
  "app/ui/base.css",
  "app/ui/componentes.css",
  "app/ui/componentes.js",
  "app/ui/graficos.js",
  "app/core/rotas.js",
  "app/core/util.js",
  "app/core/backup.js",
  "app/core/sincronia.js",
  "app/core/dados.js",
  "app/features/dados/tela.js",
  "app/core/calc.js",
  "app/features/disciplinas/catalogo.js",
  "app/features/disciplinas/tela.js",
  "app/features/notas/notas.js",
  "app/features/notas/tela.js",
  "app/features/desempenho/desempenho.js",
  "app/features/desempenho/tela.js",
  "app/features/desempenho/resumos.js",
  "app/features/desempenho/resumos-tela.js",
  "app/features/desempenho/estudo-nota.js",
  "app/features/desempenho/foco.js",
  "app/features/desempenho/foco-tela.js",
  "conteudo/catalogos/eesc-18063.json",
  "conteudo/trilhas.json",
  "conteudo/competencias.json",
  "app/features/cronometro/sessao.js",
  "app/features/cronometro/ativa.js",
  "app/features/cronometro/tela.js",
  "app/features/cronometro/resumo.js",
  "app/features/constancia/tela.js",
  "app/features/hoje/sugestoes.js",
  "app/features/hoje/tela.js",
  "app/core/formulas.js",
  "app/features/leitor/pacote.js",
  "app/features/leitor/tela.js",
  "app/features/leitor/figuras.js",
  "app/features/videos/videos.js",
  "app/features/areas/certificacao.js",
  "app/features/areas/tela.js",
  "app/features/areas/projeto.js",
  "app/features/areas/softwares-tela.js",
  "app/features/idiomas/idiomas.js",
  "app/features/idiomas/tela.js",
  "app/features/competencias/competencias.js",
  "app/features/competencias/tela.js",
  "app/features/disciplinas/minhas.js",
  "app/features/disciplinas/minhas-tela.js",
  "app/features/blocos/blocos.js",
  "app/features/blocos/tela.js",
  "app/features/questoes/teste.js",
  "app/features/questoes/tela.js",
  "app/features/questoes/prompt.js",
  "app/features/revisoes/escada.js",
  "app/features/revisoes/tela.js",
  "app/features/revisoes/pratica.js",
  "app/features/revisoes/pratica-tela.js",
  "app/ui/arvore.js",
  "app/features/arvore/crescimento.js",
  "app/features/arvore/tela.js",
  "app/ui/cantinho.css",
  "app/features/cantinho/trilha.js",
  "app/features/cantinho/cena.js",
  "app/features/cantinho/musica.js",
  "app/features/cantinho/tela.js",
  "conteudo/cantinhos/vitor/cantinho.json",
  "conteudo/cantinhos/vitor/EDPOO.json",
  "app/ui/icones/icone.svg",
  "app/ui/icones/icone-180.png",
  "app/ui/icones/icone-192.png",
  "app/ui/icones/icone-512.png",
  "app/ui/icones/icone-maskable-512.png",
  "app/vendor/fonts/figtree-latin-400-normal.woff2",
  "app/vendor/fonts/figtree-latin-600-normal.woff2",
  "app/vendor/fonts/figtree-latin-700-normal.woff2",
  "app/vendor/fonts/fraunces-latin-600-normal.woff2"
];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CASCA.map(u => new Request(u, { cache: "no-cache" })))));
});

self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(nomes => Promise.all(nomes.filter(n => n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim())
));

self.addEventListener("fetch", e => {
  const pedido = e.request;
  if (pedido.method !== "GET" || new URL(pedido.url).origin !== location.origin) return;
  const rede = fetch(pedido, { cache: "no-cache" });  // confere no servidor (304 se nada mudou), sem esperar o cache HTTP vencer
  const copia = rede.then(r => r.clone());  // clona antes de a página ler a resposta
  e.respondWith(caches.match(pedido, { ignoreSearch: true }).then(salvo => salvo || rede));
  e.waitUntil(copia.then(r => r.ok && caches.open(CACHE).then(c => c.put(pedido, r))).catch(() => {}));
});
