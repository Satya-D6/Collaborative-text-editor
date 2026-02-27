import WebSocket from 'ws'
import http from 'http'
import Y from 'yjs'
import * as awarenessProtocol from 'y-protocols/awareness'
import * as syncProtocol from 'y-protocols/sync'
import * as encoding from 'lib0/encoding'
import * as decoding from 'lib0/decoding'

const PORT = parseInt(process.env.PORT || '1234', 10)

// Room management
const rooms = new Map<string, {
  doc: Y.Doc
  awareness: awarenessProtocol.Awareness
  clients: Set<WebSocket>
}>()

function getOrCreateRoom(roomName: string) {
  if (!rooms.has(roomName)) {
    const doc = new Y.Doc()
    rooms.set(roomName, {
      doc,
      awareness: new awarenessProtocol.Awareness(doc),
      clients: new Set(),
    })
  }
  return rooms.get(roomName)!
}

function broadcastMessage(room: any, message: any, excludeClient?: WebSocket) {
  const payload = JSON.stringify(message)
  room.clients.forEach((client: WebSocket) => {
    if (client !== excludeClient && client.readyState === WebSocket.OPEN) {
      client.send(payload)
    }
  })
}

// Create HTTP server
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('Collaborative Editor WebSocket Server\n')
})

// Create WebSocket server
const wss = new WebSocket.Server({ server })

wss.on('connection', (ws: WebSocket, req: any) => {
  console.log(`[${new Date().toISOString()}] New WebSocket connection from ${req.socket.remoteAddress}`)

  // Extract room name from URL
  const url = new URL(`http://localhost${req.url}`)
  const roomName = url.searchParams.get('room') || 'default'

  const room = getOrCreateRoom(roomName)
  room.clients.add(ws)

  console.log(`Client joined room: ${roomName} (${room.clients.size} clients)`)

  // Send initial sync state
  const encoder = encoding.createEncoder()
  syncProtocol.writeSyncStep1(encoder, room.doc)
  ws.send(Buffer.from(encoding.toUint8Array(encoder)))

  ws.on('message', (message: ArrayBufferLike | string) => {
    try {
      let data: Uint8Array
      if (typeof message === 'string') {
        // Try parsing as JSON first (for awareness and custom messages)
        const json = JSON.parse(message)
        
        if (json.type === 'sync') {
          data = new Uint8Array(json.state)
        } else if (json.type === 'awareness') {
          const awarenessData = new Uint8Array(json.state)
          awarenessProtocol.applyAwarenessUpdate(
            room.awareness,
            awarenessData,
            'remote'
          )
          // Broadcast awareness to all other clients
          broadcastMessage(room, json, ws)
          return
        } else {
          // Custom message (join, leave, etc)
          broadcastMessage(room, json, ws)
          return
        }
      } else {
        data = new Uint8Array(message)
      }

      // Process sync protocol message
      const decoder = decoding.createDecoder(data)
      const encoder = encoding.createEncoder()

      let syncMessageProcessed = false
      while (decoder.pos < decoder.uint8Array.length) {
        syncProtocol.readSyncMessage(decoder, encoder, room.doc, ws)
        syncMessageProcessed = true
      }

      if (syncMessageProcessed && encoding.length(encoder) > 1) {
        ws.send(Buffer.from(encoding.toUint8Array(encoder)))
      }

      // Broadcast document update to all other clients
      if (syncMessageProcessed) {
        const updateEncoder = encoding.createEncoder()
        const stateVector = Y.encodeStateVector(room.doc)
        syncProtocol.writeUpdate(updateEncoder, Y.encodeStateAsUpdate(room.doc, stateVector))
        
        const updateMessage = {
          type: 'sync',
          state: Array.from(encoding.toUint8Array(updateEncoder)),
        }
        broadcastMessage(room, updateMessage, ws)
      }
    } catch (error) {
      console.error('Error processing message:', error)
    }
  })

  ws.on('close', () => {
    room.clients.delete(ws)
    console.log(`Client left room: ${roomName} (${room.clients.size} clients)`)

    // Clean up empty rooms
    if (room.clients.size === 0) {
      rooms.delete(roomName)
    }
  })

  ws.on('error', (error) => {
    console.error('WebSocket error:', error)
  })
})

server.listen(PORT, () => {
  console.log(`\n🚀 Collaborative Editor Server`)
  console.log(`📡 WebSocket server listening on ws://localhost:${PORT}`)
  console.log(`\nConnecting to a room:\n`)
  console.log(`  ws://localhost:${PORT}?room=collaborative-editor-room\n`)
})

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\nShutting down gracefully...')
  wss.close(() => {
    console.log('WebSocket server closed')
    server.close(() => {
      console.log('HTTP server closed')
      process.exit(0)
    })
  })
})
