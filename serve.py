#!/usr/bin/env python3
"""Local server for the anchor site:  python -I serve.py  then open http://localhost:5190

Unlike `python -m http.server`, this one supports byte-range requests (needed to seek
in videos, and iPhone Safari won't play video without them) and serves requests in
parallel, so a video download never stalls the rest of the page. Same as GitHub Pages."""
import http.server, os, re, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5190
HOST = sys.argv[2] if len(sys.argv) > 2 else "127.0.0.1"
ROOT = os.path.dirname(os.path.abspath(__file__))


class RangeHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=ROOT, **k)

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_head(self):
        self._left = None
        rng = self.headers.get("Range")
        path = self.translate_path(self.path)
        m = re.fullmatch(r"bytes=(\d*)-(\d*)", (rng or "").strip())
        if not m or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        a, b = m.groups()
        if a == "":
            start, end = max(0, size - int(b or 0)), size - 1
        else:
            start, end = int(a), min(int(b) if b else size - 1, size - 1)
        if start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.end_headers()
            return None
        f = open(path, "rb")
        f.seek(start)
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(end - start + 1))
        self.end_headers()
        self._left = end - start + 1
        return f

    def copyfile(self, src, dst):
        try:
            if self._left is None:
                return super().copyfile(src, dst)
            while self._left > 0:
                buf = src.read(min(256 * 1024, self._left))
                if not buf:
                    break
                dst.write(buf)
                self._left -= len(buf)
        except (ConnectionResetError, BrokenPipeError, ConnectionAbortedError):
            pass  # the browser cancelled a video range request: normal

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    with http.server.ThreadingHTTPServer((HOST, PORT), RangeHandler) as httpd:
        print(f"Anchor site on http://{'localhost' if HOST == '127.0.0.1' else HOST}:{PORT}  (Ctrl+C to stop)", flush=True)
        httpd.serve_forever()
