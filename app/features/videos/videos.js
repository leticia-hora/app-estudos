/* videos.js — a playlist do YouTube de cada disciplina (5.1, R18, D05): só playlists conferidas, em português, para assistir
   antes das questões; quando não há uma boa, o aviso, em vez de indicar uma fraca. Vem do campo "playlist" do pacote.json
   (conteudo/LEIAME.md). Sem DOM no topo do módulo, para os testes importarem no Node. */
import { H, raw, ic } from "../../core/util.js";

// a validação (ferramentas/pacote.py) barra no repositório o que não for playlist do YouTube; a tela confere de novo
export const URL_PLAYLIST = /^https:\/\/www\.youtube\.com\/playlist\?list=[A-Za-z0-9_-]{10,64}$/;

// o que mostrar: { tipo: "playlist", titulo, url, nota } | { tipo: "nenhuma", motivo } | null (sem o campo ou fora do formato)
export function playlistDe(pacote) {
  const p = pacote?.playlist;
  if (!p || typeof p !== "object") return null;
  const texto = v => typeof v === "string" ? v.trim() : "";
  if (texto(p.nenhuma)) return { tipo: "nenhuma", motivo: texto(p.nenhuma) };
  if (texto(p.titulo) && URL_PLAYLIST.test(p.url ?? "")) return { tipo: "playlist", titulo: texto(p.titulo), url: p.url, nota: texto(p.nota) };
  return null;
}

// a seção "Vídeos" da página da disciplina, antes da Teoria; o link abre fora do app
export function secaoVideos(pacote) {
  const v = playlistDe(pacote);
  if (!v) return H`<h2>Vídeos</h2><p class="nota">A playlist desta disciplina ainda não foi escolhida.</p>`;
  if (v.tipo === "nenhuma") return H`<h2>Vídeos</h2><p>Ainda não indicamos uma playlist para esta disciplina.</p><p class="nota">${v.motivo}</p>`;
  return H`<h2>Vídeos</h2>
    <a class="linha" href="${v.url}" target="_blank" rel="noopener"><span class="linha-icone">${raw(ic.play)}</span><span class="linha-texto"><span class="linha-titulo">${v.titulo}</span><span class="linha-sub">Playlist no YouTube · abre fora do app</span></span></a>
    ${v.nota && H`<p class="nota">${v.nota}</p>`}`;
}
