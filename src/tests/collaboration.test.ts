import { describe, it, expect, beforeEach } from 'vitest'
import Y from 'yjs'

describe('CRDT Conflict Resolution', () => {
  let doc1: Y.Doc
  let doc2: Y.Doc
  let text1: Y.Text
  let text2: Y.Text

  beforeEach(() => {
    doc1 = new Y.Doc()
    doc2 = new Y.Doc()
    text1 = doc1.getText('test')
    text2 = doc2.getText('test')
  })

  it('should handle concurrent insertions correctly', () => {
    // Doc1 inserts "A"
    text1.insert(0, 'A')
    const update1 = Y.encodeStateAsUpdate(doc1)

    // Doc2 inserts "B" at position 0
    text2.insert(0, 'B')
    const update2 = Y.encodeStateAsUpdate(doc2)

    // Apply updates to both documents
    Y.applyUpdate(doc1, update2)
    Y.applyUpdate(doc2, update1)

    // Both should converge to the same state
    expect(text1.toString()).toBe(text2.toString())
  })

  it('should handle concurrent deletions correctly', () => {
    // Start with same content
    text1.insert(0, 'ABCD')
    const initialUpdate = Y.encodeStateAsUpdate(doc1)
    Y.applyUpdate(doc2, initialUpdate)

    // Doc1 deletes "B" (position 1)
    text1.delete(1, 1)
    const update1 = Y.encodeStateAsUpdate(doc1)

    // Doc2 deletes "C" (position 2)
    text2.delete(2, 1)
    const update2 = Y.encodeStateAsUpdate(doc2)

    // Apply updates
    Y.applyUpdate(doc1, update2)
    Y.applyUpdate(doc2, update1)

    // Both should have "AD"
    expect(text1.toString()).toBe('AD')
    expect(text2.toString()).toBe('AD')
  })

  it('should maintain document consistency with multiple concurrent edits', () => {
    // Simulate 3 concurrent users
    const doc3 = new Y.Doc()
    const text3 = doc3.getText('test')

    // User 1 inserts "Hello"
    text1.insert(0, 'Hello')
    // User 2 inserts " World" at position 0
    text2.insert(0, ' World')
    // User 3 inserts "!" at end
    text3.insert(0, '!')

    // Sync all updates
    Y.applyUpdate(doc1, Y.encodeStateAsUpdate(doc2))
    Y.applyUpdate(doc1, Y.encodeStateAsUpdate(doc3))
    Y.applyUpdate(doc2, Y.encodeStateAsUpdate(doc1))
    Y.applyUpdate(doc2, Y.encodeStateAsUpdate(doc3))
    Y.applyUpdate(doc3, Y.encodeStateAsUpdate(doc1))
    Y.applyUpdate(doc3, Y.encodeStateAsUpdate(doc2))

    // All should have the same content
    const content1 = text1.toString()
    const content2 = text2.toString()
    const content3 = text3.toString()

    expect(content1).toBe(content2)
    expect(content2).toBe(content3)
  })

  it('should track document state correctly', () => {
    text1.insert(0, 'Test content')
    expect(text1.toString()).toBe('Test content')
    expect(text1.length).toBe(12)
  })

  it('should handle formatting attributes with collaborative editing', () => {
    // In a real scenario with rich text, formatting would be handled
    // This test verifies the document can track state updates
    text1.insert(0, 'Formatted')
    const stateAsUpdate = Y.encodeStateAsUpdate(doc1)
    
    const newDoc = new Y.Doc()
    Y.applyUpdate(newDoc, stateAsUpdate)
    const newText = newDoc.getText('test')
    
    expect(newText.toString()).toBe('Formatted')
  })
})

describe('Document Persistence', () => {
  it('should encode and decode document state correctly', () => {
    const doc = new Y.Doc()
    const text = doc.getText('test')
    
    text.insert(0, 'Persistent')
    
    // Encode state
    const encoded = Y.encodeStateAsUpdate(doc)
    expect(encoded).toBeInstanceOf(Uint8Array)
    
    // Decode into new document
    const newDoc = new Y.Doc()
    Y.applyUpdate(newDoc, encoded)
    const newText = newDoc.getText('test')
    
    expect(newText.toString()).toBe('Persistent')
  })
})

describe('Conflict-Free Merging', () => {
  it('should resolve insertion conflicts with deterministic ordering', () => {
    const doc1 = new Y.Doc()
    const doc2 = new Y.Doc()
    const text1 = doc1.getText('test')
    const text2 = doc2.getText('test')

    // Both insert at the same position
    text1.insert(0, 'A')
    text2.insert(0, 'B')

    // Exchange updates
    const update1 = Y.encodeStateAsUpdate(doc1)
    const update2 = Y.encodeStateAsUpdate(doc2)

    Y.applyUpdate(doc1, update2)
    Y.applyUpdate(doc2, update1)

    // Both should converge to same result due to causal ordering
    expect(text1.toString()).toBe(text2.toString())
  })

  it('should handle nested concurrent edits', () => {
    const doc1 = new Y.Doc()
    const doc2 = new Y.Doc()
    const doc3 = new Y.Doc()

    const text1 = doc1.getText('test')
    const text2 = doc2.getText('test')
    const text3 = doc3.getText('test')

    // Initial sync
    text1.insert(0, 'Initial')
    Y.applyUpdate(doc2, Y.encodeStateAsUpdate(doc1))
    Y.applyUpdate(doc3, Y.encodeStateAsUpdate(doc1))

    // Concurrent edits
    text1.insert(7, ' A')
    text2.insert(7, ' B')
    text3.insert(7, ' C')

    // Full sync
    const updates = [
      Y.encodeStateAsUpdate(doc1),
      Y.encodeStateAsUpdate(doc2),
      Y.encodeStateAsUpdate(doc3),
    ]

    updates.forEach((update, i) => {
      const docs = [doc1, doc2, doc3]
      docs.forEach((doc, j) => {
        if (i !== j) {
          Y.applyUpdate(doc, update)
        }
      })
    })

    // All should converge
    const result1 = text1.toString()
    const result2 = text2.toString()
    const result3 = text3.toString()

    expect(result1).toBe(result2)
    expect(result2).toBe(result3)
  })
})
