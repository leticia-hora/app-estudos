"""Confere um pacote de conteúdo no formato da 3.1 e uma trilha de projeto da 5.3 (conteudo/LEIAME.md). Usado pelo validar.py.

conferir_pacote(pasta, area) e conferir_trilha(pasta, area) devolvem a lista de erros, vazia se está tudo certo. Não roda o
verificacao.py (isso fica no validar.py) nem compila as fórmulas (testes/pacotes.test.mjs).
"""
import json
import re
from pathlib import Path

ID_UNIDADE = re.compile(r"^\d{2}-[a-z0-9]+(-[a-z0-9]+)*$")
ID_QUESTAO = re.compile(r"^q\d{2,}$")
FIGURA = re.compile(r"!\[([^\]]*)\]\(\.\./figuras/([^)]+)\)")
COR_ATRIBUTO = re.compile(r"\b(fill|stroke|stop-color|color)\s*[=:]\s*[\"']?([^\"';>]+)")
COR_ESCRITA = re.compile(r"#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(")
# blocos de prova (3.9, D41): o id do bloco, as seções do resumo, nesta ordem, e o item do "Sei fazer?"
ID_BLOCO = re.compile(r"^[a-z][a-z0-9]{0,7}$")
SECOES = ["O que cai na prova", "Conceitos-chave", "Fórmulas", "Armadilhas", "Sei fazer?"]
ITEM = re.compile(r"^- \[(\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*)\]\s+\S")
# a playlist da disciplina (5.1, D05): só playlists do YouTube, e a data em que foi conferida
URL_PLAYLIST = re.compile(r"^https://www\.youtube\.com/playlist\?list=[A-Za-z0-9_-]{10,64}$")
DATA = re.compile(r"^\d{4}-\d{2}-\d{2}$")
# a trilha de projeto (5.3): os marcos, o requisito do plano de cada um e a barreira contra documento interno da Embraer (C04)
ID_MARCO = re.compile(r"^m\d{2}$")
REQUISITO = re.compile(r"^R\d{2}$")
# as siglas dos documentos internos da Embraer, em maiúsculas: o MPa (megapascal) das contas de engenharia não é barrado
EMBRAER = re.compile(r"\b(DSM|MPA)\b|\bPN\s*\d")
ID_ITEM = re.compile(r"^n\d{2,3}$")
ID_CARTAO = re.compile(r"^v\d{3,4}$")
LINGUA = re.compile(r"^[a-z]{2}(-[A-Za-z]{2,4})?$")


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

    # playlist (5.1, D05), opcional: a playlist conferida ('url' e 'titulo') ou 'nenhuma', com o motivo, e 'conferidaEm'
    pl = info.get("playlist")
    if pl is not None:
        if not isinstance(pl, dict):
            err("pacote.json: 'playlist' tem de ser um objeto")
        else:
            if not (isinstance(pl.get("conferidaEm"), str) and DATA.match(pl["conferidaEm"])):
                err("pacote.json: 'playlist' sem 'conferidaEm' (AAAA-MM-DD, o dia em que foi conferida)")
            if ("url" in pl) == ("nenhuma" in pl):
                err("pacote.json: 'playlist' leva 'url' (a playlist conferida) ou 'nenhuma' (o motivo de não indicar uma), e só um dos dois")
            elif "url" in pl:
                if not (isinstance(pl["url"], str) and URL_PLAYLIST.match(pl["url"])):
                    err("pacote.json: 'playlist.url' tem de ser uma playlist do YouTube (https://www.youtube.com/playlist?list=...)")
                if not _texto(pl.get("titulo")):
                    err("pacote.json: 'playlist' sem 'titulo'")
            elif not _texto(pl.get("nenhuma")):
                err("pacote.json: 'playlist.nenhuma' tem de dizer o motivo")

    # projeto aplicado (5.2, D31): 'titulo' e 'descricao'; obrigatório nas disciplinas de Aeronáutica, que dão certificado
    projeto = info.get("projeto")
    if projeto is None:
        if area == "aeronautica":
            err("pacote.json: falta 'projeto', o projeto aplicado da disciplina (D31)")
    elif not isinstance(projeto, dict) or not _texto(projeto.get("titulo")) or not _texto(projeto.get("descricao")):
        err("pacote.json: 'projeto' precisa de 'titulo' e 'descricao'")

    # blocos: cada tópico em um bloco só; a lista de unidades de cada bloco serve ao "Sei fazer?" do resumo
    blocos = info.get("blocos")
    bloco_ids, unidades_do_bloco, usados = [], {}, {}
    if blocos is not None:
        if not isinstance(blocos, list) or not blocos:
            err("pacote.json: 'blocos' tem de ser uma lista com pelo menos um bloco")
            blocos = []
        for i, b in enumerate(blocos):
            bid = b.get("id") if isinstance(b, dict) else None
            if not isinstance(bid, str) or not ID_BLOCO.match(bid):
                err(f"pacote.json: bloco {i + 1} com id inválido ({bid!r}); use letras minúsculas e números, como p1")
                continue
            if bid in bloco_ids:
                err(f"pacote.json: bloco repetido ({bid})")
            bloco_ids.append(bid)
            for campo in ("titulo", "nome"):
                if not _texto(b.get(campo)):
                    err(f"pacote.json: bloco {bid} sem '{campo}'")
            ts = b.get("topicos")
            if not isinstance(ts, list) or not ts or not all(isinstance(n, int) and not isinstance(n, bool) for n in ts):
                err(f"pacote.json: bloco {bid} sem a lista 'topicos', com os números dos tópicos a partir de 1")
                continue
            uns = []
            for n in ts:
                if not 1 <= n <= len(topicos):
                    err(f"pacote.json: bloco {bid} com o tópico {n}, que não existe (há {len(topicos)})")
                    continue
                if n in usados:
                    err(f"pacote.json: o tópico {n} está em dois blocos ({usados[n]} e {bid})")
                usados[n] = bid
                t = topicos[n - 1]
                if isinstance(t, dict) and isinstance(t.get("unidades"), list):
                    uns += [u.get("id") for u in t["unidades"] if isinstance(u, dict)]
            unidades_do_bloco[bid] = uns
        for n in range(1, len(topicos) + 1):
            if blocos and n not in usados:
                err(f"pacote.json: o tópico {n} não está em nenhum bloco")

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
        _conferir_questoes(arq, onde, ids, pasta, usadas, err)

    # blocos de prova (3.9): pacote.json "blocos", o resumo blocos/<id>.md e as questões só do bloco, blocos/<id>.json
    pasta_bl = pasta / "blocos"
    for bid in bloco_ids:
        md = pasta_bl / f"{bid}.md"
        if not md.exists():
            err(f"blocos/{bid}.md: falta o resumo do bloco")
        else:
            _conferir_resumo(md, f"blocos/{bid}.md", unidades_do_bloco.get(bid, []), pasta, usadas, err)
        if (pasta_bl / f"{bid}.json").exists():
            _conferir_questoes(pasta_bl / f"{bid}.json", f"blocos/{bid}.json", ids, pasta, usadas, err)
    if pasta_bl.exists():
        for arq in sorted(pasta_bl.iterdir()):
            if arq.stem not in bloco_ids or arq.suffix not in (".md", ".json"):
                err(f"blocos/{arq.name}: não há bloco {arq.stem} no pacote.json")

    # figuras/
    for svg in sorted((pasta / "figuras").glob("*.svg")):
        onde = f"figuras/{svg.name}"
        texto = svg.read_text(encoding="utf-8")
        if svg.name not in usadas:
            err(f"{onde}: nenhuma unidade, questão ou resumo usa esta figura")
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


def _conferir_questoes(arq, onde, ids, pasta, usadas, err):
    """Confere uma lista de questões (questoes/<unidade>.json ou blocos/<bloco>.json); `ids` junta os ids do pacote."""
    try:
        lista = json.loads(arq.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        err(f"{onde}: JSON inválido ({e})")
        return
    if not isinstance(lista, list) or not lista:
        err(f"{onde}: tem de ser uma lista de questões")
        return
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
        fig = q.get("figura")
        if fig is not None:  # D43: a figura da questão, na pasta figuras/, com a descrição para o leitor de tela
            if not isinstance(fig, dict) or not _texto(fig.get("arquivo")) or not _texto(fig.get("descricao")):
                err(f"{onde}: {qid} com figura sem 'arquivo' ou sem 'descricao'")
            elif not (pasta / "figuras" / fig["arquivo"]).exists():
                err(f"{onde}: {qid} usa a figura {fig['arquivo']}, que não existe em figuras/")
            else:
                usadas.add(fig["arquivo"])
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


def _conferir_resumo(md, onde, unidades_do_bloco, pasta, usadas, err):
    """Confere o resumo de um bloco: as cinco seções na ordem, as figuras e os itens do "Sei fazer?"."""
    texto = md.read_text(encoding="utf-8")
    if re.search(r"^# ", texto, flags=re.M):
        err(f"{onde}: tem '# título'; o título do resumo vem do bloco")
    titulos = [l[3:].strip() for l in texto.split("\n") if l.startswith("## ")]
    if titulos != SECOES:
        err(f"{onde}: as seções têm de ser, nesta ordem: " + "; ".join(SECOES) + f" (veio: {'; '.join(titulos) or 'nenhuma'})")
    for desc, fig in FIGURA.findall(texto):
        usadas.add(fig)
        if not desc.strip():
            err(f"{onde}: a figura {fig} não tem descrição")
        if not (pasta / "figuras" / fig).exists():
            err(f"{onde}: a figura {fig} não existe em figuras/")
    sei = texto.split("## Sei fazer?", 1)[1] if "## Sei fazer?" in texto else ""
    itens = 0
    for l in sei.split("\n"):
        l = l.strip()
        if not l:
            continue
        m = ITEM.match(l)
        if not m:
            err(f"{onde}: item do 'Sei fazer?' fora do formato '- [NN-unidade] texto': {l[:60]}")
            continue
        itens += 1
        if m.group(1) not in unidades_do_bloco:
            err(f"{onde}: o item do 'Sei fazer?' aponta para {m.group(1)}, que não é unidade deste bloco")
    if "## Sei fazer?" in texto and not itens:
        err(f"{onde}: o 'Sei fazer?' precisa de pelo menos um item")


def conferir_trilha(pasta, area):
    """Confere conteudo/<area>/<id>/trilha.json, a trilha de projeto da 5.3: os marcos, cada um com o checklist, o critério de
    validação e a evidência, e os prompts genéricos do Copilot, com o lugar do nome do documento ({documento})."""
    pasta = Path(pasta)
    nome = f"conteudo/{area}/{pasta.name}"
    erros = []
    err = lambda msg: erros.append(f"{nome}/{msg}")
    try:
        texto = (pasta / "trilha.json").read_text(encoding="utf-8")
        info = json.loads(texto)
    except FileNotFoundError:
        return [f"{nome}: falta trilha.json"]
    except json.JSONDecodeError as e:
        return [f"{nome}/trilha.json: JSON inválido ({e})"]
    if info.get("id") != pasta.name:
        err(f"trilha.json: 'id' tem de ser o nome da pasta ({pasta.name})")
    if info.get("area") != area:
        err(f"trilha.json: 'area' tem de ser a pasta da área ({area})")
    for campo in ("titulo", "objetivo"):
        if not _texto(info.get(campo)):
            err(f"trilha.json: falta '{campo}'")
    marcos = info.get("marcos")
    if not isinstance(marcos, list) or not marcos:
        err("trilha.json: falta a lista 'marcos'")
        marcos = []
    vistos = set()
    for i, m in enumerate(marcos):
        mid = m.get("id") if isinstance(m, dict) else None
        if not isinstance(mid, str) or not ID_MARCO.match(mid):
            err(f"trilha.json: marco {i + 1} com id inválido ({mid!r}); use m01, m02…")
            continue
        if mid in vistos:
            err(f"trilha.json: marco repetido ({mid})")
        vistos.add(mid)
        for campo in ("titulo", "validacao", "evidencia"):
            if not _texto(m.get(campo)):
                err(f"trilha.json: marco {mid} sem '{campo}'")
        if m.get("requisito") is not None and not (isinstance(m["requisito"], str) and REQUISITO.match(m["requisito"])):
            err(f"trilha.json: marco {mid} com 'requisito' fora do formato R00")
        ck = m.get("checklist")
        if not isinstance(ck, list) or not 1 <= len(ck) <= 10 or not all(_texto(x) for x in ck):
            err(f"trilha.json: marco {mid} precisa de 1 a 10 itens no 'checklist'")
    copilot = info.get("copilot")
    if copilot is not None:
        if not isinstance(copilot, list) or not copilot:
            err("trilha.json: 'copilot' tem de ser uma lista com pelo menos um prompt")
        else:
            for i, c in enumerate(copilot):
                if not isinstance(c, dict) or not _texto(c.get("titulo")) or not _texto(c.get("prompt")):
                    err(f"trilha.json: prompt {i + 1} do Copilot sem 'titulo' ou sem 'prompt'")
                elif "{documento}" not in c["prompt"]:
                    err(f"trilha.json: prompt {i + 1} do Copilot sem o lugar do nome do documento ({{documento}})")
    if EMBRAER.search(texto):
        err("trilha.json: parece citar um documento interno da Embraer (DSM, MPA ou PN); o app só leva prompts genéricos (C04)")
    return erros


def _inteiro(v, minimo, maximo):
    return isinstance(v, int) and not isinstance(v, bool) and minimo <= v <= maximo


def conferir_idioma(pasta):
    """Confere conteudo/idiomas/<id>/idioma.json, a trilha de idioma da 5.4: os níveis, o teste de nivelamento (opcional, com
    pelo menos 3 questões em cada nível), as rotinas por faixa de nível (a última chega ao último nível), os prompts de fala,
    com o lugar do nível ({nivel}), e o vocabulário, cada cartão com o nível, a frente e o verso."""
    pasta = Path(pasta)
    nome = f"conteudo/idiomas/{pasta.name}"
    erros = []
    err = lambda msg: erros.append(f"{nome}/idioma.json: {msg}")
    try:
        texto = (pasta / "idioma.json").read_text(encoding="utf-8")
        info = json.loads(texto)
    except FileNotFoundError:
        return [f"{nome}: falta idioma.json"]
    except json.JSONDecodeError as e:
        return [f"{nome}/idioma.json: JSON inválido ({e})"]
    if info.get("id") != pasta.name:
        err(f"'id' tem de ser o nome da pasta ({pasta.name})")
    if info.get("area") != "idiomas":
        err("'area' tem de ser idiomas")
    for campo in ("titulo", "objetivo"):
        if not _texto(info.get(campo)):
            err(f"falta '{campo}'")
    if not isinstance(info.get("lingua"), str) or not LINGUA.match(info["lingua"]):
        err("'lingua' tem de ser o código da língua estudada (en, zh…)")
    niveis = info.get("niveis")
    if not isinstance(niveis, list) or not niveis or not all(_texto(n) for n in niveis) or len(set(niveis)) != len(niveis):
        err("'niveis' tem de ser uma lista de níveis, sem repetir")
        niveis = []
    ordem = {n: i for i, n in enumerate(niveis)}

    teste = info.get("nivelamento")
    if teste is not None:
        if not isinstance(teste, list) or not teste:
            err("'nivelamento' tem de ser uma lista de questões")
            teste = []
        vistos = set()
        for i, q in enumerate(teste):
            qid = q.get("id") if isinstance(q, dict) else None
            if not isinstance(qid, str) or not ID_ITEM.match(qid) or qid in vistos:
                err(f"questão {i + 1} do nivelamento com id inválido ou repetido ({qid!r}); use n01, n02…")
                continue
            vistos.add(qid)
            if q.get("nivel") not in ordem:
                err(f"questão {qid} com 'nivel' fora de 'niveis'")
            if not _texto(q.get("enunciado")):
                err(f"questão {qid} sem 'enunciado'")
            alt = q.get("alternativas")
            if not isinstance(alt, list) or not 2 <= len(alt) <= 6 or not all(_texto(a) for a in alt) or len(set(alt)) != len(alt):
                err(f"questão {qid} precisa de 2 a 6 'alternativas', sem repetir")
            elif not _inteiro(q.get("resposta"), 0, len(alt) - 1):
                err(f"questão {qid} com 'resposta' fora das alternativas")
        for n in niveis:
            if sum(1 for q in teste if isinstance(q, dict) and q.get("nivel") == n) < 3:
                err(f"o nivelamento precisa de pelo menos 3 questões no nível {n}")

    rotinas = info.get("rotinas")
    if not isinstance(rotinas, list) or not rotinas:
        err("falta a lista 'rotinas'")
        rotinas = []
    ultimo = -1
    for i, r in enumerate(rotinas):
        if not isinstance(r, dict) or r.get("ate") not in ordem:
            err(f"rotina {i + 1} com 'ate' fora de 'niveis'")
            continue
        if ordem[r["ate"]] <= ultimo:
            err(f"rotina {i + 1}: os 'ate' vêm em ordem crescente de nível")
        ultimo = max(ultimo, ordem[r["ate"]])
        if not _inteiro(r.get("novasPorDia"), 0, 30):
            err(f"rotina até {r['ate']}: 'novasPorDia' tem de ser um inteiro de 0 a 30")
        passos = r.get("passos")
        if not isinstance(passos, list) or not 1 <= len(passos) <= 8:
            err(f"rotina até {r['ate']} precisa de 1 a 8 'passos'")
            continue
        for j, passo in enumerate(passos):
            if not isinstance(passo, dict) or not _texto(passo.get("titulo")) or not _texto(passo.get("texto")):
                err(f"rotina até {r['ate']}, passo {j + 1} sem 'titulo' ou sem 'texto'")
            elif not _inteiro(passo.get("minutos"), 1, 60):
                err(f"rotina até {r['ate']}, passo {j + 1}: 'minutos' tem de ser um inteiro de 1 a 60")
            elif passo.get("acao") not in (None, "vocabulario", "fala"):
                err(f"rotina até {r['ate']}, passo {j + 1}: 'acao' é vocabulario, fala ou nada")
    if niveis and rotinas and ultimo != len(niveis) - 1:
        err("a última rotina tem de chegar ao último nível, para todo nível ter rotina")

    fala = info.get("fala")
    if fala is not None:
        if not isinstance(fala, list) or not fala:
            err("'fala' tem de ser uma lista com pelo menos um prompt")
        else:
            for i, f in enumerate(fala):
                if not isinstance(f, dict) or not _texto(f.get("titulo")) or not _texto(f.get("prompt")):
                    err(f"prompt de fala {i + 1} sem 'titulo' ou sem 'prompt'")
                elif "{nivel}" not in f["prompt"]:
                    err(f"prompt de fala {i + 1} sem o lugar do nível ({{nivel}})")

    vocab = info.get("vocabulario")
    if not isinstance(vocab, list) or not vocab:
        err("falta a lista 'vocabulario'")
        vocab = []
    vistos = set()
    for i, v in enumerate(vocab):
        vid = v.get("id") if isinstance(v, dict) else None
        if not isinstance(vid, str) or not ID_CARTAO.match(vid) or vid in vistos:
            err(f"cartão {i + 1} com id inválido ou repetido ({vid!r}); use v001, v002…")
            continue
        vistos.add(vid)
        if v.get("nivel") not in ordem:
            err(f"cartão {vid} com 'nivel' fora de 'niveis'")
        for campo in ("frente", "verso"):
            if not _texto(v.get(campo)):
                err(f"cartão {vid} sem '{campo}'")
        for campo in ("exemplo", "pronuncia"):
            if campo in v and not _texto(v[campo]):
                err(f"cartão {vid} com '{campo}' vazio")
    if EMBRAER.search(texto):
        err("parece citar um documento interno da Embraer (DSM, MPA ou PN); o inglês técnico usa só material aberto (C04)")
    return erros
