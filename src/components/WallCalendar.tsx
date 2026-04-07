"use client"

import React, { useState, useEffect } from "react"
import { CalendarProvider, useCalendar } from "./CalendarContext"
import { CalendarGrid } from "./CalendarGrid"
import { CalendarHeader } from "./CalendarHeader"
import { NotesPanel } from "./NotesPanel"
import { format } from "date-fns"
import { motion } from "framer-motion"

function CalendarLayout() {
  const { currentMonth } = useCalendar()
  const [imageUrl, setImageUrl] = useState("")

  // Fetch a seasonal/monthly image from picsum to avoid broken links
  useEffect(() => {
    const monthStr = format(currentMonth, "MMMM").toLowerCase()
    setImageUrl(`https://picsum.photos/seed/${monthStr}/1200/400`)
  }, [currentMonth])

  return (
    <div className="flex flex-col md:flex-row w-full max-w-5xl mx-auto rounded overflow-hidden shadow-2xl bg-[var(--vscode-editor)] border border-[var(--vscode-border)] mx-4 md:mx-0">
      
      {/* Left side: Notes or Mobile Bottom */}
      <div className="hidden md:flex">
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
            src={imageUrl} 
            alt="Calendar Hero" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Calendar Section */}
        <div className="flex-1 flex flex-col bg-[var(--vscode-editor)] z-20">
          <CalendarHeader />
          <CalendarGrid />
        </div>

        {/* Mobile Notes panel (shows below calendar grid) */}
        <div className="flex md:hidden border-t border-[var(--vscode-border)]">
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
