import React from 'react'
import { UserMinus, Users } from 'lucide-react'
import clsx from 'clsx'

interface RemoteUser {
  id: string
  name: string
  color: string
  isTyping: boolean
  lastSeen: number
}

interface UserPresenceProps {
  localUserId: string
  localUserName: string
  localUserColor: string
  remoteUsers: Map<string, RemoteUser>
}

export const UserPresence: React.FC<UserPresenceProps> = ({
  localUserId,
  localUserName,
  localUserColor,
  remoteUsers,
}) => {
  const allUsers = [
    { id: localUserId, name: localUserName, color: localUserColor, isTyping: false, isLocal: true },
    ...Array.from(remoteUsers.values()).map(user => ({ ...user, isLocal: false })),
  ]

  const typingUsers = allUsers.filter(u => u.isTyping && !u.isLocal)

  return (
    <div
      className="border-b border-gray-300 bg-white p-4 shadow-sm"
      role="region"
      aria-label="Active users"
    >
      <div className="flex items-center gap-2 mb-3">
        <Users size={20} className="text-gray-700" />
        <h2 className="font-semibold text-gray-900">
          Active Users ({allUsers.length})
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {allUsers.map(user => (
          <div
            key={user.id}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-gray-50 border border-gray-200"
            style={{
              borderLeftColor: user.color,
              borderLeftWidth: '4px',
            }}
            role="status"
            aria-label={`${user.name}${user.isTyping ? ' is typing' : ''}${user.isLocal ? ' (you)' : ''}`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: user.color }}
              aria-hidden="true"
            />
            <span className="text-sm font-medium text-gray-900">
              {user.name}
              {user.isLocal && ' (you)'}
            </span>
            {user.isTyping && (
              <span className="text-xs text-gray-500 ml-1">
                <TypingIndicator />
              </span>
            )}
          </div>
        ))}
      </div>

      {typingUsers.length > 0 && (
        <div className="mt-3 text-sm text-gray-600">
          {typingUsers.map(u => u.name).join(', ')}
          {' '}
          {typingUsers.length === 1 ? 'is' : 'are'} typing...
        </div>
      )}
    </div>
  )
}

const TypingIndicator: React.FC = () => (
  <span className="inline-flex items-center gap-0.5">
    <span
      className="w-1.5 h-1.5 bg-gray-500 rounded-full"
      style={{ animation: 'typing 1.4s infinite' }}
    />
    <span
      className="w-1.5 h-1.5 bg-gray-500 rounded-full"
      style={{ animation: 'typing 1.4s infinite 0.2s' }}
    />
    <span
      className="w-1.5 h-1.5 bg-gray-500 rounded-full"
      style={{ animation: 'typing 1.4s infinite 0.4s' }}
    />
  </span>
)
