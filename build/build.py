#!/usr/bin/env python3
"""Assemble the single-file app from the snapshot, the shell and the scripts.

    python3 build/build.py
"""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def main():
    snap = open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8").read()
    shell = open(os.path.join(ROOT, "build", "shell.html"), encoding="utf-8").read()
    appdir = os.path.join(ROOT, "build", "app")
    anadir = os.path.join(ROOT, "build", "ana")
    apps = sorted(f for f in os.listdir(appdir) if f.endswith(".js"))
    pre = [f for f in apps if not f.startswith("zz")]
    post = [f for f in apps if f.startswith("zz")]
    anas = sorted(f for f in os.listdir(anadir) if f.endswith(".js"))
    def rd(d, f): return open(os.path.join(d, f), encoding="utf-8").read()
    js = "\n".join(rd(appdir, f) for f in pre) + "\n" + \
         "\n".join(rd(anadir, f) for f in anas) + "\n" + \
         "\n".join(rd(appdir, f) for f in post)
    html = shell.replace("/*__DATA__*/", snap).replace("/*__APPJS__*/", js)
    out = os.path.join(ROOT, "app", "Egypt-Agri.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(html)
    print("app parts:", len(pre) + len(post), "analysis files:", len(anas))
    print("app/Egypt-Agri.html:", os.path.getsize(out), "bytes")

if __name__ == "__main__":
    main()
