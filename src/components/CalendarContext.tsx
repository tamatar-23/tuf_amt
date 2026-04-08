"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { addMonths, subMonths, isBefore } from "date-fns"

export type SelectionInfo = {
  start: Date | null;
  end: Date | null;
}

export type NotesData = {
  [key: string]: string;
}

interface CalendarContextType {
  currentMonth: Date;
  nextMonth: () => void;
  prevMonth: () => void;
  direction: number;
  selection: SelectionInfo;
  setSelection: (sel: SelectionInfo) => void;
  handleDayClick: (day: Date, isShiftKey?: boolean) => void;
  anchorDate: Date | null;
  hoveredDay: Date | null;
  setHoveredDay: (day: Date | null) => void;
  notes: NotesData;
  updateNote: (key: string, content: string) => void;
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined)

export function CalendarProvider({ children }: { children: React.ReactNode }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [direction, setDirection] = useState(0)
  
  // Selection and Anchor State
  const [selection, setSelection] = useState<SelectionInfo>({ start: null, end: null })
  const [anchorDate, setAnchorDate] = useState<Date | null>(null)
  
  const [hoveredDay, setHoveredDay] = useState<Date | null>(null)
  const [notes, setNotes] = useState<NotesData>({})

  // Load notes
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

  // Save notes
  useEffect(() => {
    localStorage.setItem("wall-calendar-notes", JSON.stringify(notes))
  }, [notes])

  const nextMonth = () => {
    setDirection(1)
    setCurrentMonth(prev => addMonths(prev, 1))
  }
  
  const prevMonth = () => {
    setDirection(-1)
    setCurrentMonth(prev => subMonths(prev, 1))
  }

  const handleDayClick = (day: Date, isShiftKey: boolean = false) => {
    if (isShiftKey && anchorDate) {
       // Range mode initiated via Shift relative to anchor
       if (isBefore(day, anchorDate)) {
          setSelection({ start: day, end: anchorDate })
       } else {
          setSelection({ start: anchorDate, end: day })
       }
    } else {
       // Pure single click: instantly select single date, reset anchor
       setAnchorDate(day)
       setSelection({ start: day, end: null })
    }
  }

  const updateNote = (key: string, content: string) => {
    setNotes(prev => ({ ...prev, [key]: content }))
  }

  return (
    <CalendarContext.Provider value={{
      currentMonth, nextMonth, prevMonth, direction,
      selection, setSelection, handleDayClick, anchorDate,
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
