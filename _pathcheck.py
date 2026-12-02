import os
import re

root = r"c:\Users\moham\OneDrive\Desktop\muslim perinatal lab\mock"
html = open(os.path.join(root, "index.html"), encoding="utf-8").read()
refs = re.findall(r"""(?:src|href)=["']([^"']+)["']""", html)
files = {}
for dirpath, _, names in os.walk(root):
    for name in names:
        rel = os.path.relpath(os.path.join(dirpath, name), root).replace("\\", "/")
        files[rel.lower()] = rel
for ref in refs:
    if ref.startswith(("http", "data:", "mailto:", "#")):
        continue
    key = ref.split("?")[0].lstrip("./")
    actual = files.get(key.lower())
    if actual == key:
        status = "OK"
    elif actual:
        status = "CASE " + actual
    else:
        status = "MISSING"
    print(f"{status:24} {key}")
