"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { addMonths, subMonths, isSameDay, isAfter, isBefore } from "date-fns"

export type SelectionInfo = {
  start: Date | null;
  end: Date | null;
}

export type NotesData = {
  [key: string]: string; // key could be month 'yyyy-MM' or date range 'yyyy-MM-dd_yyyy-MM-dd'
}

interface CalendarContextType {
  currentMonth: Date;
  nextMonth: () => void;
  prevMonth: () => void;
  selection: SelectionInfo;
  setSelection: (sel: SelectionInfo) => void;
  handleDayClick: (day: Date) => void;
  hoveredDay: Date | null;
  setHoveredDay: (day: Date | null) => void;
  notes: NotesData;
  updateNote: (key: string, content: string) => void;
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined)

export function CalendarProvider({ children }: { children: React.ReactNode }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selection, setSelection] = useState<SelectionInfo>({ start: null, end: null })
  const [hoveredDay, setHoveredDay] = useState<Date | null>(null)
  const [notes, setNotes] = useState<NotesData>({})

  // Load notes from local storage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem("wall-calendar-notes")
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes))
      } catch (e) {
        console.error("Failed to parse notes", e)
      }
    }
  }, [])

  // Save notes to local storage
  useEffect(() => {
    localStorage.setItem("wall-calendar-notes", JSON.stringify(notes))
  }, [notes])

  const nextMonth = () => setCurrentMonth(prev => addMonths(prev, 1))
  const prevMonth = () => setCurrentMonth(prev => subMonths(prev, 1))

  const handleDayClick = (day: Date) => {
    // Selection logic
    if (!selection.start || (selection.start && selection.end)) {
      // Start new selection
      setSelection({ start: day, end: null })
    } else {
      // Complete selection
      if (isBefore(day, selection.start)) {
        // If selected day is before start, it becomes the new start
        setSelection({ start: day, end: selection.start })
      } else {
        setSelection({ start: selection.start, end: day })
      }
    }
  }

  const updateNote = (key: string, content: string) => {
    setNotes(prev => ({ ...prev, [key]: content }))
  }

  return (
    <CalendarContext.Provider value={{
      currentMonth, nextMonth, prevMonth,
      selection, setSelection, handleDayClick,
      hoveredDay, setHoveredDay,
      notes, updateNote
    }}>
      {children}
    </CalendarContext.Provider>
  )
}

export function useCalendar() {
  const ctx = useContext(CalendarContext)
  if (!ctx) throw new Error("useCalendar must be used within CalendarProvider")
  return ctx
}
