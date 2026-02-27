import React from 'react'

export const App: React.FC = () => {
  return (
    <div className="h-screen flex flex-col bg-white">
      <div className="border-b border-gray-300 bg-white p-4 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Collaborative Editor</h1>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Editor Loading...</p>
          <p className="text-sm text-gray-500">If you see this, the app is working!</p>
        </div>
      </div>
    </div>
  )
}

export default App
