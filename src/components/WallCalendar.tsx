"use client"

import React, { useState, useEffect } from "react"
import { CalendarProvider, useCalendar } from "./CalendarContext"
import { CalendarGrid } from "./CalendarGrid"
import { CalendarHeader } from "./CalendarHeader"
import { NotesPanel } from "./NotesPanel"
import { format } from "date-fns"
import { motion } from "framer-motion"
import { useColor } from "color-thief-react"

function CalendarLayout() {
  const { currentMonth } = useCalendar()
  const [imageUrl, setImageUrl] = useState("")

  useEffect(() => {
    const monthStr = format(currentMonth, "MMMM").toLowerCase()
    setImageUrl(`https://picsum.photos/seed/${monthStr}/1200/400`)
  }, [currentMonth])

  // Extract color dynamically
  const { data: colorData } = useColor(imageUrl, "hex", { crossOrigin: "anonymous" })

  return (
    <div 
      className="flex flex-col md:flex-row w-full max-w-5xl mx-auto rounded overflow-hidden shadow-2xl bg-[var(--vscode-editor)] border border-[var(--vscode-border)] mx-4 md:mx-0 transition-colors duration-500"
      style={{
        '--dynamic-accent': colorData || 'var(--vscode-accent)',
        '--dynamic-accent-hover': colorData ? `${colorData}cc` : 'var(--vscode-accent-hover)',
      } as React.CSSProperties}
    >
      
      {/* Left side: Notes or Mobile Bottom */}
      <div className="hidden md:flex z-10 relative bg-[var(--vscode-sidebar)]">
        <NotesPanel />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative">
        
        {/* Top Hero Image Area */}
        <div className="w-full h-48 sm:h-64 md:h-72 relative overflow-hidden bg-[var(--vscode-editor)] border-b border-[var(--vscode-border)]">
          <motion.img 
            key={imageUrl}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            crossOrigin="anonymous"
            src={imageUrl} 
            alt={`Hero for ${format(currentMonth, 'MMMM')}`} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Calendar Section */}
        <div className="flex-1 flex flex-col bg-[var(--vscode-editor)] z-20">
          <CalendarHeader />
          <CalendarGrid />
        </div>

        {/* Mobile Notes panel (shows below calendar grid) */}
        <div className="flex md:hidden border-t border-[var(--vscode-border)] z-10 bg-[var(--vscode-sidebar)] relative">
          <NotesPanel />
        </div>

      </div>

    </div>
  )
}

export function WallCalendar() {
  return (
    <CalendarProvider>
      <CalendarLayout />
    </CalendarProvider>
  )
}
