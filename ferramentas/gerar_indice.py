"""Gera conteudo/indice.json com os pacotes de conteúdo existentes.

Roda na publicação do GitHub Pages; o arquivo gerado não entra no repositório (está no .gitignore),
então ninguém edita o mesmo índice e não há conflito de merge.
Uso: python3 ferramentas/gerar_indice.py
"""
import json
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
pacotes = []
for area in ("eesc", "aeronautica", "softwares", "idiomas"):
    base = RAIZ / "conteudo" / area
    if not base.exists():
        continue
    for pasta in sorted(p for p in base.iterdir() if p.is_dir()):
        meta = pasta / "pacote.json"
        if meta.exists():
            info = json.loads(meta.read_text(encoding="utf-8"))
            pacotes.append({
                "area": area,
                "id": info.get("id", pasta.name),
                "titulo": info.get("titulo", pasta.name),
                "caminho": f"conteudo/{area}/{pasta.name}/",
            })

saida = RAIZ / "conteudo" / "indice.json"
saida.write_text(json.dumps({"pacotes": pacotes}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(f"conteudo/indice.json: {len(pacotes)} pacote(s)")
