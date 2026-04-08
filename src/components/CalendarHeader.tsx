"use client"

import React from "react"
import { useCalendar } from "./CalendarContext"
import { format } from "date-fns"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function CalendarHeader() {
  const { currentMonth, nextMonth, prevMonth } = useCalendar()

  return (
    <div className="flex items-center justify-between px-6 py-4 md:px-8 md:py-6 border-b border-[var(--vscode-border)]">
      <div className="flex flex-col">
        <h2 className="text-3xl font-heading font-semibold text-[var(--vscode-text)] tracking-normal">
          {format(currentMonth, 'MMMM')}
        </h2>
        <span className="text-[var(--vscode-accent)] font-semibold tracking-widest text-sm">
          {format(currentMonth, 'yyyy')}
        </span>
      </div>
      
      <div className="flex items-center space-x-2">
        <button 
          onClick={prevMonth}
          className="p-2 rounded-full hover:bg-[var(--vscode-border)] transition-colors text-[var(--vscode-text)]"
          aria-label="Previous Month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={nextMonth}
          className="p-2 rounded-full hover:bg-[var(--vscode-border)] transition-colors text-[var(--vscode-text)]"
          aria-label="Next Month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
