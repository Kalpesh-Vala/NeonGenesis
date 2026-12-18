import { WebSocketServer } from 'ws';
import { staticServer } from './server/static.js';
import { Rooms } from './server/rooms.js';
import { HZ } from './src/arena.js';
const port = Number(process.env.PORT || 3002);
const server = staticServer(),
  rooms = new Rooms(process.env.NEON_DB || 'profiles.sqlite');
const wss = new WebSocketServer({
  server,
  path: '/arena',
  maxPayload: 2048,
  perMessageDeflate: false
});
wss.on('connection', (socket, request) => {
  if (wss.clients.size > 128) {
    socket.close(1013);
    return;
  }
  socket.alive = true;
  socket.on('pong', () => socket.alive = true);
  const client = rooms.connect(socket);
  const timeout = setTimeout(() => {
    if (!client.id) socket.terminate();
  }, 8000);
  socket.on('close', () => clearTimeout(timeout));
});
setInterval(() => {
  for (const s of wss.clients) {
    if (!s.alive) s.terminate();else {
      s.alive = false;
      s.ping();
    }
  }
}, 15000);
setInterval(() => rooms.step(), 1000 / HZ);
server.listen(port, () => console.log('Neon Genesis Online • http://localhost:' + port));
