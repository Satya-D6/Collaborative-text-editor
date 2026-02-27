import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'
import Y from 'yjs'

export interface RemoteUser {
  id: string
  name: string
  color: string
  isTyping: boolean
  lastSeen: number
}

export interface EditorState {
  // Document state
  ydoc: Y.Doc
  ytext: Y.Text
  
  // User state
  localUserId: string
  localUserName: string
  localUserColor: string
  remoteUsers: Map<string, RemoteUser>
  
  // Connection state
  isConnected: boolean
  connectionError: string | null
  
  // Editing state
  canUndo: boolean
  canRedo: boolean
  wordCount: number
  characterCount: number
  
  // Methods
  initializeDocument: (doc: Y.Doc) => void
  setLocalUser: (id: string, name: string, color: string) => void
  addRemoteUser: (user: RemoteUser) => void
  removeRemoteUser: (userId: string) => void
  updateRemoteUser: (userId: string, updates: Partial<RemoteUser>) => void
  setConnected: (connected: boolean, error?: string | null) => void
  setUndoRedo: (canUndo: boolean, canRedo: boolean) => void
  setWordCount: (count: number) => void
  setCharacterCount: (count: number) => void
  saveToLocalStorage: () => void
  loadFromLocalStorage: () => void
}

const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA15E']

const getRandomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)]

const getRandomUserId = () => `user_${Math.random().toString(36).substr(2, 9)}`

export const useEditorStore = create<EditorState>()(
  subscribeWithSelector((set, get) => {
    // Try to load document from localStorage
    let initialDoc = new Y.Doc()
    const savedDoc = localStorage.getItem('collaborative-editor-doc')
    if (savedDoc) {
      try {
        const data = JSON.parse(savedDoc)
        initialDoc = new Y.Doc()
        Y.applyUpdate(initialDoc, new Uint8Array(data))
      } catch (e) {
        console.warn('Failed to load saved document:', e)
        initialDoc = new Y.Doc()
      }
    }

    const ytext = initialDoc.getText('shared-text')

    return {
      ydoc: initialDoc,
      ytext,
      localUserId: getRandomUserId(),
      localUserName: `User ${Math.floor(Math.random() * 1000)}`,
      localUserColor: getRandomColor(),
      remoteUsers: new Map(),
      isConnected: false,
      connectionError: null,
      canUndo: false,
      canRedo: false,
      wordCount: 0,
      characterCount: 0,

      initializeDocument: (doc) => {
        set({
          ydoc: doc,
          ytext: doc.getText('shared-text'),
        })
      },

      setLocalUser: (id, name, color) => {
        set({
          localUserId: id,
          localUserName: name,
          localUserColor: color,
        })
      },

      addRemoteUser: (user) => {
        set((state) => {
          const newMap = new Map(state.remoteUsers)
          newMap.set(user.id, user)
          return { remoteUsers: newMap }
        })
      },

      removeRemoteUser: (userId) => {
        set((state) => {
          const newMap = new Map(state.remoteUsers)
          newMap.delete(userId)
          return { remoteUsers: newMap }
        })
      },

      updateRemoteUser: (userId, updates) => {
        set((state) => {
          const existingUser = state.remoteUsers.get(userId)
          if (!existingUser) return state
          
          const newMap = new Map(state.remoteUsers)
          newMap.set(userId, { ...existingUser, ...updates })
          return { remoteUsers: newMap }
        })
      },

      setConnected: (connected, error = null) => {
        set({
          isConnected: connected,
          connectionError: error,
        })
      },

      setUndoRedo: (canUndo, canRedo) => {
        set({
          canUndo,
          canRedo,
        })
      },

      setWordCount: (count) => {
        set({ wordCount: count })
      },

      setCharacterCount: (count) => {
        set({ characterCount: count })
      },

      saveToLocalStorage: () => {
        const { ydoc } = get()
        try {
          const update = Y.encodeStateAsUpdate(ydoc)
          const data = Array.from(update)
          localStorage.setItem('collaborative-editor-doc', JSON.stringify(data))
        } catch (e) {
          console.error('Failed to save document:', e)
        }
      },

      loadFromLocalStorage: () => {
        const savedDoc = localStorage.getItem('collaborative-editor-doc')
        if (savedDoc) {
          try {
            const data = JSON.parse(savedDoc)
            const newDoc = new Y.Doc()
            Y.applyUpdate(newDoc, new Uint8Array(data))
            set({
              ydoc: newDoc,
              ytext: newDoc.getText('shared-text'),
            })
          } catch (e) {
            console.warn('Failed to load saved document:', e)
          }
        }
      },
    }
  }),
)
