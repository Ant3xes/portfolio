#!/usr/bin/env python3
"""Relève les chiffres publics de la chaîne Low Record (YouTube Data API v3, lecture seule)
et écrit src/data/low-record-stats.json.

Le jeton OAuth reste hors du dépôt : YT_TOKEN (défaut ~/.hermes/google_token_youtube.json).
Le site lit ce fichier au build ; le relevé garde sa date. Relancer pour rafraîchir.
"""
import datetime
import json
import os
import urllib.request
from pathlib import Path

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials

TOKEN = Path(os.environ.get("YT_TOKEN", "~/.hermes/google_token_youtube.json")).expanduser()
OUT = Path(__file__).resolve().parent.parent / "src/data/low-record-stats.json"
FEATURED = os.environ.get("FEATURED_VIDEO")  # sinon : la vidéo publique la plus vue

creds = Credentials.from_authorized_user_file(str(TOKEN))
creds.refresh(Request())


def get(url: str) -> dict:
    req = urllib.request.Request(url, headers={"Authorization": "Bearer " + creds.token})
    return json.load(urllib.request.urlopen(req))


ch = get("https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&mine=true")["items"][0]
assert ch["id"] == "UCbItFSu7SS4OZ8nocaBpThw", "mauvaise chaîne"
stats = ch["statistics"]
uploads = ch["contentDetails"]["relatedPlaylists"]["uploads"]

ids, token = [], ""
while True:
    page = get(f"https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=50&playlistId={uploads}{token}")
    ids += [i["contentDetails"]["videoId"] for i in page["items"]]
    if "nextPageToken" not in page:
        break
    token = "&pageToken=" + page["nextPageToken"]

videos = []
for i in range(0, len(ids), 50):
    videos += get("https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,status&id=" + ",".join(ids[i:i + 50]))["items"]
public = [v for v in videos if v["status"]["privacyStatus"] == "public" and v["status"].get("embeddable")]
public.sort(key=lambda v: -int(v["statistics"].get("viewCount", 0)))
feat = next((v for v in public if v["id"] == FEATURED), public[0])

data = {
    "measuredAt": datetime.date.today().isoformat(),
    "channel": "https://www.youtube.com/@low_record",
    "subscribers": int(stats["subscriberCount"]),
    "views": int(stats["viewCount"]),
    "videos": int(stats["videoCount"]),
    "featured": {
        "id": feat["id"],
        "title": feat["snippet"]["title"],
        "views": int(feat["statistics"]["viewCount"]),
        "publishedAt": feat["snippet"]["publishedAt"][:10],
    },
}
OUT.parent.mkdir(parents=True, exist_ok=True)

# Miniature hébergée sur le site : aucune requête vers YouTube avant le clic de lecture.
import io
from PIL import Image

thumb = OUT.parent.parent.parent / "public/media/low-record/featured.webp"
thumb.parent.mkdir(parents=True, exist_ok=True)
raw = urllib.request.urlopen(f"https://i.ytimg.com/vi/{feat['id']}/maxresdefault.jpg").read()
Image.open(io.BytesIO(raw)).convert("RGB").resize((1280, 720)).save(thumb, quality=80, method=6)
OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(data, ensure_ascii=False, indent=2))
