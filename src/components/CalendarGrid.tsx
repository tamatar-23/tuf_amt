"use client"

import React from "react"
import { useCalendar } from "./CalendarContext"
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, format, isSameMonth, isSameDay, 
  isToday, isBefore, isAfter, isWithinInterval
} from "date-fns"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function CalendarGrid() {
  const { currentMonth, selection, handleDayClick, hoveredDay, setHoveredDay } = useCalendar()

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }) // Start Monday
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 })

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate
  })

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

  // Helper to determine if a day is within the active selection range (including hover)
  const isSelected = (day: Date) => {
    if (selection.start && selection.end) {
      return isWithinInterval(day, { start: selection.start, end: selection.end })
    }
    if (selection.start && hoveredDay) {
      const start = isBefore(selection.start, hoveredDay) ? selection.start : hoveredDay
      const end = isAfter(selection.start, hoveredDay) ? selection.start : hoveredDay
      return isWithinInterval(day, { start, end })
    }
    return false
  }

  // Animation variants
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  }

  // We could use a piece of state to track direction for framer-motion slide in, 
  // but let's keep it simple with just an AnimatePresence on the month key.

  return (
    <div className="w-full flex-1 pt-6 px-4 pb-4 md:px-8">
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 mb-4">
        {weekDays.map(day => (
          <div key={day} className="text-center text-xs font-semibold tracking-wider text-[var(--vscode-text-muted)] uppercase">
            {day}
          </div>
        ))}
      </div>

      {/* Grid Days */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={currentMonth.toString()}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-7 gap-y-2 gap-x-1 sm:gap-y-4"
        >
          {days.map((day, idx) => {
            const isCurrentMonth = isSameMonth(day, monthStart)
            const isStart = selection.start ? isSameDay(day, selection.start) : false
            const isEnd = selection.end ? isSameDay(day, selection.end) : false
            const isDayHovered = hoveredDay ? isSameDay(day, hoveredDay) : false
            const selected = isSelected(day)
            
            // Is it the very first or last element conceptually in the selection?
            const isSelectionStartEdge = isStart
            const isSelectionEndEdge = isEnd || (selection.start && !selection.end && hoveredDay && isDayHovered && isAfter(hoveredDay, selection.start))

            return (
              <div 
                key={day.toISOString()} 
                className={cn(
                  "relative py-1 flex items-center justify-center h-12 w-full",
                )}
                onMouseEnter={() => setHoveredDay(day)}
                onMouseLeave={() => setHoveredDay(null)}
              >
                {/* Selection Background */}
                {selected && (
                  <div className={cn(
                    "absolute inset-0 bg-[var(--vscode-accent)]/20",
                    isStart ? "rounded-l-full" : "",
                    isEnd ? "rounded-r-full" : "",
                    (!selection.end && hoveredDay && selection.start && isDayHovered && isSameDay(day, hoveredDay) && isAfter(hoveredDay, selection.start)) ? "rounded-r-full" : "",
                    (!selection.end && hoveredDay && selection.start && isDayHovered && isSameDay(day, hoveredDay) && isBefore(hoveredDay, selection.start)) ? "rounded-l-full" : "",
                  )} />
                )}

                {/* Day Circle/Button */}
                <button
                  type="button"
                  onClick={() => handleDayClick(day)}
                  className={cn(
                    "relative z-10 w-10 h-10 flex items-center justify-center rounded-full text-sm transition-colors",
                    !isCurrentMonth && "text-[#4d4d4d]",
                    isCurrentMonth && !isStart && !isEnd && !isToday(day) && "text-[var(--vscode-text)] hover:bg-[#37373d]",
                    isToday(day) && !isStart && !isEnd && "text-[var(--vscode-accent)] font-bold bg-[var(--vscode-accent)]/10",
                    (isStart || isEnd) && "bg-[var(--vscode-accent)] text-white font-semibold shadow-md hover:bg-[var(--vscode-accent-hover)]",
                    // When selecting range, hovering logic
                    selection.start && !selection.end && isDayHovered && !isStart && "bg-[var(--vscode-accent)]/80 text-white"
                  )}
                >
                  {format(day, 'd')}
                </button>
              </div>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
