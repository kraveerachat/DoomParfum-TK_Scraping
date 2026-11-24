import http from 'node:http';
import net from 'node:net';
import { fixture, css, js } from '../tests/fixtures/site.mjs';
// Local named-pipe stop channel: no HTTP shutdown endpoint reachable by websites.
const pipe = process.platform === 'win32' ? '\\\\.\\pipe\\tks-p1a-fixtures-4173' : '/tmp/tks-p1a-fixtures-4173.sock';
if (process.argv.includes('--stop')) {
    const client = net.connect(pipe, () => client.end('stop'));
    client.on('error', () => { console.error('Fixture server not running or stop channel unavailable.'); process.exitCode = 1; });
}
else {
    const server = http.createServer((req, res) => {
        if (req.headers.host !== '127.0.0.1:4173' || req.method !== 'GET') {
            res.writeHead(403);
            res.end('Denied');
            return;
        }
        const url = new URL(req.url, 'http://127.0.0.1:4173');
        const page = url.pathname.startsWith('/fixtures/') ? fixture(url.pathname.slice(10)) : null;
        const body = url.pathname === '/fixture.css' ? css : url.pathname === '/fixture.js' ? js : page;
        res.writeHead(body ? 200 : 404, { 'Content-Type': url.pathname.endsWith('.css') ? 'text/css' : url.pathname.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Content-Security-Policy': "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'", 'X-Content-Type-Options': 'nosniff' });
        res.end(body || 'Not found');
    });
    let stopping = false;
    const stop = () => { if (stopping)
        return; stopping = true; server.close(); control.close(); };
    const control = net.createServer(socket => { socket.on('data', data => { if (data.toString() === 'stop') {
        socket.end();
        stop();
    } }); });
    server.on('error', error => { console.error(error.code); process.exitCode = 1; control.close(); });
    control.on('error', error => { console.error(error.code); server.close(); process.exitCode = 1; });
    server.listen(4173, '127.0.0.1', () => { control.listen(pipe); console.log('Owned fixtures: http://127.0.0.1:4173/fixtures/catalogue'); });
    process.on('SIGINT', stop);
    process.on('SIGTERM', stop);
}
