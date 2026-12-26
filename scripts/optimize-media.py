#!/usr/bin/env python3
"""Optimise les photos du portfolio : WebP, sans aucune métadonnée (GPS, EXIF, XMP, ICC).

Usage :
  python3 scripts/optimize-media.py <dossier_photos> <photo_profil> [<sortie>]

  <dossier_photos>  dossier des photos d'origine (jpg/jpeg), hors dépôt
  <photo_profil>    photo de profil d'origine, hors dépôt
  <sortie>          défaut : public/media (relatif au dépôt)

Sorties :
  <sortie>/photos/<nom>.webp        1600 px max (côté le plus long)
  <sortie>/photos/<nom>-thumb.webp  600 px max
  <sortie>/profil/romain-800.webp   carré serré visage-épaules, 800 px
  <sortie>/profil/romain-400.webp   idem, 400 px

Dépendance : Pillow (avec WebP). L'orientation EXIF est appliquée puis les métadonnées
sont abandonnées ; l'image est convertie en sRGB avant de perdre son profil ICC.
Le script vérifie ensuite chaque fichier produit (aucun EXIF/GPS/XMP/ICC) et échoue sinon.
"""
import io
import sys
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

# Nom de sortie par fichier d'origine (sans extension) : clair, en kebab-case.
NAMES = {
    "clarisse-et-moi": "clarisse-et-moi",
    "faucon_milllenium_lego": "faucon-millenium-lego",
    "groupe_low_record_samplifire": "low-record-groupe-samplifire",
    "italie_forio": "italie-forio",
    "kart": "kart",
    "moi_dj_necklow": "dj-necklow-neon",
    "moi_snowboard": "snowboard",
    "plage_italie_ischia": "italie-plage-ischia",
    "pogo_low_record_samplifire": "low-record-pogo-samplifire",
    "pp_necklow_edge": "necklow-portrait",
    "team_low_record": "low-record-equipe",
    "tournage_LR_Spoink": "low-record-tournage-spoink",
    "van_albanie": "van-albanie",
    "vicky_1": "vicky",
}

# Recadrage carré serré visage-épaules sur photo-romain.jpeg (2487x2739) : (gauche, haut, droite, bas)
PROFILE_BOX = (360, 206, 1936, 1782)

SRGB = ImageCms.createProfile("sRGB")
FULL, THUMB, QUALITY = 1600, 600, 82


def load(path):
    im = Image.open(path)
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im)
    if icc:
        try:
            src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            if "sRGB" not in ImageCms.getProfileDescription(src):
                im = ImageCms.profileToProfile(im.convert("RGB"), src, SRGB, outputMode="RGB")
        except ImageCms.PyCMSError:
            pass
    return im.convert("RGB")


def save(im, path, max_side=None):
    im = im.copy()
    if max_side:
        im.thumbnail((max_side, max_side), Image.LANCZOS)
    path.parent.mkdir(parents=True, exist_ok=True)
    # Aucun argument exif/icc_profile/xmp : Pillow n'écrit alors aucune métadonnée.
    im.save(path, "WEBP", quality=QUALITY, method=6)
    return path


def check(path):
    with Image.open(path) as im:
        info = {k for k in im.info if k not in ("background", "loop", "duration", "transparency")}
        assert not im.getexif(), (path, "EXIF présent")
        assert not info, (path, "métadonnées présentes", info)
    raw = Path(path).read_bytes()
    for chunk in (b"EXIF", b"XMP ", b"ICCP"):
        assert chunk not in raw[:4096] and chunk not in raw, (path, "chunk", chunk)


def main(photos_dir, profile_src, out="public/media"):
    out = Path(out)
    written = []
    sources = sorted(p for p in Path(photos_dir).iterdir() if p.suffix.lower() in (".jpg", ".jpeg"))
    unknown = [p.name for p in sources if p.stem not in NAMES]
    assert not unknown, "photo inconnue (ajouter son nom dans NAMES) : %s" % unknown
    for p in sources:
        im = load(p)
        name = NAMES[p.stem]
        written.append(save(im, out / "photos" / (name + ".webp"), FULL))
        written.append(save(im, out / "photos" / (name + "-thumb.webp"), THUMB))
    prof = load(profile_src).crop(PROFILE_BOX)
    for size in (800, 400):
        written.append(save(prof.resize((size, size), Image.LANCZOS), out / "profil" / ("romain-%d.webp" % size)))
    for w in written:
        check(w)
    print("%d photos, %d fichiers WebP écrits dans %s ; aucune métadonnée." % (len(sources), len(written), out))


if __name__ == "__main__":
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    main(*sys.argv[1:])
