const { WebSocketServer } = require('ws');
const jwt = require('jsonwebtoken');
const { jwt: jwtConfig } = require('../config');

const clients = new Map();

function setup(server) {
  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws, req) => {
    const url = new URL(req.url, 'http://localhost');
    const token = url.searchParams.get('token');
    if (!token) return ws.close();

    let userId;
    try {
      userId = jwt.verify(token, jwtConfig.secret).id;
    } catch {
      return ws.close();
    }

    clients.set(userId, ws);
    console.log(`WS: user ${userId} connected`);

    ws.on('close', () => {
      clients.delete(userId);
      console.log(`WS: user ${userId} disconnected`);
    });
  });

  return {
    sendToUser(userId, data) {
      const ws = clients.get(userId);
      if (ws && ws.readyState === 1) {
        ws.send(JSON.stringify(data));
      }
    },
  };
}

module.exports = setup;
