import Y from 'yjs'
import * as awarenessProtocol from 'y-protocols/awareness'
import * as syncProtocol from 'y-protocols/sync'
import * as encoding from 'lib0/encoding'
import * as decoding from 'lib0/decoding'

interface UserAwareness {
  user: {
    name: string
    color: string
    id: string
  }
  cursor?: {
    anchor: number
    head: number
  }
  isTyping?: boolean
}

interface SyncMessage {
  type: 'sync'
  step: number
  state: Uint8Array
}

interface AwarenessMessage {
  type: 'awareness'
  clock: number
  state: Uint8Array
}

type Message = SyncMessage | AwarenessMessage | { type: 'join'; user: UserAwareness } | { type: 'leave'; userId: string }

export class CollaborativeProvider {
  private ydoc: Y.Doc
  private awareness: awarenessProtocol.Awareness
  private ws: WebSocket | null = null
  private syncStep = 0
  private onStatusChange: (status: 'connected' | 'disconnected' | 'error') => void
  private onRemoteUpdate: (message: any) => void
  private reconnectTimeout: NodeJS.Timeout | null = null
  private messageQueue: Message[] = []
  private isInitialized = false

  constructor(
    ydoc: Y.Doc,
    wsUrl: string,
    userAwareness: UserAwareness,
    onStatusChange: (status: 'connected' | 'disconnected' | 'error') => void,
    onRemoteUpdate: (message: any) => void,
  ) {
    this.ydoc = ydoc
    this.awareness = new awarenessProtocol.Awareness(ydoc)
    this.onStatusChange = onStatusChange
    this.onRemoteUpdate = onRemoteUpdate

    // Set local awareness
    this.awareness.setLocalState({
      user: userAwareness,
    })

    // Listen for awareness changes
    this.awareness.on('change', () => {
      this.broadcastAwareness()
    })

    // Listen for document updates
    this.ydoc.on('update', (update: Uint8Array) => {
      this.broadcastUpdate(update)
    })

    // Connect to WebSocket
    this.connect(wsUrl)
  }

  private connect(wsUrl: string) {
    try {
      this.ws = new WebSocket(wsUrl)
      
      this.ws.onopen = () => {
        console.log('WebSocket connected')
        this.onStatusChange('connected')
        this.isInitialized = true
        this.processMessageQueue()
      }

      this.ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data)
          this.handleMessage(message)
        } catch (e) {
          console.error('Failed to parse message:', e)
        }
      }

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error)
        this.onStatusChange('error')
      }

      this.ws.onclose = () => {
        console.log('WebSocket disconnected')
        this.onStatusChange('disconnected')
        this.scheduleReconnect(wsUrl)
      }
    } catch (e) {
      console.error('Failed to connect:', e)
      this.onStatusChange('error')
      this.scheduleReconnect(wsUrl)
    }
  }

  private scheduleReconnect(wsUrl: string) {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout)
    }
    this.reconnectTimeout = setTimeout(() => {
      this.connect(wsUrl)
    }, 3000)
  }

  private handleMessage(message: Message) {
    if (message.type === 'sync') {
      try {
        Y.applyUpdate(this.ydoc, message.state)
      } catch (e) {
        console.error('Failed to apply update:', e)
      }
    } else if (message.type === 'awareness') {
      try {
        awarenessProtocol.applyAwarenessUpdate(
          this.awareness,
          message.state,
          'remote',
        )
      } catch (e) {
        console.error('Failed to apply awareness update:', e)
      }
    } else if (message.type === 'join' || message.type === 'leave') {
      this.onRemoteUpdate(message)
    }
  }

  private broadcastUpdate(update: Uint8Array) {
    const message: SyncMessage = {
      type: 'sync',
      step: ++this.syncStep,
      state: update,
    }
    this.send(message)
  }

  private broadcastAwareness() {
    const state = awarenessProtocol.encodeAwarenessUpdate(
      this.awareness,
      Array.from(this.awareness.getStates().keys()),
    )
    const message: AwarenessMessage = {
      type: 'awareness',
      clock: this.awareness.clock,
      state,
    }
    this.send(message)
  }

  private send(message: Message) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message))
    } else {
      // Queue message if not connected
      this.messageQueue.push(message)
    }
  }

  private processMessageQueue() {
    while (this.messageQueue.length > 0 && this.ws && this.ws.readyState === WebSocket.OPEN) {
      const message = this.messageQueue.shift()
      if (message) {
        this.ws.send(JSON.stringify(message))
      }
    }
  }

  updateLocalState(state: Partial<UserAwareness>) {
    const current = this.awareness.getLocalState() || {}
    this.awareness.setLocalState({
      ...current,
      ...state,
    })
  }

  destroy() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout)
    }
    if (this.ws) {
      this.ws.close()
    }
    this.awareness.destroy()
  }

  getRemoteUsers(): Map<number, UserAwareness> {
    const users = new Map()
    this.awareness.getStates().forEach((state, clientId) => {
      if (clientId !== this.awareness.clientID && state) {
        users.set(clientId, state)
      }
    })
    return users
  }

  getDocState(): Uint8Array {
    return Y.encodeStateAsUpdate(this.ydoc)
  }
}
