"""List images referenced by pages.json (and the code) that are missing from public/."""
import json, os, re, sys
root = sys.argv[1] if len(sys.argv) > 1 else "."
P = json.load(open(os.path.join(root, "src/content/generated/pages.json"), encoding="utf-8"))
refs = set(re.findall(r'"(/media/[^"]+)"', json.dumps(P)))
for dp, _, fs in os.walk(os.path.join(root, "src")):
    for f in fs:
        if f.endswith((".ts", ".tsx")):
            refs |= set(re.findall(r'"(/media/[^"]+\.(?:jpe?g|png|webp))"', open(os.path.join(dp, f), encoding="utf-8").read(), re.I))
missing = sorted(r for r in refs if not os.path.exists(os.path.join(root, "public", r.lstrip("/"))))
print(f"{len(refs)} images referenced, {len(missing)} missing")
for m in missing[:40]:
    print("  ", m)
