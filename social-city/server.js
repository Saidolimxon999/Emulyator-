const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const WebSocket = require('ws');

const PORT = Number(process.env.PORT || 10000);
const MAX_PLAYERS = 8;
const MAX_MESSAGE = 8192;
const ROOM = 'fiveplay-public-city';
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',').map(x => x.trim()).filter(Boolean);
const clients = new Map();

const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/healthz') {
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    return res.end(JSON.stringify({ ok: true, room: ROOM, players: clients.size }));
  }
  const file = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const publicRoot = path.resolve(__dirname, 'public');
  const full = path.resolve(publicRoot, file);
  if (full !== publicRoot && !full.startsWith(publicRoot + path.sep)) {
    res.writeHead(403); return res.end('Forbidden');
  }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    const ext = path.extname(full);
    const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml' };
    res.writeHead(200, { 'content-type': types[ext] || 'application/octet-stream', 'cache-control': ext === '.html' ? 'no-store' : 'public, max-age=3600' });
    res.end(data);
  });
});

const wss = new WebSocket.Server({ noServer: true, maxPayload: MAX_MESSAGE });
server.on('upgrade', (req, socket, head) => {
  const origin = req.headers.origin || '';
  if (allowedOrigins.length && origin && !allowedOrigins.includes(origin)) {
    socket.write('HTTP/1.1 403 Forbidden\r\n\r\n'); return socket.destroy();
  }
  if (req.url !== '/ws') { socket.write('HTTP/1.1 404 Not Found\r\n\r\n'); return socket.destroy(); }
  wss.handleUpgrade(req, socket, head, ws => wss.emit('connection', ws, req));
});

function send(ws, payload) {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(payload));
}
function broadcast(payload, except) {
  for (const [ws, user] of clients) if (ws !== except && user.room === ROOM) send(ws, payload);
}
function cleanName(value) {
  return String(value || 'Mehmon').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 18) || 'Mehmon';
}
function publicUser(user) {
  return { id:user.id, name:user.name, x:user.x, z:user.z, rot:user.rot };
}

wss.on('connection', ws => {
  if (clients.size >= MAX_PLAYERS) {
    send(ws, { type:'full', message:'Shahar hozircha to‘la. Keyinroq urinib ko‘ring.' });
    ws.close(1008, 'room full'); return;
  }
  const user = { id:crypto.randomUUID(), name:'Mehmon', x:0, z:0, rot:0, room:ROOM, lastChat:0, chatCount:0 };
  clients.set(ws, user);
  send(ws, { type:'welcome', id:user.id, room:ROOM, players:[...clients.values()].filter(x => x !== user).map(publicUser), maxPlayers:MAX_PLAYERS });
  broadcast({ type:'joined', player:publicUser(user) }, ws);

  ws.on('message', raw => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }
    if (!msg || typeof msg.type !== 'string') return;
    if (msg.type === 'hello') {
      user.name = cleanName(msg.name);
      broadcast({ type:'renamed', player:publicUser(user) });
    } else if (msg.type === 'move') {
      const x = Number(msg.x), z = Number(msg.z), rot = Number(msg.rot);
      if (![x,z,rot].every(Number.isFinite)) return;
      user.x = Math.max(-90, Math.min(90, x));
      user.z = Math.max(-90, Math.min(90, z));
      user.rot = Math.max(-Math.PI*4, Math.min(Math.PI*4, rot));
      broadcast({ type:'moved', player:publicUser(user) }, ws);
    } else if (msg.type === 'chat') {
      const now = Date.now();
      if (now - user.lastChat < 650) return;
      user.lastChat = now;
      const text = String(msg.text || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 180);
      if (!text) return;
      broadcast({ type:'chat', playerId:user.id, name:user.name, text, at:now });
    } else if (msg.type === 'signal') {
      if (typeof msg.to !== 'string' || !msg.signal || typeof msg.signal !== 'object') return;
      for (const [peerWs, peer] of clients) {
        if (peer.id === msg.to) {
          send(peerWs, { type:'signal', from:user.id, signal:msg.signal });
          break;
        }
      }
    }
  });
  ws.on('close', () => {
    clients.delete(ws);
    broadcast({ type:'left', id:user.id });
  });
  ws.on('error', () => {});
});

server.listen(PORT, '0.0.0.0', () => console.log('FivePlay Social City listening on ' + PORT));
