#!/usr/bin/env python3
"""Deck server: static build + built-in markdown editor at /edit.

Replaces `python3 -m http.server` so the markdown editor is reachable on the
same public port as the deck (the dedicated 5001 port is blocked by the cloud
firewall). Standard library only.
"""
from __future__ import annotations

import json
import os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
BLUE_DIST = ROOT.parent / "PPT-blue" / "dist"
PORT = int(os.environ.get("PORT", "5000"))
ALLOWED_SUFFIX = {".md", ".txt"}

INDEX = Path(__file__).with_name("md_editor.html").read_text(encoding="utf-8")


def safe_path(rel: str) -> Path | None:
    p = (ROOT / rel).resolve()
    if ROOT not in p.parents and p != ROOT:
        return None
    if p.suffix not in ALLOWED_SUFFIX:
        return None
    return p


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIST), **kwargs)

    def _send(self, code: int, body: bytes, ctype: str):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _json(self, obj, code: int = 200):
        self._send(code, json.dumps(obj, ensure_ascii=False).encode(), "application/json")

    def _blue(self) -> bool:
        u = urlparse(self.path)
        if not u.path.startswith("/blue"):
            return False
        rel = u.path[len("/blue"):].lstrip("/") or "index.html"
        target = (BLUE_DIST / rel).resolve()
        if BLUE_DIST.resolve() not in target.parents and target != BLUE_DIST.resolve():
            self._send(404, b"not found", "text/plain")
            return True
        if target.is_dir():
            target = target / "index.html"
        if not target.exists():
            target = BLUE_DIST / "index.html"
        body = target.read_bytes()
        ctype = "text/html; charset=utf-8"
        suffix = target.suffix.lower()
        if suffix == ".js":
            ctype = "text/javascript; charset=utf-8"
        elif suffix == ".css":
            ctype = "text/css; charset=utf-8"
        elif suffix == ".json":
            ctype = "application/json"
        elif suffix in (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".ico"):
            ctype = "image/" + ("svg+xml" if suffix == ".svg" else suffix.lstrip("."))
        elif suffix in (".mp4", ".webm"):
            ctype = "video/" + suffix.lstrip(".")
        elif suffix in (".woff", ".woff2", ".ttf", ".otf"):
            ctype = "font/" + suffix.lstrip(".")
        self._send(200, body, ctype)
        return True

    def do_GET(self):
        if self._blue():
            return
        u = urlparse(self.path)
        if u.path in ("/edit", "/edit/"):
            self._send(200, INDEX.encode(), "text/html; charset=utf-8")
            return
        if u.path == "/api/list":
            files = ["graphic.md", "graphic-export.md"]
            files += sorted(str(p.relative_to(ROOT)) for p in (ROOT / "pages").glob("*.md"))
            files += sorted(str(p.relative_to(ROOT)) for p in (ROOT / "notes").glob("*.txt"))
            self._json(files)
            return
        if u.path == "/api/file":
            rel = parse_qs(u.query).get("path", [""])[0]
            p = safe_path(rel)
            if not p or not p.exists():
                self._json({"error": "not found"}, 404)
                return
            self._json({"path": rel, "content": p.read_text(encoding="utf-8")})
            return
        if u.path.startswith(("/media/", "/vendor/")):
            p = (ROOT / "public" / u.path.lstrip("/")).resolve()
            if (ROOT / "public") in p.parents and p.exists():
                ctype = {
                    ".png": "image/png",
                    ".js": "application/javascript; charset=utf-8",
                    ".css": "text/css; charset=utf-8",
                }.get(p.suffix, "application/octet-stream")
                self._send(200, p.read_bytes(), ctype)
                return
        super().do_GET()

    def do_POST(self):
        if urlparse(self.path).path != "/api/save":
            self._json({"error": "not found"}, 404)
            return
        length = int(self.headers.get("Content-Length", "0"))
        try:
            data = json.loads(self.rfile.read(length) or b"{}")
        except json.JSONDecodeError:
            self._json({"error": "bad json"}, 400)
            return
        p = safe_path(data.get("path", ""))
        if not p:
            self._json({"error": "invalid path"}, 400)
            return
        p.write_text(data.get("content", ""), encoding="utf-8")
        self._json({"ok": True, "path": str(p.relative_to(ROOT))})


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    print(f"deck+editor on http://0.0.0.0:{PORT} (edit at /edit)", flush=True)
    server.serve_forever()
