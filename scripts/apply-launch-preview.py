"""Apply launch assets to a local Codespace without discarding existing work."""
import json, pathlib, subprocess
root=pathlib.Path(subprocess.check_output(["git","rev-parse","--show-toplevel"],text=True).strip())
branch="origin/web/product-refresh-dec2026"
for name in ("assets/launch-compact.js","assets/launch-compact.css"):
    target=root/name
    target.parent.mkdir(parents=True,exist_ok=True)
    target.write_bytes(subprocess.check_output(["git","show",branch+":"+name],cwd=root))
for name in ("index.html","guide/index.html"):
    target=root/name
    s=target.read_text()
    if "/assets/launch-compact.js" not in s:
        tags=('<link rel="stylesheet" href="/assets/launch-compact.css?v=1" />\n' if name=="index.html" else '')+'<script defer src="/assets/launch-compact.js?v=1"></script>\n'
        s=s.replace("</head>",tags+"</head>",1)
        target.write_text(s)
path=root/"content/presentation.json"
data=json.loads(path.read_text())
for locale in ("es","en"):
    item=data.setdefault("videos",{}).setdefault(locale,{})
    item["src"]="/assets/vinbot/presentation/vinbot-"+locale+".mp4"
path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n")
print("Launch layout applied. Media availability:")
for locale in ("es","en","ca","fr"):
    file=root/"assets/vinbot/presentation"/("vinbot-"+locale+".mp4")
    print(locale,"OK" if file.is_file() else "not uploaded")
