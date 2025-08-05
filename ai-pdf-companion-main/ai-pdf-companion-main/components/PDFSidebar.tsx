'use client'

import { useState, useEffect, useRef } from 'react'

interface PDFSidebarProps {
  activeTool: string
  onToolChange: (tool: string) => void
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
  pdfDoc: any // PDFDocumentProxy
  selectedAnnotation: any
  onUpdateAnnotation: (props: any) => void
}

export default function PDFSidebar({ activeTool, onToolChange }: { activeTool: string, onToolChange: (tool: string) => void }) {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col items-center justify-center h-full">
      <div className="text-gray-400 text-lg text-center p-8">
        Sidebar reserved for future features.
      </div>
    </div>
  )
} 