'use client'

import { useState } from 'react'
import PDFEditor from '@/components/PDFEditor'
import PDFToolbar from '@/components/PDFToolbar'
import PDFSidebar from '@/components/PDFSidebar'

export default function EditorPage() {
  const [activeTool, setActiveTool] = useState('view')
  const [showSidebar, setShowSidebar] = useState(true)

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <PDFToolbar 
          activeTool={activeTool} 
          onToolChange={setActiveTool}
          onToggleSidebar={() => setShowSidebar(!showSidebar)}
        />

        {/* Editor Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          {showSidebar && (
            <PDFSidebar 
              activeTool={activeTool}
              onToolChange={setActiveTool}
            />
          )}

          {/* PDF Editor */}
          <div className="flex-1 overflow-auto">
            <PDFEditor activeTool={activeTool} />
          </div>
        </div>
      </div>
    </div>
  )
} 