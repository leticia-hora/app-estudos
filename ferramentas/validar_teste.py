"""Teste de ferramentas/pacote.py: um pacote sintético certo passa, e cada tipo de erro é barrado.
Uso: python3 ferramentas/validar_teste.py (roda na validação automática)
"""
import json
import shutil
import sys
import tempfile
from pathlib import Path

from pacote import conferir_pacote

SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" role="img"><title>t</title><rect fill="var(--area-eesc)" stroke="currentColor"/></svg>'


def montar(raiz):
    p = Path(raiz) / "XYZ0001"
    for d in ("unidades", "questoes", "figuras"):
        (p / d).mkdir(parents=True)
    pacote = {"id": "XYZ0001", "titulo": "Teste", "area": "eesc", "codigo": "XYZ0001", "ementa": "Algo.",
              "topicos": [{"titulo": "Um", "unidades": [{"id": "01-um", "titulo": "Um", "minutos": 6}]},
                          {"titulo": "Dois", "unidades": []}]}
    questoes = [{"id": "q01", "nivel": "N1", "tipo": "escolha", "enunciado": "E?", "alternativas": ["a", "b"], "resposta": 1, "resolucao": "R."},
                {"id": "q02", "nivel": "N2", "tipo": "numero", "enunciado": "E?", "resposta": {"valor": 2.5, "unidade": "Pa", "tolerancia": 0.02}, "resolucao": "R."},
                {"id": "q03", "nivel": "N4", "tipo": "discursiva", "enunciado": "E?", "criterios": ["Hipóteses.", "Resultado."], "resolucao": "R."}]
    (p / "pacote.json").write_text(json.dumps(pacote), encoding="utf-8")
    (p / "unidades" / "01-um.md").write_text("Texto $x$.\n\n![Uma figura](../figuras/f.svg)\n", encoding="utf-8")
    (p / "questoes" / "01-um.json").write_text(json.dumps(questoes), encoding="utf-8")
    (p / "figuras" / "f.svg").write_text(SVG, encoding="utf-8")
    (p / "fontes.md").write_text("# Fontes\n", encoding="utf-8")
    return p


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
    (lambda p: (p / "figuras" / "g.svg").write_text(SVG, encoding="utf-8"), "g.svg: nenhuma unidade usa"),
    (lambda p: (p / "fontes.md").unlink(), "fontes.md: falta"),
    (lambda p: (p / "pacote.json").unlink(), "falta pacote.json"),
]

falhas = 0
with tempfile.TemporaryDirectory() as tmp:
    certo = conferir_pacote(montar(tmp), "eesc")
    if certo:
        falhas += 1
        print("❌ o pacote certo deu erro:", certo)
    for i, (mudar, esperado) in enumerate(casos):
        raiz = Path(tmp) / f"c{i}"
        p = montar(raiz)
        mudar(p)
        erros = conferir_pacote(p, "eesc")
        if not any(esperado in e for e in erros):
            falhas += 1
            print(f"❌ caso {i + 1}: esperava '{esperado}', veio {erros}")
        shutil.rmtree(raiz)

if falhas:
    sys.exit(1)
print(f"✅ Validador de pacotes: o certo passa e os {len(casos)} erros são barrados.")
