#!/usr/bin/env python3
"""Local preview of ./dist: python3 serve.py [port]. Threaded with a deep accept queue,
since the microsites request dozens of files at once (the stdlib default drops some)."""
import functools, http.server, sys
from pathlib import Path

class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 256
    daemon_threads = True

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

handler = functools.partial(NoCache, directory=str(Path(__file__).parent / "dist"))
print(f"serving dist/ on http://127.0.0.1:{port}/", flush=True)
Server(("127.0.0.1", port), handler).serve_forever()
