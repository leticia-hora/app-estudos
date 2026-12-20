// confere a playlist de cada disciplina (app/features/videos/videos.js, 5.1): o que a tela mostra a partir do campo
// "playlist" do pacote.json, com pacotes sintéticos, e as playlists dos pacotes do repositório.
import fs from 'node:fs';
import { playlistDe, secaoVideos, URL_PLAYLIST } from '../app/features/videos/videos.js';
const ok = (c, m) => { console.log((c ? '✅ ' : '❌ ') + m); if (!c) process.exitCode = 1; };

const LINK = 'https://www.youtube.com/playlist?list=PLabcdefghijKLMNOP_-12';
let v = playlistDe({ playlist: { titulo: ' Aulas ', url: LINK, conferidaEm: '2026-12-19', nota: 'Na ordem do curso.' } });
ok(v.tipo === 'playlist' && v.titulo === 'Aulas' && v.url === LINK && v.nota === 'Na ordem do curso.', 'playlist conferida: título, link e nota');
v = playlistDe({ playlist: { nenhuma: 'As que achamos não cobrem o programa.', conferidaEm: '2026-12-19' } });
ok(v.tipo === 'nenhuma' && v.motivo === 'As que achamos não cobrem o programa.', 'sem uma boa playlist: o motivo');
ok(playlistDe({}) === null && playlistDe(null) === null && playlistDe({ playlist: 'x' }) === null, 'sem o campo: nada');
for (const [url, motivo] of [['https://www.youtube.com/watch?v=abc123def45', 'um vídeo solto'], ['http://www.youtube.com/playlist?list=PLabcdefghij', 'sem https'],
  ['https://evil.example/playlist?list=PLabcdefghij', 'outro site'], ['https://www.youtube.com/playlist?list=PLabc"onload="x', 'aspas no link'], ['javascript:alert(1)', 'javascript:']])
  ok(playlistDe({ playlist: { titulo: 'X', url } }) === null && !URL_PLAYLIST.test(url), `link recusado na tela: ${motivo}`);

// a seção da página da disciplina
const s = secaoVideos({ playlist: { titulo: 'Aulas <b>', url: LINK, nota: 'Nota.' } }).s;
ok(s.includes(`href="${LINK}"`) && s.includes('target="_blank"') && s.includes('rel="noopener"') && s.includes('abre fora do app'), 'o link abre fora do app, com rel="noopener"');
ok(s.includes('Aulas &lt;b&gt;') && !s.includes('<b>'), 'o título passa pelo escape');
ok(secaoVideos({ playlist: { nenhuma: 'Motivo.' } }).s.includes('Ainda não indicamos uma playlist') && !secaoVideos({ playlist: { nenhuma: 'Motivo.' } }).s.includes('href'), 'sem uma boa playlist: o aviso, sem link');
ok(secaoVideos({}).s.includes('ainda não foi escolhida'), 'sem o campo: a playlist ainda não foi escolhida');

// as playlists dos pacotes do repositório: todo pacote com o campo mostra a playlist ou o motivo
const raiz = new URL('../conteudo/', import.meta.url);
for (const area of ['eesc', 'aeronautica', 'softwares', 'idiomas']) {
  const pasta = new URL(`${area}/`, raiz);
  if (!fs.existsSync(pasta)) continue;
  for (const cod of fs.readdirSync(pasta).filter(c => fs.existsSync(new URL(`${c}/pacote.json`, pasta)))) {
    const p = JSON.parse(fs.readFileSync(new URL(`${cod}/pacote.json`, pasta), 'utf8'));
    if (p.playlist) ok(playlistDe(p) !== null, `${cod}: a playlist do pacote aparece na tela (${playlistDe(p)?.tipo})`);
  }
}
