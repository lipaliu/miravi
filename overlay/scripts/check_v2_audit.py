import json, re
from pathlib import Path

repo = Path(__file__).resolve().parent.parent
tokens = json.loads((repo / "app/static/miraduo/v2/tokens.json").read_text())

def rel_lum(hex_c):
    h = hex_c.lstrip("#")
    r, g, b = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
    lin = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

def ratio(c1, c2):
    l1, l2 = rel_lum(c1), rel_lum(c2)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)

fails = 0
for p in tokens["contrastAuditPairs"]:
    r = ratio(p["fg"], p["bg"])
    ok = r >= p["min"]
    if not ok:
        fails += 1
    tag = "PASS" if ok else "FAIL"
    print(f"{tag} {r:5.2f}:1 (min {p['min']}) | {p['name']}")
total = len(tokens["contrastAuditPairs"])
print(f"Contrast Audit: {total - fails}/{total} PASSED")

static_dir = repo / "app/static"
canvas_dir = static_dir / "canvas-dist"
missing = []
for f in [
    repo / "app/templates/login.html",
    repo / "app/templates/free_creation.html",
    repo / "app/static/miraduo/v2/pika-coloros17.js",
]:
    txt = f.read_text()
    for m in re.findall(r"""(?:src|poster|img|video)\s*[:=]\s*['"](/[^'"?]+)""", txt):
        p = (static_dir / m[len("/static/"):]) if m.startswith("/static/") else (canvas_dir / m.lstrip("/"))
        if not p.exists():
            missing.append((f.name, m))
print(f"Media Ref Check: {len(missing)} missing", missing)
