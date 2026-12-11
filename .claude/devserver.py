# 本機預覽用的小伺服器：和 `python3 -m http.server` 一樣，
# 但每個檔案都加上「不要快取」，手機重新整理一定拿到最新版。
import http.server
import socketserver
import sys


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache, must-revalidate")
        super().end_headers()


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8123
with Server(("", port), NoCacheHandler) as httpd:
    print(f"Serving on port {port} (no-cache)")
    httpd.serve_forever()
