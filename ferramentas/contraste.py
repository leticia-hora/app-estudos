"""Confere o contraste WCAG AA dos tokens (app/ui/tokens.css) no tema claro e no escuro.

Uso: python3 ferramentas/contraste.py
Sai com erro se algum par ficar abaixo do mínimo (4,5:1 para texto, 3:1 para foco e marcas gráficas).
"""
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CSS = (RAIZ / "app" / "ui" / "tokens.css").read_text(encoding="utf-8")
TOK = {nome: (claro, escuro) for nome, claro, escuro in
       re.findall(r"--([\w-]+):\s*light-dark\((#[0-9A-Fa-f]{6}),\s*(#[0-9A-Fa-f]{6})\)", CSS)}
# as cores do Cantinho do Vitor (D45) têm um valor só, o mesmo nos dois temas
TOK.update({nome: (cor, cor) for nome, cor in re.findall(r"--(vit-[\w-]+):\s*(#[0-9A-Fa-f]{6});", CSS)})


def luminancia(hexa):
    canais = [int(hexa[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in canais]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def razao(a, b):
    la, lb = sorted((luminancia(a), luminancia(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


# (cor da frente, cor do fundo, mínimo)
PARES = [
    ("cor-texto", "cor-fundo", 4.5), ("cor-texto", "cor-superficie", 4.5), ("cor-texto", "cor-superficie-2", 4.5),
    ("cor-texto-2", "cor-fundo", 4.5), ("cor-texto-2", "cor-superficie", 4.5), ("cor-texto-2", "cor-superficie-2", 4.5),
    ("cor-primaria-texto", "cor-primaria", 4.5), ("cor-primaria", "cor-fundo", 4.5), ("cor-primaria", "cor-superficie", 4.5),
    ("cor-texto", "cor-primaria-suave", 4.5), ("cor-texto-2", "cor-primaria-suave", 4.5), ("cor-primaria", "cor-primaria-suave", 4.5),
    ("cor-primaria", "cor-superficie-2", 4.5),
    ("cor-sucesso", "cor-sucesso-suave", 4.5), ("cor-atencao", "cor-atencao-suave", 4.5),
    ("cor-texto", "cor-sucesso-suave", 4.5), ("cor-texto", "cor-atencao-suave", 4.5), ("cor-texto-2", "cor-sucesso-suave", 4.5), ("cor-texto-2", "cor-atencao-suave", 4.5),  # o texto do retorno do Teste-se
    ("cor-foco", "cor-fundo", 3.0),
    # os blocos de prova (3.9): o link "Rever" no item marcado do "Sei fazer?", sobre o fundo de sucesso
    ("cor-primaria", "cor-sucesso-suave", 4.5),
    # o desempenho (4.2): a tendência escrita sobre o card, em verde quando sobe e em âmbar quando cai
    ("cor-sucesso", "cor-superficie", 4.5), ("cor-atencao", "cor-superficie", 4.5),
    # os resumos (4.3): o número do dia no tom mais forte do mapa de calor
    ("cor-primaria-texto", "area-eesc-texto", 4.5),
    # a árvore da constância (3.8): o tronco sobre o card e as folhas sobre a copa
    ("area-idiomas-texto", "cor-superficie", 3.0), ("area-softwares", "area-softwares-suave", 3.0),
    # o Cantinho do Vitor (D45): o texto e o botão dourado sobre as superfícies de madeira escura, o foco e a borda dos campos
    ("vit-texto", "vit-fundo", 4.5), ("vit-texto", "vit-superficie", 4.5), ("vit-texto", "vit-superficie-2", 4.5),
    ("vit-texto", "vit-primaria-suave", 4.5), ("vit-texto-2", "vit-fundo", 4.5), ("vit-texto-2", "vit-superficie", 4.5),
    ("vit-texto-2", "vit-superficie-2", 4.5), ("vit-texto-2", "vit-primaria-suave", 4.5), ("vit-primaria-texto", "vit-primaria", 4.5),
    ("vit-primaria", "vit-fundo", 4.5), ("vit-primaria", "vit-superficie", 4.5), ("vit-primaria", "vit-superficie-2", 4.5),
    ("vit-foco", "vit-fundo", 3.0), ("vit-borda", "vit-superficie", 3.0),
    # e a cena: o nome do Nego Nei bordado no pano, o pelo branco e a coleira sobre o preto, a luz sobre a parede
    ("vit-ouro", "vit-verde-escuro", 3.0), ("vit-gato-branco", "vit-gato", 3.0), ("vit-coleira", "vit-gato", 3.0),
    ("vit-luz", "vit-parede", 3.0),
]
for area in ("eesc", "aeronautica", "softwares", "idiomas"):
    PARES += [
        (f"area-{area}-texto", f"area-{area}-suave", 4.5),
        ("cor-texto", f"area-{area}-suave", 4.5),
        ("cor-texto-2", f"area-{area}-suave", 4.5),
        (f"area-{area}", "cor-fundo", 3.0),
        (f"area-{area}", "cor-superficie", 3.0),  # ponto da pílula e segmento feito ao lado do branco
    ]

falhas = 0
for frente, fundo, minimo in PARES:
    if frente not in TOK or fundo not in TOK:
        print(f"❌ token ausente: {frente} ou {fundo}")
        falhas += 1
        continue
    for i, tema in enumerate(("claro", "escuro")):
        r = razao(TOK[frente][i], TOK[fundo][i])
        ok = r >= minimo
        falhas += not ok
        if not ok or "-v" in sys.argv:
            print(f"{'✅' if ok else '❌'} {tema:6} {frente} sobre {fundo}: {r:.2f}:1 (mínimo {minimo})")

total = len(PARES) * 2
if falhas:
    print(f"❌ {falhas} de {total} combinações abaixo do mínimo.")
    sys.exit(1)
print(f"✅ Contraste ok: {total} combinações (claro e escuro) dentro do WCAG AA.")
