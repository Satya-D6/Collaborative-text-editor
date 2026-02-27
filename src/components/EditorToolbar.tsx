import React from 'react'
import {
  Bold,
  Italic,
  Underline,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Undo2,
  Redo2,
  Strikethrough,
} from 'lucide-react'
import clsx from 'clsx'

interface ToolbarProps {
  editor: any
  canUndo: boolean
  canRedo: boolean
  onUndo?: () => void
  onRedo?: () => void
}

export const EditorToolbar: React.FC<ToolbarProps> = ({
  editor,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}) => {
  if (!editor) {
    return null
  }

  const toggleBold = () => editor.chain().focus().toggleBold().run()
  const toggleItalic = () => editor.chain().focus().toggleItalic().run()
  const toggleUnderline = () => editor.chain().focus().toggleUnderline().run()
  const toggleStrike = () => editor.chain().focus().toggleStrike().run()
  const toggleHeading1 = () => editor.chain().focus().toggleHeading({ level: 1 }).run()
  const toggleHeading2 = () => editor.chain().focus().toggleHeading({ level: 2 }).run()
  const toggleBulletList = () => editor.chain().focus().toggleBulletList().run()
  const toggleOrderedList = () => editor.chain().focus().toggleOrderedList().run()

  const ToolButton: React.FC<{
    onClick: () => void
    isActive: boolean
    disabled?: boolean
    icon: React.ReactNode
    label: string
    shortcut?: string
  }> = ({ onClick, isActive, disabled = false, icon, label, shortcut }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'toolbar-button',
        isActive && 'active',
        disabled && 'opacity-50 cursor-not-allowed',
      )}
      title={shortcut ? `${label} (${shortcut})` : label}
      aria-pressed={isActive}
      aria-label={label}
    >
      {icon}
    </button>
  )

  return (
    <div
      className="editor-toolbar flex flex-wrap gap-1"
      role="toolbar"
      aria-label="Text formatting toolbar"
    >
      {/* Undo/Redo */}
      <div className="flex gap-1">
        <ToolButton
          onClick={onUndo || (() => editor.chain().focus().undo().run())}
          isActive={false}
          disabled={!canUndo}
          icon={<Undo2 size={20} />}
          label="Undo"
          shortcut="Ctrl+Z"
        />
        <ToolButton
          onClick={onRedo || (() => editor.chain().focus().redo().run())}
          isActive={false}
          disabled={!canRedo}
          icon={<Redo2 size={20} />}
          label="Redo"
          shortcut="Ctrl+Y"
        />
      </div>

      <div className="toolbar-separator" />

      {/* Text formatting */}
      <div className="flex gap-1">
        <ToolButton
          onClick={toggleBold}
          isActive={editor.isActive('bold')}
          icon={<Bold size={20} />}
          label="Bold"
          shortcut="Ctrl+B"
        />
        <ToolButton
          onClick={toggleItalic}
          isActive={editor.isActive('italic')}
          icon={<Italic size={20} />}
          label="Italic"
          shortcut="Ctrl+I"
        />
        <ToolButton
          onClick={toggleUnderline}
          isActive={editor.isActive('underline')}
          icon={<Underline size={20} />}
          label="Underline"
          shortcut="Ctrl+U"
        />
        <ToolButton
          onClick={toggleStrike}
          isActive={editor.isActive('strike')}
          icon={<Strikethrough size={20} />}
          label="Strikethrough"
          shortcut="Ctrl+Shift+X"
        />
      </div>

      <div className="toolbar-separator" />

      {/* Headings */}
      <div className="flex gap-1">
        <ToolButton
          onClick={toggleHeading1}
          isActive={editor.isActive('heading', { level: 1 })}
          icon={<Heading1 size={20} />}
          label="Heading 1"
          shortcut="Ctrl+Alt+1"
        />
        <ToolButton
          onClick={toggleHeading2}
          isActive={editor.isActive('heading', { level: 2 })}
          icon={<Heading2 size={20} />}
          label="Heading 2"
          shortcut="Ctrl+Alt+2"
        />
      </div>

      <div className="toolbar-separator" />

      {/* Lists */}
      <div className="flex gap-1">
        <ToolButton
          onClick={toggleBulletList}
          isActive={editor.isActive('bulletList')}
          icon={<List size={20} />}
          label="Bullet list"
          shortcut="Ctrl+Shift+8"
        />
        <ToolButton
          onClick={toggleOrderedList}
          isActive={editor.isActive('orderedList')}
          icon={<ListOrdered size={20} />}
          label="Ordered list"
          shortcut="Ctrl+Shift+7"
        />
      </div>
    </div>
  )
}
