import WebSocket from 'ws';
import http from 'http';
import * as Y from 'yjs';

const PORT = parseInt(process.env.PORT || '1234', 10);

// Room management
const rooms = new Map();

function getOrCreateRoom(roomName) {
  if (!rooms.has(roomName)) {
    const doc = new Y.Doc();
    rooms.set(roomName, {
      doc,
      clients: new Set(),
      updates: [],
    });
  }
  return rooms.get(roomName);
}

function broadcastMessage(room, message, excludeClient) {
  const payload = JSON.stringify(message);
  room.clients.forEach((client) => {
    if (client !== excludeClient && client.readyState === WebSocket.OPEN) {
      client.send(payload);
    }
  });
}

// Create HTTP server
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Collaborative Editor WebSocket Server\n');
});

// Create WebSocket server
const wss = new WebSocket.Server({ server });

wss.on('connection', (ws, req) => {
  console.log(`[${new Date().toISOString()}] New WebSocket connection from ${req.socket.remoteAddress}`);

  // Extract room name from URL
  const url = new URL(`http://localhost${req.url}`);
  const roomName = url.searchParams.get('room') || 'default';

  const room = getOrCreateRoom(roomName);
  room.clients.add(ws);

  console.log(`Client joined room: ${roomName} (${room.clients.size} clients)`);

  // Send initial state
  const state = Y.encodeStateAsUpdate(room.doc);
  ws.send(
    JSON.stringify({
      type: 'sync',
      state: Array.from(state),
    })
  );

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);

      if (data.type === 'sync') {
        // Apply update to document
        try {
          Y.applyUpdate(room.doc, new Uint8Array(data.state));
        } catch (e) {
          console.error('Failed to apply update:', e);
        }

        // Broadcast to other clients
        broadcastMessage(room, data, ws);
      } else if (data.type === 'awareness') {
        // Just broadcast awareness updates
        broadcastMessage(room, data, ws);
      } else {
        // Custom message (join, leave, etc)
        broadcastMessage(room, data, ws);
      }
    } catch (error) {
      console.error('Error processing message:', error);
    }
  });

  ws.on('close', () => {
    room.clients.delete(ws);
    console.log(`Client left room: ${roomName} (${room.clients.size} clients)`);

    // Clean up empty rooms
    if (room.clients.size === 0) {
      rooms.delete(roomName);
    }
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 Collaborative Editor Server`);
  console.log(`📡 WebSocket server listening on ws://localhost:${PORT}`);
  console.log(`\nConnecting to a room:\n`);
  console.log(`  ws://localhost:${PORT}?room=collaborative-editor-room\n`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\nShutting down gracefully...');
  wss.close(() => {
    console.log('WebSocket server closed');
    server.close(() => {
      console.log('HTTP server closed');
      process.exit(0);
    });
  });
});
