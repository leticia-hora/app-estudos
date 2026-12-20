"""Validação do repositório. Roda nos pull requests e deve rodar antes de cada PR.

Uso: python3 ferramentas/validar.py
Confere: arquivos proibidos, segredos, JSON válido, catálogo, trilhas, o formato de cada pacote e a verificação no SymPy dele.
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

from pacote import conferir_pacote, conferir_trilha, conferir_idioma

RAIZ = Path(__file__).resolve().parent.parent
IGNORAR = {".git", "node_modules", "_site"}
PROIBIDOS = {".pdf", ".epub", ".djvu", ".mobi", ".ppt", ".pptx", ".doc", ".docx", ".key", ".pem", ".p12", ".pfx", ".mp4", ".mov", ".avi", ".mkv"}
BINARIOS = {".woff2", ".woff", ".ttf", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico"}
SEGREDOS = [r"ghp_[A-Za-z0-9]{36}", r"github_pat_[A-Za-z0-9_]{22,}", r"sk-ant-[A-Za-z0-9_-]{20,}",
            r"AKIA[0-9A-Z]{16}", r"-----BEGIN [A-Z ]*PRIVATE KEY-----"]
AREAS = ("eesc", "aeronautica", "softwares", "idiomas")
erros = []


def rel(p):
    return p.relative_to(RAIZ).as_posix()


def arquivos():
    for p in RAIZ.rglob("*"):
        if p.is_file() and not set(p.relative_to(RAIZ).parts) & IGNORAR:
            yield p


# 1. Arquivos proibidos e segredos
for p in arquivos():
    if p.suffix.lower() in PROIBIDOS or p.name == ".env":
        erros.append(f"{rel(p)}: tipo de arquivo proibido no repositório (PDF, e-book, slides, vídeo, chave ou .env)")
    if p.suffix.lower() in BINARIOS:
        continue
    try:
        texto = p.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        continue
    if p.name == "validar.py":
        continue
    for padrao in SEGREDOS:
        if re.search(padrao, texto):
            erros.append(f"{rel(p)}: parece conter um segredo; tire do código e revogue a chave")

# 2. JSON válido
dados = {}
for p in arquivos():
    if p.suffix == ".json" and "vendor" not in p.parts:
        try:
            dados[rel(p)] = json.loads(p.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            erros.append(f"{rel(p)}: JSON inválido ({e})")

# 3. Catálogos de disciplinas
for caminho, cat in dados.items():
    if not caminho.startswith("conteudo/catalogos/"):
        continue
    lista = cat.get("disciplinas") if isinstance(cat, dict) else None
    if not isinstance(lista, list) or not lista:
        erros.append(f"{caminho}: falta a lista 'disciplinas'")
        continue
    vistos = set()
    for i, d in enumerate(lista):
        for campo, tipo in (("codigo", str), ("nome", str), ("periodo", int), ("creditosAula", int), ("creditosTrab", int), ("ch", int)):
            if not isinstance(d.get(campo), tipo):
                erros.append(f"{caminho}: disciplina {i} sem '{campo}' válido")
        if d.get("codigo") in vistos:
            erros.append(f"{caminho}: código repetido {d.get('codigo')}")
        vistos.add(d.get("codigo"))

# 4. Trilhas
trilhas = dados.get("conteudo/trilhas.json")
if trilhas is None:
    erros.append("conteudo/trilhas.json: arquivo ausente")
else:
    for i, t in enumerate(trilhas.get("trilhas", [])):
        if t.get("area") not in AREAS:
            erros.append(f"conteudo/trilhas.json: trilha {i} com área inválida ({t.get('area')})")
        if not t.get("codigo") or not t.get("nome"):
            erros.append(f"conteudo/trilhas.json: trilha {i} sem código ou nome")

# 4b. Competências (5.5, AD01): cada uma com id, nome e fontes; cada fonte é "eesc" (as disciplinas da EESC) ou o código de
# uma trilha do conteudo/trilhas.json
comp = dados.get("conteudo/competencias.json")
if comp is None:
    erros.append("conteudo/competencias.json: arquivo ausente")
else:
    codigos = {t.get("codigo") for t in (trilhas or {}).get("trilhas", [])}
    ids = set()
    for i, c in enumerate(comp.get("competencias", [])):
        if not c.get("id") or not c.get("nome") or c.get("id") in ids:
            erros.append(f"conteudo/competencias.json: competência {i} sem id ou nome, ou com id repetido")
        ids.add(c.get("id"))
        if c.get("area") not in AREAS:
            erros.append(f"conteudo/competencias.json: competência {c.get('id')} com área inválida ({c.get('area')})")
        fontes = c.get("fontes")
        if not isinstance(fontes, list) or not fontes:
            erros.append(f"conteudo/competencias.json: competência {c.get('id')} sem fontes")
            continue
        for f in fontes:
            if f != "eesc" and f not in codigos:
                erros.append(f"conteudo/competencias.json: a fonte {f} da competência {c.get('id')} não está no conteudo/trilhas.json")

# 5. Pacotes de conteúdo: o formato da 3.1 (ferramentas/pacote.py) e o verificacao.py (SymPy) passando; e as trilhas de
# projeto da 5.3 (trilha.json) e as de idioma da 5.4 (idioma.json), que podem vir sozinhas na pasta, sem pacote
pacotes = trilhas_projeto = trilhas_idioma = 0
for area in AREAS:
    base = RAIZ / "conteudo" / area
    if not base.exists():
        continue
    for pasta in sorted(p for p in base.iterdir() if p.is_dir()):
        if (pasta / "idioma.json").exists():
            trilhas_idioma += 1
            erros += conferir_idioma(pasta)
            if not (pasta / "pacote.json").exists():
                continue
        if (pasta / "trilha.json").exists():
            trilhas_projeto += 1
            erros += conferir_trilha(pasta, area)
            if not (pasta / "pacote.json").exists():
                continue
        pacotes += 1
        problemas = conferir_pacote(pasta, area)
        erros += problemas
        if problemas and not (pasta / "pacote.json").exists():
            continue
        verif = pasta / "verificacao.py"
        if verif.exists():
            r = subprocess.run([sys.executable, verif.name], capture_output=True, text=True, encoding="utf-8", errors="replace", cwd=pasta,
                               env={**os.environ, "PYTHONIOENCODING": "utf-8"})  # o acento da mensagem chega certo no Windows
            if r.returncode != 0:
                erros.append(f"{rel(verif)}: a verificação no SymPy falhou\n{(r.stdout + r.stderr)[-1200:]}")
        elif (pasta / "questoes").exists():
            erros.append(f"{rel(pasta)}: tem questões mas não tem verificacao.py")

if erros:
    print("❌ Validação falhou:")
    for e in erros:
        print(" -", e)
    sys.exit(1)
print(f"✅ Validação ok: {len(dados)} arquivos JSON, {pacotes} pacote(s), {trilhas_projeto} trilha(s) de projeto, {trilhas_idioma} trilha(s) de idioma, nenhum arquivo proibido, nenhum segredo.")
