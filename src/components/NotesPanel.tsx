"use client"

import React, { useState, useEffect, useRef } from "react"
import { useCalendar } from "./CalendarContext"
import { format, isSameDay } from "date-fns"

export function NotesPanel() {
  const { currentMonth, selection, notes, updateNote } = useCalendar()
  const [mounted, setMounted] = useState(false)
  
  // Undo Stack State
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [localNote, setLocalNote] = useState("")

  let activeKey = format(currentMonth, 'yyyy-MM')
  let title = `Notes for ${format(currentMonth, 'MMMM yyyy')}`

  if (selection.start && selection.end && !isSameDay(selection.start, selection.end)) {
    activeKey = `${format(selection.start, 'yyyy-MM-dd')}_${format(selection.end, 'yyyy-MM-dd')}`
    title = `${format(selection.start, 'MMM d')} - ${format(selection.end, 'MMM d')}`
  } else if (selection.start) {
    activeKey = format(selection.start, 'yyyy-MM-dd')
    title = `Notes for ${format(selection.start, 'MMM d, yyyy')}`
  }

  // Handle Hydration mismatch and set local note state
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const contextNote = notes[activeKey] || ""
    setLocalNote(contextNote)
    setHistory([contextNote])
    setHistoryIndex(0)
  }, [activeKey, notes])

  const textAreaRef = useRef<HTMLTextAreaElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value
    setLocalNote(val)
    updateNote(activeKey, val) // Sync with context/localStorage

    // Debounce history push slightly for a typed word
    // To keep it simple, just push. In a real app we might debounce.
    setHistory(prev => {
       const newHist = prev.slice(0, historyIndex + 1)
       return [...newHist, val]
    })
    setHistoryIndex(prev => prev + 1)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
      e.preventDefault()
      if (e.shiftKey) {
        // Redo
        if (historyIndex < history.length - 1) {
          const newIdx = historyIndex + 1
          const val = history[newIdx]
          setLocalNote(val)
          updateNote(activeKey, val)
          setHistoryIndex(newIdx)
        }
      } else {
        // Undo
        if (historyIndex > 0) {
          const newIdx = historyIndex - 1
          const val = history[newIdx]
          setLocalNote(val)
          updateNote(activeKey, val)
          setHistoryIndex(newIdx)
        }
      }
    }
  }

  return (
    <div className="w-full md:w-64 lg:w-80 flex flex-col p-6 bg-[var(--vscode-sidebar)] border-r md:border-t-0 border-t border-[var(--vscode-border)] h-full min-h-[300px]">
      <h3 className="font-semibold text-[var(--vscode-text)] mb-1">Notes</h3>
      <p className="text-xs text-[var(--vscode-text-muted)] mb-4">{title}</p>
      
      {mounted ? (
        <textarea
          ref={textAreaRef}
          className="flex-1 w-full bg-transparent resize-none outline-none border-none text-sm text-[var(--vscode-text)] placeholder:text-[#5c5c5c] placeholder:leading-relaxed leading-loose bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjMyIj48bGluZSB4MT0iMCIgeTE9IjMxIiB4Mj0iMTAwJSIgeTI9IjMxIiBzdHJva2U9IiMzYzNjM2MiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')]"
          style={{ lineHeight: '32px', backgroundAttachment: 'local' }}
          value={localNote}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Jot down something..."
          spellCheck={false}
        />
      ) : (
        <div className="flex-1 w-full animate-pulse bg-[var(--vscode-border)] rounded-md" />
      )}
    </div>
  )
}
