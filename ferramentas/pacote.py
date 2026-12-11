"""Confere um pacote de conteúdo no formato da 3.1 (conteudo/LEIAME.md). Usado pelo validar.py.

conferir_pacote(pasta, area) devolve a lista de erros, vazia se o pacote está certo. Não roda o verificacao.py
(isso fica no validar.py) nem compila as fórmulas (testes/pacotes.test.mjs).
"""
import json
import re
from pathlib import Path

ID_UNIDADE = re.compile(r"^\d{2}-[a-z0-9]+(-[a-z0-9]+)*$")
ID_QUESTAO = re.compile(r"^q\d{2,}$")
FIGURA = re.compile(r"!\[([^\]]*)\]\(\.\./figuras/([^)]+)\)")
COR_ATRIBUTO = re.compile(r"\b(fill|stroke|stop-color|color)\s*[=:]\s*[\"']?([^\"';>]+)")
COR_ESCRITA = re.compile(r"#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(")


def _texto(v):
    return isinstance(v, str) and v.strip() != ""


def _numero(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool)


def conferir_pacote(pasta, area):
    pasta = Path(pasta)
    nome = f"conteudo/{area}/{pasta.name}"
    erros = []
    err = lambda msg: erros.append(f"{nome}/{msg}")

    try:
        info = json.loads((pasta / "pacote.json").read_text(encoding="utf-8"))
    except FileNotFoundError:
        return [f"{nome}: falta pacote.json"]
    except json.JSONDecodeError as e:
        return [f"{nome}/pacote.json: JSON inválido ({e})"]

    # pacote.json
    if info.get("id") != pasta.name:
        err(f"pacote.json: 'id' tem de ser o nome da pasta ({pasta.name})")
    if info.get("area") != area:
        err(f"pacote.json: 'area' tem de ser a pasta da área ({area})")
    for campo in ("titulo", "codigo", "ementa"):
        if not _texto(info.get(campo)):
            err(f"pacote.json: falta '{campo}'")
    topicos = info.get("topicos")
    if not isinstance(topicos, list) or not topicos:
        err("pacote.json: falta a lista 'topicos'")
        topicos = []
    unidades = []
    for i, t in enumerate(topicos):
        if not isinstance(t, dict) or not _texto(t.get("titulo")) or not isinstance(t.get("unidades"), list):
            err(f"pacote.json: tópico {i + 1} sem 'titulo' ou sem a lista 'unidades'")
            continue
        for u in t["unidades"]:
            uid = u.get("id") if isinstance(u, dict) else None
            if not isinstance(uid, str) or not ID_UNIDADE.match(uid):
                err(f"pacote.json: unidade com id inválido ({uid!r}); use NN-nome, como 01-o-que-e-um-fluido")
                continue
            if uid in unidades:
                err(f"pacote.json: unidade repetida ({uid})")
            unidades.append(uid)
            if not _texto(u.get("titulo")):
                err(f"pacote.json: unidade {uid} sem 'titulo'")
            if not isinstance(u.get("minutos"), int) or not 5 <= u["minutos"] <= 10:
                err(f"pacote.json: unidade {uid} com 'minutos' fora de 5 a 10")

    # unidades/
    pasta_un = pasta / "unidades"
    soltas = {p.stem for p in pasta_un.glob("*.md")} - set(unidades) if pasta_un.exists() else set()
    for s in sorted(soltas):
        err(f"unidades/{s}.md: não está no pacote.json")
    usadas = set()
    for uid in unidades:
        md = pasta_un / f"{uid}.md"
        if not md.exists():
            err(f"unidades/{uid}.md: falta o arquivo")
            continue
        texto = md.read_text(encoding="utf-8")
        if re.search(r"^# ", texto, flags=re.M):
            err(f"unidades/{uid}.md: tem '# título'; o título fica no pacote.json")
        for desc, fig in FIGURA.findall(texto):
            usadas.add(fig)
            if not desc.strip():
                err(f"unidades/{uid}.md: a figura {fig} não tem descrição")
            if not (pasta / "figuras" / fig).exists():
                err(f"unidades/{uid}.md: a figura {fig} não existe em figuras/")

    # questoes/
    ids = set()
    for arq in sorted((pasta / "questoes").glob("*.json")):
        onde = f"questoes/{arq.name}"
        if arq.stem not in unidades:
            err(f"{onde}: não há unidade {arq.stem} no pacote.json")
        try:
            lista = json.loads(arq.read_text(encoding="utf-8"))
        except json.JSONDecodeError as e:
            err(f"{onde}: JSON inválido ({e})")
            continue
        if not isinstance(lista, list) or not lista:
            err(f"{onde}: tem de ser uma lista de questões")
            continue
        for i, q in enumerate(lista):
            qid = q.get("id") if isinstance(q, dict) else None
            if not isinstance(qid, str) or not ID_QUESTAO.match(qid):
                err(f"{onde}: questão {i + 1} com id inválido ({qid!r}); use q01, q02…")
                continue
            if qid in ids:
                err(f"{onde}: id repetido no pacote ({qid})")
            ids.add(qid)
            if q.get("nivel") not in ("N1", "N2", "N3", "N4"):
                err(f"{onde}: {qid} com nível inválido ({q.get('nivel')!r}); use N1 a N4")
            for campo in ("enunciado", "resolucao"):
                if not _texto(q.get(campo)):
                    err(f"{onde}: {qid} sem '{campo}'")
            r = q.get("resposta")
            if q.get("tipo") == "escolha":
                alt = q.get("alternativas")
                if not isinstance(alt, list) or len(alt) < 2 or not all(_texto(a) for a in alt):
                    err(f"{onde}: {qid} precisa de 2 ou mais alternativas")
                elif not isinstance(r, int) or isinstance(r, bool) or not 0 <= r < len(alt):
                    err(f"{onde}: {qid} com resposta fora das alternativas ({r!r}; vai de 0 a {len(alt) - 1})")
            elif q.get("tipo") == "numero":
                if not isinstance(r, dict) or not _numero(r.get("valor")) or not _texto(r.get("unidade")):
                    err(f"{onde}: {qid} precisa de resposta {{valor, unidade, tolerancia}}")
                elif not _numero(r.get("tolerancia")) or not 0 < r["tolerancia"] <= 0.1:
                    err(f"{onde}: {qid} com tolerância fora de (0; 0,1]")
            elif q.get("tipo") == "discursiva":
                crit = q.get("criterios")
                if not isinstance(crit, list) or not 2 <= len(crit) <= 6 or not all(_texto(c) for c in crit):
                    err(f"{onde}: {qid} precisa de 2 a 6 critérios")
                if r is not None:
                    err(f"{onde}: {qid} é discursiva e não leva 'resposta'; a resposta-modelo vai na 'resolucao'")
            else:
                err(f"{onde}: {qid} com tipo inválido ({q.get('tipo')!r}); use escolha, numero ou discursiva")

    # figuras/
    for svg in sorted((pasta / "figuras").glob("*.svg")):
        onde = f"figuras/{svg.name}"
        texto = svg.read_text(encoding="utf-8")
        if svg.name not in usadas:
            err(f"{onde}: nenhuma unidade usa esta figura")
        if 'role="img"' not in texto or "<title" not in texto:
            err(f"{onde}: falta role=\"img\" ou <title>")
        if COR_ESCRITA.search(texto):
            err(f"{onde}: tem cor escrita; use currentColor ou var(--…)")
        for attr, valor in COR_ATRIBUTO.findall(texto):
            v = valor.strip()
            if v not in ("none", "currentColor", "inherit") and not v.startswith("var(--"):
                err(f"{onde}: {attr}=\"{v}\"; use none, currentColor ou var(--…)")

    if not (pasta / "fontes.md").exists():
        err("fontes.md: falta o arquivo")
    return erros
