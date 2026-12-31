#!/usr/bin/env python3
"""撃語 LAN対戦サーバー。追加の道具は不要(標準のPython 3だけで動きます)。"""
import http.server, json, os, queue, re, socket, sys, threading, urllib.parse, webbrowser
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'docs')
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mp3': 'audio/mpeg'}
lock, players = threading.Lock(), {}   # id -> {q, who, col, mate, side}
MAX_PLAYERS = 40

def addresses():
    out = []
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.connect(('192.0.2.1', 9)); out.append(s.getsockname()[0]); s.close()
    except OSError: pass
    return ['http://%s:%d' % (a, PORT) for a in out if not a.startswith('127.')] or ['http://localhost:%d' % PORT]

def put(p, o): p['q'].put(json.dumps(o, ensure_ascii=False))

def leave(pid):
    with lock:
        p = players.pop(pid, None)
        if p and p['mate'] in players:
            m = players.pop(p['mate']); put(m, {'t': 'bye'}); m['q'].put(None)

class H(http.server.BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def log_message(self, *a): pass
    def reply(self, code, body=b'', kind='application/json; charset=utf-8'):
        self.send_response(code); self.send_header('Content-Type', kind); self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store'); self.send_header('X-Content-Type-Options', 'nosniff'); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        u = urllib.parse.urlsplit(self.path); q = urllib.parse.parse_qs(u.query)
        if u.path == '/lan/ping': return self.reply(200, json.dumps({'lan': True, 'url': addresses()}).encode())
        if u.path == '/lan/events': return self.events(q)
        name = u.path.lstrip('/') or 'index.html'
        if not re.fullmatch(r'[a-z0-9_]+\.(html|js|mp3)', name): return self.reply(404)
        f = os.path.join(ROOT, name)
        if not os.path.isfile(f): return self.reply(404)
        with open(f, 'rb') as h: self.reply(200, h.read(), TYPES[os.path.splitext(name)[1]])
    def events(self, q):
        pid, who, col = (q.get(k, [''])[0] for k in ('id', 'who', 'col'))
        if not re.fullmatch(r'[a-z0-9]{8,40}', pid) or not re.fullmatch(r'[a-z]{2,12}', who) or not re.fullmatch(r'[0-3]', col): return self.reply(400)
        me = {'q': queue.Queue(), 'who': who, 'col': int(col), 'mate': None, 'side': 0}
        with lock:
            if pid in players: return self.reply(409)
            full = len(players) >= MAX_PLAYERS
            if not full:
                wait = next((k for k, p in players.items() if p['mate'] is None), None)
                players[pid] = me
                if wait:
                    o = players[wait]; me['mate'], o['mate'], me['side'] = wait, pid, 1
                    put(o, {'t': 'go', 'me': 0, 'foe': {'who': who, 'col': int(col)}}); put(me, {'t': 'go', 'me': 1, 'foe': {'who': o['who'], 'col': o['col']}})
        self.send_response(200); self.send_header('Content-Type', 'text/event-stream; charset=utf-8'); self.send_header('Cache-Control', 'no-store'); self.send_header('Connection', 'close'); self.end_headers(); self.close_connection = True
        try:
            if full: self.wfile.write(b'data: {"t":"full"}\n\n'); return
            while True:
                try: m = me['q'].get(timeout=3)
                except queue.Empty: self.wfile.write(b': .\n\n'); self.wfile.flush(); continue
                if m is None: return
                self.wfile.write(('data: ' + m + '\n\n').encode()); self.wfile.flush()
        except OSError: pass
        finally: leave(pid)
    def do_POST(self):
        u = urllib.parse.urlsplit(self.path); pid = urllib.parse.parse_qs(u.query).get('id', [''])[0]
        try: n = int(self.headers.get('Content-Length', 0))
        except ValueError: n = -1
        if u.path != '/lan/send' or not 0 < n <= 8000: self.close_connection = True; return self.reply(400)
        try: m = json.loads(self.rfile.read(n))
        except ValueError: return self.reply(400)
        with lock:
            p = players.get(pid); o = players.get(p['mate']) if p else None
            if not o or not isinstance(m, dict) or m.get('t') not in ('q', 'a', 'to', 'sup', 're') or (m['t'] in ('q', 'to') and p['side']): return self.reply(400)
            m['from'] = p['side']; put(p, m); put(o, m)   # 両者に同じ順番で届ける
        self.reply(200, b'{}')

if __name__ == '__main__':
    s = http.server.ThreadingHTTPServer(('', PORT), H); s.daemon_threads = True
    print('\n  撃語 LAN対戦サーバーを起動しました\n\n  このMac     : http://localhost:%d\n  もう1台から : %s\n\n  終わるときは、この画面で control + C を押してください。\n' % (PORT, '  '.join(addresses())))
    threading.Timer(.6, lambda: webbrowser.open('http://localhost:%d' % PORT)).start()
    try: s.serve_forever()
    except KeyboardInterrupt: print('  終了しました。')
