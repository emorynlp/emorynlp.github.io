#!/usr/bin/env python3
"""Print the site facts that Jinho Choi's profile page summarizes. Run from the repo root."""
import collections
import datetime
import glob
import re
from pathlib import Path

import yaml

today = datetime.date.today()
year_ago = today - datetime.timedelta(days=365)


def load(folder):
    for name in sorted(glob.glob(f"src/content/{folder}/*.md")):
        head, body = Path(name).read_text().split("\n---", 1)
        yield Path(name).stem, yaml.safe_load(head[3:]), body


print(f"== Papers {today.year - 1}-{today.year}")
for slug, d, _ in load("papers"):
    if today.year - 1 <= d["year"] <= today.year:
        print(f"/papers/{slug}/ | {d['title']}")

print(f"\n== News with jinho-choi since {year_ago}")
for slug, d, _ in load("news"):
    date = datetime.date.fromisoformat(str(d["date"])[:10])
    if date >= year_ago and "jinho-choi" in (d.get("participants") or []) + re.findall(r"jinho-choi", _):
        print(f"{date} | /news/{slug}/ | {d['title']}")

# Each student counts once, under the level of their profile tier.
# A PhD graduate who stayed on as a postdoc has tier `postdoc` but is a PhD graduate.
counts = collections.Counter()
destinations = collections.defaultdict(list)
for slug, d, body in load("people"):
    tier = d.get("peopleTier", "visitor")
    current = d.get("current", True)
    if tier == "postdoc" and any("PhD" == e["degree"].split()[0] for e in d.get("education", []) if "Emory" in e["institution"]):
        tier = "phd"
    if tier not in ("phd", "ms", "undergrad"):
        continue
    counts[tier, "current" if current else "alumni"] += 1
    if not current:
        after = re.search(r"After Emory, .*", body)
        destinations[tier].append(f"{d['name']}: {after.group(0) if after else '(no destination recorded)'}")

print(f"\n== Students: {sum(counts.values())}")
for tier in ("phd", "ms", "undergrad"):
    print(f"\n-- {tier}: {counts[tier, 'alumni']} alumni, {counts[tier, 'current']} current")
    print("\n".join(destinations[tier]))
