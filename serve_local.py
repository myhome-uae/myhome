"""Windows/local LAN HTTPS server. Provide a trusted certificate and key externally."""
import argparse, ssl, http.server, pathlib, os
p=argparse.ArgumentParser();p.add_argument('--cert');p.add_argument('--key');p.add_argument('--port',type=int,default=8000);a=p.parse_args();os.chdir(pathlib.Path(__file__).parent)
if bool(a.cert)!=bool(a.key):p.error('Provide both certificate and key')
s=http.server.ThreadingHTTPServer(('0.0.0.0' if a.cert else '127.0.0.1',a.port),http.server.SimpleHTTPRequestHandler)
if a.cert:
 c=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER);c.load_cert_chain(a.cert,a.key);s.socket=c.wrap_socket(s.socket,server_side=True)
print('Serving locally on port',a.port);s.serve_forever()
