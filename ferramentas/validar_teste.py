"""Teste de ferramentas/pacote.py: um pacote sintético certo passa, e cada tipo de erro é barrado.
Uso: python3 ferramentas/validar_teste.py (roda na validação automática)
"""
import json
import shutil
import sys
import tempfile
from pathlib import Path

from pacote import conferir_pacote, conferir_trilha, conferir_idioma

SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" role="img"><title>t</title><rect fill="var(--area-eesc)" stroke="currentColor"/></svg>'


RESUMO = """## O que cai na prova
- Algo.

## Conceitos-chave
- Algo.

## Fórmulas
- $x = 1$, quando for o caso.

## Armadilhas
- Algo.

## Sei fazer?
- [01-um] Fazer algo.
"""


def montar(raiz):
    p = Path(raiz) / "XYZ0001"
    for d in ("unidades", "questoes", "figuras", "blocos"):
        (p / d).mkdir(parents=True)
    pacote = {"id": "XYZ0001", "titulo": "Teste", "area": "eesc", "codigo": "XYZ0001", "ementa": "Algo.",
              "topicos": [{"titulo": "Um", "unidades": [{"id": "01-um", "titulo": "Um", "minutos": 6}]},
                          {"titulo": "Dois", "unidades": []}],
              "blocos": [{"id": "p1", "titulo": "P1", "nome": "Um e dois", "topicos": [1, 2]}],
              "playlist": {"titulo": "Aulas", "url": "https://www.youtube.com/playlist?list=PLabcdefghij12", "conferidaEm": "2026-12-19"}}
    figura = {"arquivo": "f.svg", "descricao": "Uma figura."}
    questoes = [{"id": "q01", "nivel": "N1", "tipo": "escolha", "enunciado": "E?", "alternativas": ["a", "b"], "resposta": 1, "resolucao": "R."},
                {"id": "q02", "nivel": "N2", "tipo": "numero", "enunciado": "E?", "resposta": {"valor": 2.5, "unidade": "Pa", "tolerancia": 0.02}, "resolucao": "R.", "figura": figura},
                {"id": "q03", "nivel": "N4", "tipo": "discursiva", "enunciado": "E?", "criterios": ["Hipóteses.", "Resultado."], "resolucao": "R."}]
    do_bloco = [{"id": "q04", "nivel": "N4", "tipo": "numero", "enunciado": "E?", "resposta": {"valor": 1, "unidade": "N", "tolerancia": 0.02}, "resolucao": "R.", "figura": figura}]
    (p / "pacote.json").write_text(json.dumps(pacote), encoding="utf-8")
    (p / "unidades" / "01-um.md").write_text("Texto $x$.\n\n![Uma figura](../figuras/f.svg)\n", encoding="utf-8")
    (p / "questoes" / "01-um.json").write_text(json.dumps(questoes), encoding="utf-8")
    (p / "blocos" / "p1.md").write_text(RESUMO, encoding="utf-8")
    (p / "blocos" / "p1.json").write_text(json.dumps(do_bloco), encoding="utf-8")
    (p / "figuras" / "f.svg").write_text(SVG, encoding="utf-8")
    (p / "fontes.md").write_text("# Fontes\n", encoding="utf-8")
    return p


def sem_blocos(p):
    editar_json(p / "pacote.json", lambda d: d.pop("blocos"))
    shutil.rmtree(p / "blocos")


def editar_json(arq, mudar):
    d = json.loads(arq.read_text(encoding="utf-8"))
    mudar(d)
    arq.write_text(json.dumps(d), encoding="utf-8")


# (o que muda no pacote certo, trecho que tem de aparecer no erro)
casos = [
    (lambda p: editar_json(p / "pacote.json", lambda d: d.update(id="OUTRO")), "'id' tem de ser o nome da pasta"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d.update(area="idiomas")), "'area' tem de ser a pasta da área"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d.pop("ementa")), "falta 'ementa'"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["topicos"][0]["unidades"][0].update(minutos=15)), "'minutos' fora de 5 a 10"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["topicos"][0]["unidades"][0].update(id="Um")), "unidade com id inválido"),
    (lambda p: (p / "unidades" / "01-um.md").unlink(), "unidades/01-um.md: falta o arquivo"),
    (lambda p: (p / "unidades" / "02-solta.md").write_text("x", encoding="utf-8"), "02-solta.md: não está no pacote.json"),
    (lambda p: (p / "unidades" / "01-um.md").write_text("# Um\n\n![Uma figura](../figuras/f.svg)\n", encoding="utf-8"), "tem '# título'"),
    (lambda p: (p / "unidades" / "01-um.md").write_text("![](../figuras/f.svg)\n", encoding="utf-8"), "não tem descrição"),
    (lambda p: (p / "unidades" / "01-um.md").write_text("![Outra](../figuras/g.svg)\n![Uma](../figuras/f.svg)\n", encoding="utf-8"), "g.svg não existe"),
    (lambda p: (p / "questoes" / "01-um.json").rename(p / "questoes" / "09-nada.json"), "não há unidade 09-nada"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[1].update(id="q01")), "id repetido no pacote (q01)"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[0].update(nivel="N5")), "nível inválido"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[0].update(resposta=2)), "resposta fora das alternativas"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[0].update(alternativas=["a"], resposta=0)), "2 ou mais alternativas"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[0].update(tipo="aberta")), "tipo inválido"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[1].update(resolucao="")), "q02 sem 'resolucao'"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[1]["resposta"].pop("unidade")), "{valor, unidade, tolerancia}"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[1]["resposta"].update(tolerancia=0.5)), "tolerância fora"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[2].update(criterios=["Só um."])), "q03 precisa de 2 a 6 critérios"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[2].update(resposta=1)), "q03 é discursiva e não leva 'resposta'"),
    (lambda p: (p / "figuras" / "f.svg").write_text(SVG.replace("currentColor", "#8B7BE8"), encoding="utf-8"), "tem cor escrita"),
    (lambda p: (p / "figuras" / "f.svg").write_text(SVG.replace("currentColor", "black"), encoding="utf-8"), 'stroke="black"'),
    (lambda p: (p / "figuras" / "f.svg").write_text(SVG.replace(' role="img"', ""), encoding="utf-8"), 'falta role="img"'),
    (lambda p: (p / "figuras" / "g.svg").write_text(SVG, encoding="utf-8"), "g.svg: nenhuma unidade, questão ou resumo usa"),
    (lambda p: (p / "fontes.md").unlink(), "fontes.md: falta"),
    (lambda p: (p / "pacote.json").unlink(), "falta pacote.json"),
    # blocos de prova (3.9) e figura na questão (D43)
    (lambda p: editar_json(p / "pacote.json", lambda d: d["blocos"][0].update(topicos=[1, 2, 3])), "com o tópico 3, que não existe"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["blocos"][0].update(topicos=[1])), "o tópico 2 não está em nenhum bloco"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["blocos"].append({"id": "p2", "titulo": "P2", "nome": "Dois", "topicos": [2]})), "o tópico 2 está em dois blocos"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["blocos"][0].update(id="P1")), "bloco 1 com id inválido"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["blocos"][0].pop("nome")), "bloco p1 sem 'nome'"),
    (lambda p: (p / "blocos" / "p1.md").unlink(), "blocos/p1.md: falta o resumo do bloco"),
    (lambda p: (p / "blocos" / "p1.md").write_text(RESUMO.replace("## Armadilhas", "## Pegadinhas"), encoding="utf-8"), "as seções têm de ser"),
    (lambda p: (p / "blocos" / "p1.md").write_text(RESUMO.replace("[01-um]", "[09-nada]"), encoding="utf-8"), "aponta para 09-nada"),
    (lambda p: (p / "blocos" / "p1.md").write_text(RESUMO.replace("- [01-um] Fazer algo.", "- Fazer algo."), encoding="utf-8"), "fora do formato"),
    (lambda p: (p / "blocos" / "p9.md").write_text(RESUMO, encoding="utf-8"), "blocos/p9.md: não há bloco p9"),
    (lambda p: editar_json(p / "blocos" / "p1.json", lambda d: d[0].update(id="q01")), "blocos/p1.json: id repetido no pacote (q01)"),
    (lambda p: editar_json(p / "questoes" / "01-um.json", lambda d: d[1]["figura"].update(arquivo="g.svg")), "usa a figura g.svg, que não existe"),
    (lambda p: editar_json(p / "blocos" / "p1.json", lambda d: d[0]["figura"].pop("descricao")), "figura sem 'arquivo' ou sem 'descricao'"),
    # a playlist (5.1, D05)
    (lambda p: editar_json(p / "pacote.json", lambda d: d["playlist"].update(url="https://www.youtube.com/watch?v=abc123def45")), "tem de ser uma playlist do YouTube"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["playlist"].pop("titulo")), "'playlist' sem 'titulo'"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["playlist"].update(conferidaEm="19/12/2026")), "'playlist' sem 'conferidaEm'"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d["playlist"].update(nenhuma="Motivo.")), "e só um dos dois"),
    (lambda p: editar_json(p / "pacote.json", lambda d: d.update(playlist={"nenhuma": " ", "conferidaEm": "2026-12-19"})), "'playlist.nenhuma' tem de dizer o motivo"),
    # o projeto aplicado (5.2, D31)
    (lambda p: editar_json(p / "pacote.json", lambda d: d.update(projeto={"titulo": "Asa"})), "'projeto' precisa de 'titulo' e 'descricao'"),
]

falhas = 0
with tempfile.TemporaryDirectory() as tmp:
    certo = conferir_pacote(montar(tmp), "eesc")
    if certo:
        falhas += 1
        print("❌ o pacote certo deu erro:", certo)
    # uma disciplina de Aeronáutica sem o projeto aplicado é barrada (D31)
    pa = montar(Path(tmp) / "aer")
    editar_json(pa / "pacote.json", lambda d: d.update(area="aeronautica"))
    if not any("falta 'projeto'" in e for e in conferir_pacote(pa, "aeronautica")):
        falhas += 1
        print("❌ o pacote de Aeronáutica sem projeto passou")
    editar_json(pa / "pacote.json", lambda d: d.update(projeto={"titulo": "Asa", "descricao": "Dimensionar a longarina."}))
    if conferir_pacote(pa, "aeronautica"):
        falhas += 1
        print("❌ o pacote de Aeronáutica com projeto deu erro:", conferir_pacote(pa, "aeronautica"))
    p0 = montar(Path(tmp) / "sem")
    sem_blocos(p0)
    if conferir_pacote(p0, "eesc"):
        falhas += 1
        print("❌ o pacote sem blocos deu erro:", conferir_pacote(p0, "eesc"))
    for i, (mudar, esperado) in enumerate(casos):
        raiz = Path(tmp) / f"c{i}"
        p = montar(raiz)
        mudar(p)
        erros = conferir_pacote(p, "eesc")
        if not any(esperado in e for e in erros):
            falhas += 1
            print(f"❌ caso {i + 1}: esperava '{esperado}', veio {erros}")
        shutil.rmtree(raiz)

# a trilha de projeto (5.3): a certa passa, e cada tipo de erro é barrado
def montar_trilha(raiz):
    p = Path(raiz) / "SW-9"
    p.mkdir(parents=True)
    trilha = {"id": "SW-9", "titulo": "Teste", "area": "softwares", "objetivo": "Algo.",
              "marcos": [{"id": "m01", "titulo": "Um", "requisito": "R27", "checklist": ["Passo."], "validacao": "Pronto quando.", "evidencia": "O arquivo."}],
              "copilot": [{"titulo": "Resumo", "prompt": "Resuma o documento {documento}."}]}
    (p / "trilha.json").write_text(json.dumps(trilha), encoding="utf-8")
    return p

casos_trilha = [
    (lambda p: editar_json(p / "trilha.json", lambda d: d.update(id="SW-8")), "'id' tem de ser o nome da pasta"),
    (lambda p: editar_json(p / "trilha.json", lambda d: d.pop("objetivo")), "falta 'objetivo'"),
    (lambda p: editar_json(p / "trilha.json", lambda d: d.update(marcos=[])), "falta a lista 'marcos'"),
    (lambda p: editar_json(p / "trilha.json", lambda d: d["marcos"][0].update(id="1")), "com id inválido"),
    (lambda p: editar_json(p / "trilha.json", lambda d: d["marcos"][0].pop("validacao")), "sem 'validacao'"),
    (lambda p: editar_json(p / "trilha.json", lambda d: d["marcos"][0].update(checklist=[])), "1 a 10 itens no 'checklist'"),
    (lambda p: editar_json(p / "trilha.json", lambda d: d["marcos"][0].update(requisito="27")), "fora do formato R00"),
    (lambda p: editar_json(p / "trilha.json", lambda d: d["copilot"][0].update(prompt="Resuma o documento.")), "sem o lugar do nome do documento"),
    (lambda p: editar_json(p / "trilha.json", lambda d: d["copilot"][0].update(prompt="Resuma o DSM 123 de {documento}.")), "documento interno da Embraer"),
]
with tempfile.TemporaryDirectory() as tmp:
    if conferir_trilha(montar_trilha(tmp), "softwares"):
        falhas += 1
        print("❌ a trilha certa deu erro:", conferir_trilha(montar_trilha(Path(tmp) / "b"), "softwares"))
    for i, (mudar, esperado) in enumerate(casos_trilha):
        p = montar_trilha(Path(tmp) / f"t{i}")
        mudar(p)
        if not any(esperado in e for e in conferir_trilha(p, "softwares")):
            falhas += 1
            print(f"❌ trilha, caso {i + 1}: esperava '{esperado}', veio {conferir_trilha(p, 'softwares')}")

# a trilha de idioma (5.4): a certa passa, o MPa (megapascal) não é confundido com um documento da Embraer, e cada erro é barrado
def montar_idioma(raiz):
    p = Path(raiz) / "ID-9"
    p.mkdir(parents=True)
    idioma = {"id": "ID-9", "titulo": "Teste", "area": "idiomas", "lingua": "en", "objetivo": "Algo.", "niveis": ["A1", "A2"],
              "nivelamento": [{"id": f"n0{i}", "nivel": "A1" if i <= 3 else "A2", "enunciado": "She ___ a student.", "alternativas": ["is", "are"], "resposta": 0} for i in range(1, 7)],
              "rotinas": [{"ate": "A2", "novasPorDia": 5, "passos": [{"titulo": "Vocabulário", "minutos": 8, "acao": "vocabulario", "texto": "Os cartões."}]}],
              "fala": [{"titulo": "Conversa", "prompt": "Meu nível é {nivel}."}],
              "vocabulario": [{"id": "v001", "nivel": "A1", "frente": "borrow", "verso": "pegar emprestado", "exemplo": "Can I borrow it?"}]}
    (p / "idioma.json").write_text(json.dumps(idioma), encoding="utf-8")
    return p

casos_idioma = [
    (lambda p: editar_json(p / "idioma.json", lambda d: d.update(id="ID-8")), "'id' tem de ser o nome da pasta"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d.update(lingua="inglês")), "'lingua' tem de ser o código"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d.update(niveis=["A1", "A1"])), "'niveis' tem de ser uma lista"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d["nivelamento"][0].update(resposta=5)), "'resposta' fora das alternativas"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d.update(nivelamento=d["nivelamento"][:5])), "pelo menos 3 questões no nível A2"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d["rotinas"][0].update(ate="A1")), "a última rotina tem de chegar ao último nível"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d["rotinas"][0]["passos"][0].update(minutos=0)), "'minutos' tem de ser um inteiro"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d["rotinas"][0]["passos"][0].update(acao="ler")), "'acao' é vocabulario, fala ou nada"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d["fala"][0].update(prompt="Converse comigo.")), "sem o lugar do nível"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d["vocabulario"][0].pop("verso")), "sem 'verso'"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d["vocabulario"].append(dict(d["vocabulario"][0]))), "id inválido ou repetido"),
    (lambda p: editar_json(p / "idioma.json", lambda d: d["vocabulario"][0].update(exemplo="Read the MPA 12.")), "documento interno da Embraer"),
]
with tempfile.TemporaryDirectory() as tmp:
    if conferir_idioma(montar_idioma(tmp)):
        falhas += 1
        print("❌ a trilha de idioma certa deu erro:", conferir_idioma(montar_idioma(Path(tmp) / "b")))
    pm = montar_idioma(Path(tmp) / "mpa")
    editar_json(pm / "idioma.json", lambda d: d["vocabulario"][0].update(exemplo="The yield strength is 250 MPa."))
    if conferir_idioma(pm):
        falhas += 1
        print("❌ o MPa (megapascal) foi barrado como documento da Embraer:", conferir_idioma(pm))
    for i, (mudar, esperado) in enumerate(casos_idioma):
        p = montar_idioma(Path(tmp) / f"i{i}")
        mudar(p)
        if not any(esperado in e for e in conferir_idioma(p)):
            falhas += 1
            print(f"❌ idioma, caso {i + 1}: esperava '{esperado}', veio {conferir_idioma(p)}")

if falhas:
    sys.exit(1)

print(f"✅ Validador de pacotes: o certo passa, com e sem blocos, os {len(casos)} erros são barrados e o pacote de Aeronáutica precisa do projeto; a trilha de projeto certa passa, e os {len(casos_trilha)} erros dela são barrados; a trilha de idioma certa passa, com o MPa, e os {len(casos_idioma)} erros dela são barrados.")
