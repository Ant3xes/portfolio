#!/usr/bin/env python3
"""Dérive le CV public (FR) du CV d'origine, sans dépendance externe (stdlib).

Usage : python3 scripts/make-public-cv.py <CV_origine.pdf> <sortie.pdf>

Le CV d'origine est un PDF Chromium (une page, polices incorporées en sous-ensemble).
On réécrit directement son flux de contenu, avec SEULEMENT ces changements :
  - téléphone, âge, permis retirés (texte + icône) ;
  - « 7 ans de dev » -> « Dev depuis 2017 » ;
  - mention de la refonte du cache (÷3) supprimée, le reste remonte d'une ligne ;
  - e-mail Gmail -> contact@romain-pereira.fr (texte + lien mailto).
Le script échoue (assert) si le CV d'origine ne correspond pas à ce qui est attendu.
"""
import re
import sys
import zlib

SHIFT = -16.5  # remontée (px CSS, axe y vers le bas) du contenu après la ligne « cache » supprimée
NEW_MAIL = "contact@romain-pereira.fr"
PT_PER_PX = 0.24 * 3.122376  # px CSS -> points PDF

FONTS = {  # nom -> (objet ToUnicode, objet CIDFont)
    "F4": (198, 197), "F5": (202, 201), "F6": (206, 205), "F7": (210, 209), "F8": (214, 213),
}


def main(src, dst):
    data = open(src, "rb").read()
    objs = {}
    order = []
    for m in re.finditer(rb"\n(\d+) 0 obj\n(.*?)endobj", data, re.S):
        n = int(m.group(1))
        objs[n] = m.group(2)
        order.append(n)

    def stream(n):
        m = re.search(rb"stream\n(.*)\nendstream", objs[n], re.S)
        return zlib.decompress(m.group(1))

    def cmap(n):
        t = stream(n).decode("latin1")
        mp = {}
        for blk in re.findall(r"beginbfchar(.*?)endbfchar", t, re.S):
            for a, b in re.findall(r"<(\w+)>\s*<(\w+)>", blk):
                mp[int(a, 16)] = bytes.fromhex(b).decode("utf-16-be")
        for blk in re.findall(r"beginbfrange(.*?)endbfrange", t, re.S):
            for a, b, c in re.findall(r"<(\w+)>\s*<(\w+)>\s*<(\w+)>", blk):
                for i in range(int(a, 16), int(b, 16) + 1):
                    mp[i] = chr(int(c, 16) + i - int(a, 16))
        return mp

    def widths(n):
        w = objs[n].decode("latin1")
        w = w[w.index("/W") + 2:]
        w = w[: w.index("/DW")]
        res = {}
        for tok in re.finditer(r"(\d+)\s*\[([^\]]*)\]|(\d+)\s+(\d+)\s+([\d.]+)", w):
            if tok.group(1) is not None:
                for i, x in enumerate(tok.group(2).split()):
                    res[int(tok.group(1)) + i] = float(x)
            else:
                for g in range(int(tok.group(3)), int(tok.group(4)) + 1):
                    res[g] = float(tok.group(5))
        return res

    CM = {k: cmap(v[0]) for k, v in FONTS.items()}
    REV = {k: {c: g for g, c in mp.items()} for k, mp in CM.items()}
    W = {k: widths(v[1]) for k, v in FONTS.items()}

    def text_width(font, size, text):
        return sum(W[font][REV[font][c]] * float(size) / 1000 for c in text)

    def make_block(font, size, x, y, text, mcid):
        out = ["BT", "/P <</MCID %d >>BDC" % mcid, "/%s %s Tf" % (font, size), "1 0 0 -1 %s %s Tm" % (x, y)]
        for i, c in enumerate(text):
            g = REV[font][c]  # KeyError si le glyphe n'est pas dans le sous-ensemble
            if i == 0:
                out.append("<%04X> Tj" % g)
            else:
                prev = REV[font][text[i - 1]]
                out.append("%.7g 0 Td <%04X> Tj" % (W[font][prev] * float(size) / 1000, g))
        out += ["EMC", "ET", ""]
        return "\n".join(out)

    s = stream(13).decode("latin1")

    # --- index des blocs texte -------------------------------------------------
    def blocks():
        res = []
        for m in re.finditer(r"BT\n(.*?)ET\n", s, re.S):
            b = m.group(1)
            f = re.search(r"/(F\d) ([\d.]+) Tf", b)
            tm = re.search(r"1 0 0 -1 ([\d.]+) ([\d.]+) Tm", b)
            if not f:
                continue
            txt = "".join(CM[f.group(1)].get(int(h, 16), "?") for h in re.findall(r"<([0-9A-Fa-f]{4})> Tj", b))
            res.append(dict(start=m.start(), end=m.end(), font=f.group(1), size=f.group(2),
                            x=tm.group(1), y=tm.group(2), text=txt))
        return res

    def find(text, font=None):
        r = [b for b in blocks() if b["text"] == text and (font is None or b["font"] == font)]
        assert len(r) == 1, (text, len(r))
        return r[0]

    def mcid_of(b):
        return int(re.search(r"MCID (\d+)", s[b["start"]:b["end"]]).group(1))

    def replace(b, new):
        nonlocal s
        s = s[: b["start"]] + new + s[b["end"]:]

    # 1) Texte « 7 ans » : 3 lignes (les MCID sont repris des blocs d'origine)
    l1 = find("7 ans de dev (Java, JS/TS, React) sur")
    l2 = find("des projets industriels complexes.")
    l3 = find("Missions en forfait, tous secteurs.")
    new_lines = [
        (l1, "Dev depuis 2017 (Java, JS/TS, React)"),
        (l2, "sur des projets industriels complexes."),
        (l3, "Missions en forfait, tous secteurs."),
    ]
    for b, t in reversed(new_lines):
        assert text_width("F4", 12, t) < 205, t  # colonne latérale ~ 205 px
        replace(b, make_block("F4", b["size"], b["x"], b["y"], t, mcid_of(b)))

    # 2) E-mail
    mail = find("pereira.romain01@gmail.com")
    mail_w = text_width("F4", 12, NEW_MAIL)
    replace(mail, make_block("F4", mail["size"], mail["x"], mail["y"], NEW_MAIL, mcid_of(mail)))

    # 3) Âge / permis / téléphone : on supprime d'un seul tenant les trois lignes (icône + texte)
    a = find("28 ans")
    p = find("06 85 97 71 69")
    # le bloc icône de « 28 ans » précède immédiatement son texte
    icon_start = s.rfind("BT\n/F5", 0, a["start"])
    assert icon_start > find("92320 Chatillon")["end"] - 1
    s = s[:icon_start] + s[p["end"]:]
    for gone in ("28 ans", "Permis A2", "06 85 97 71 69"):
        assert all(b["text"] != gone for b in blocks())

    # 4) Cache ÷3 : la ligne 1 perd « Avec », la ligne 2 disparaît, le reste remonte
    c1 = find("Intégration d'APIs de gestion d'historique des modèles côté Cloud dans Cameo (Java). Avec")
    c2 = find("une refonte de la gestion du cache : temps de traitement divisé par 3.")
    nt = "Intégration d'APIs de gestion d'historique des modèles côté Cloud dans Cameo (Java)."
    assert text_width("F4", 12, nt) < text_width("F4", 12, c1["text"])
    new1 = make_block("F4", c1["size"], c1["x"], c1["y"], nt, mcid_of(c1))
    s = s[: c1["start"]] + new1 + s[c1["end"]: c2["start"]] + s[c2["end"]:]

    # 5) Décalage vertical : (a) puces + texte de l'expérience Dassault et suivantes,
    #    (b) dates des expériences suivantes, (c) titres/filets « Engagement » et « Diplômes »
    def region_wrap(start, end):
        nonlocal s
        s = s[:start] + "q\n1 0 0 1 0 %s cm\n" % SHIFT + s[start:end] + "Q\n" + s[end:]

    # (c) en premier (fin du flux) pour ne pas décaler les index suivants
    rule = "\n.7686 .8196 .9804 RG .7686 .8196 .9804 rg\n266 818 421 1 re\nf\n"
    c_start = s.index(rule) + 1
    tail = "266 991 41 1 re\nf\n"
    c_end = s.index(tail, c_start) + len(tail)
    region_wrap(c_start, c_end)

    # (a)
    nxt = find("Intégration de modèles CATIA Magic dans une experience web (Javascript).")
    bullet = s.rfind(".2667 .2667 .2667 RG", 0, nxt["start"])
    last = find("IMC RANDSTAD")
    last = find("Paris")
    a_end = last["end"]
    region_wrap(bullet, a_end)

    # (b) dates : de « D' » (Viveris) à la dernière date
    d_first = find("D'")
    d_last = [b for b in blocks() if b["text"] == "2019" and b["y"] == "1072"] or \
             [b for b in blocks() if b["x"] == "751.3125" and b["y"] == "1072"]
    d_last = d_last[0]
    d_start = s.rfind(".5333 .5333 .5333 RG", 0, d_first["start"])
    region_wrap(d_start, d_last["end"])

    new_content = zlib.compress(s.encode("latin1"), 9)

    # 6) Lien mailto + zone cliquable
    annot = objs[12].decode("latin1")
    annot = annot.replace("mailto:pereira.romain01@gmail.com", "mailto:" + NEW_MAIL)
    m = re.search(r"/Rect \[([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)\]", annot)
    x0 = float(m.group(1))
    annot = annot.replace(m.group(0), "/Rect [%s %s %.6f %s]" % (m.group(1), m.group(2), x0 + mail_w * PT_PER_PX, m.group(4)))
    objs[12] = annot.encode("latin1")
    objs[13] = (b"<</Filter /FlateDecode\n/Length %d>> stream\n" % len(new_content)) + new_content + b"\nendstream\n"

    # 7) Réécriture du PDF (xref reconstruite)
    out = bytearray(b"%PDF-1.4\n%\xd3\xeb\xe9\xe1\n")
    offs = {}
    for n in order:
        offs[n] = len(out)
        out += b"%d 0 obj\n" % n + objs[n] + b"endobj\n"
    size = max(order) + 1
    xref = len(out)
    out += b"xref\n0 %d\n0000000000 65535 f \n" % size
    for n in range(1, size):
        out += (b"%010d 00000 n \n" % offs[n]) if n in offs else b"0000000000 65535 f \n"
    out += b"trailer\n<</Size %d\n/Root 194 0 R\n/Info 1 0 R>>\nstartxref\n%d\n%%%%EOF\n" % (size, xref)
    open(dst, "wb").write(bytes(out))
    print("écrit", dst, len(out), "octets")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
