"use client"

import React, { useState, useEffect } from "react"
import { useCalendar } from "./CalendarContext"
import { format } from "date-fns"

export function NotesPanel() {
  const { currentMonth, selection, notes, updateNote } = useCalendar()
  const [mounted, setMounted] = useState(false)

  // Use a stable key for the current context (month or selection)
  let activeKey = format(currentMonth, 'yyyy-MM')
  let title = `Notes for ${format(currentMonth, 'MMMM yyyy')}`

  if (selection.start && selection.end) {
    activeKey = `${format(selection.start, 'yyyy-MM-dd')}_${format(selection.end, 'yyyy-MM-dd')}`
    title = `${format(selection.start, 'MMM d')} - ${format(selection.end, 'MMM d')}`
  } else if (selection.start) {
    activeKey = format(selection.start, 'yyyy-MM-dd')
    title = `Notes for ${format(selection.start, 'MMM d, yyyy')}`
  }

  // Handle Hydration mismatch for localStorage
  useEffect(() => {
    setMounted(true)
  }, [])

  const currentNotes = notes[activeKey] || ""

  return (
    <div className="w-full md:w-64 lg:w-80 flex flex-col p-6 bg-[var(--vscode-sidebar)] border-r md:border-t-0 border-t border-[var(--vscode-border)]">
      <h3 className="font-semibold text-white mb-1">Notes</h3>
      <p className="text-xs text-[var(--vscode-text-muted)] mb-4">{title}</p>
      
      {mounted ? (
        <textarea
          className="flex-1 w-full bg-transparent resize-none outline-none border-none text-sm text-[var(--vscode-text)] placeholder:text-[#5c5c5c] placeholder:leading-relaxed leading-loose bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjMyIj48bGluZSB4MT0iMCIgeTE9IjMxIiB4Mj0iMTAwJSIgeTI9IjMxIiBzdHJva2U9IiMzYzNjM2MiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')]"
          style={{ lineHeight: '32px', backgroundAttachment: 'local' }}
          value={currentNotes}
          onChange={(e) => updateNote(activeKey, e.target.value)}
          placeholder="Jot down something..."
          spellCheck={false}
        />
      ) : (
        <div className="flex-1 w-full animate-pulse bg-[var(--vscode-border)] rounded-md" />
      )}
    </div>
  )
}
