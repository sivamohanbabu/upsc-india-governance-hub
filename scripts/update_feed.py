import json
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_FILE = ROOT / "updates.json"
PIB_RSS_URL = "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Reg=3"
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; UPSCIndiaHub/1.0)"}

FALLBACK_UPDATES = [
    {
        "title": "IndiaAI Mission & Global South AI Impact Summit Highlights",
        "category": "PIB / IndiaAI",
        "link": "https://indiaai.gov.in/",
        "image": "assets/sansad_bhavan.jpg",
        "pubDate": "Official Brief"
    },
    {
        "title": "Semicon 2.0 Outlay (₹1,27,500 Cr) & 3nm Chip Design Momentum",
        "category": "MeitY / Semicon",
        "link": "https://www.meity.gov.in/",
        "image": "assets/india_gate.jpg",
        "pubDate": "Official Brief"
    },
    {
        "title": "ISRO Space Economy Hits $9B with ~440 Startups & IN-SPACe Approvals",
        "category": "ISRO / Space",
        "link": "https://www.isro.gov.in/",
        "image": "assets/isro_lvm3.jpg",
        "pubDate": "Official Brief"
    },
    {
        "title": "MHA CAPF Modernization & 15,106.7 km Border Security Updates",
        "category": "MHA / Security",
        "link": "https://www.mha.gov.in/",
        "image": "assets/bsf_soldier.jpg",
        "pubDate": "Official Brief"
    },
    {
        "title": "Economic Survey & Union Budget: 7.4% GDP Growth & 4.4% Fiscal Deficit",
        "category": "Union Budget",
        "link": "https://www.indiabudget.gov.in/",
        "image": "assets/supreme_court.jpg",
        "pubDate": "Official Brief"
    }
]


def pick_image(text):
    t = text.lower()
    if any(k in t for k in ["space", "isro", "satellite", "launch", "gaganyaan", "orbit"]):
        return "assets/isro_lvm3.jpg"
    if any(k in t for k in ["defence", "army", "navy", "air force", "bsf", "border", "home affairs", "capf", "security", "police"]):
        return "assets/bsf_soldier.jpg"
    if any(k in t for k in ["court", "law", "justice", "act", "constitution", "bill"]):
        return "assets/supreme_court.jpg"
    if any(k in t for k in ["parliament", "cabinet", "lok sabha", "rajya sabha", "prime minister", "ministry"]):
        return "assets/sansad_bhavan.jpg"
    if any(k in t for k in ["state", "map", "coast", "northeast", "ladakh", "jammu"]):
        return "assets/india_map.svg"
    return "assets/india_gate.jpg"


def fetch_pib_rss(limit=10):
    req = urllib.request.Request(PIB_RSS_URL, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as resp:
        raw = resp.read()
    # Strip UTF-8 BOM if present
    text = raw.decode("utf-8-sig", errors="replace")
    root = ET.fromstring(text)
    items = []
    for item in root.findall("./channel/item"):
        title = (item.findtext("title") or "").strip()
        link = (item.findtext("link") or "https://pib.gov.in/").strip()
        pub_date = (item.findtext("pubDate") or "").strip()
        if not title:
            continue
        items.append({
            "title": title,
            "category": "PIB Live Feed",
            "link": link,
            "image": pick_image(title),
            "pubDate": pub_date or "PIB Release"
        })
        if len(items) >= limit:
            break
    return items


def main():
    items = []
    source = "PIB Official RSS"
    try:
        items = fetch_pib_rss(limit=10)
    except Exception as e:
        print(f"PIB RSS fetch failed, using fallback: {e}")
        source = "Verified Fallback"

    if not items:
        items = FALLBACK_UPDATES

    payload = {
        "updated_utc": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "interval_minutes": 60,
        "source": source,
        "items": items,
    }
    OUT_FILE.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Wrote {len(items)} updates ({source}) to {OUT_FILE}")


if __name__ == "__main__":
    main()
