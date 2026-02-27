import React, { useRef, useState, useEffect } from 'react'
import Y from 'yjs'

interface CollaborativeEditorProps {
  ydoc: Y.Doc
  localUserId: string
  localUserName: string
  localUserColor: string
  onUpdate?: (content: string) => void
  onCharacterCountChange?: (count: number) => void
  onWordCountChange?: (count: number) => void
}

export const CollaborativeEditor = React.forwardRef<any, CollaborativeEditorProps>(
  (
    {
      ydoc,
      localUserName,
      localUserColor,
      onUpdate,
      onCharacterCountChange,
      onWordCountChange,
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const [content, setContent] = useState<string>('')

    useEffect(() => {
      // Initialize from ytext
      const ytext = ydoc.getText('shared-text')
      setContent(ytext.toString())

      // Listen for changes
      const updateHandler = () => {
        const text = ytext.toString()
        setContent(text)
        
        const chars = text.length
        const words = text.trim().split(/\s+/).filter(w => w.length > 0).length
        
        onUpdate?.(text)
        onCharacterCountChange?.(chars)
        onWordCountChange?.(words)
      }

      ytext.observe(updateHandler)
      return () => {
        ytext.unobserve(updateHandler)
      }
    }, [ydoc, onUpdate, onCharacterCountChange, onWordCountChange])

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newContent = e.target.value
      setContent(newContent)
      
      const ytext = ydoc.getText('shared-text')
      const transaction = ydoc.transact(() => {
        ytext.delete(0, ytext.length)
        ytext.insert(0, newContent)
      })
      
      const chars = newContent.length
      const words = newContent.trim().split(/\s+/).filter(w => w.length > 0).length
      
      onCharacterCountChange?.(chars)
      onWordCountChange?.(words)
    }

    return (
      <div
        ref={containerRef}
        className="h-full overflow-auto bg-white"
        role="region"
        aria-label="Document editor"
      >
        <textarea
          value={content}
          onChange={handleChange}
          placeholder="Start typing..."
          className="w-full h-full p-8 font-mono text-base resize-none focus:outline-none border-none"
        />
      </div>
    )
  }
)

CollaborativeEditor.displayName = 'CollaborativeEditor'
