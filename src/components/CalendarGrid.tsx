"use client"

import React, { useEffect, useState } from "react"
import { useCalendar } from "./CalendarContext"
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, format, isSameMonth, isSameDay, 
  isToday, isBefore, isAfter, isWithinInterval, addDays, subDays 
} from "date-fns"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function CalendarGrid() {
  const { currentMonth, direction, selection, anchorDate, handleDayClick, hoveredDay, setHoveredDay } = useCalendar()
  const [isShiftDown, setIsShiftDown] = useState(false)

  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(monthStart)
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }) // Start Monday
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 })

  const days = eachDayOfInterval({
    start: startDate,
    end: endDate
  })

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

  // Track Shift Key globally so hover highlight responds instantly
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      setIsShiftDown(e.shiftKey)
    }
    window.addEventListener("keydown", handleKey)
    window.addEventListener("keyup", handleKey)
    window.addEventListener("blur", () => setIsShiftDown(false))
    return () => {
      window.removeEventListener("keydown", handleKey)
      window.removeEventListener("keyup", handleKey)
      window.removeEventListener("blur", () => setIsShiftDown(false))
    }
  }, [])

  const isSelected = (day: Date) => {
    // 1. Solid Range Selection (When not actively shifting / overwrites hover organically)
    if (selection.start && selection.end && !isSameDay(selection.start, selection.end)) {
      if (isBefore(selection.end, selection.start)) {
         return isWithinInterval(day, { start: selection.end, end: selection.start })
      }
      return isWithinInterval(day, { start: selection.start, end: selection.end })
    }
    // 2. Active Shifting Hover
    if (anchorDate && hoveredDay && isShiftDown && !isSameDay(anchorDate, hoveredDay)) {
      const start = isBefore(anchorDate, hoveredDay) ? anchorDate : hoveredDay
      const end = isAfter(anchorDate, hoveredDay) ? anchorDate : hoveredDay
      return isWithinInterval(day, { start, end })
    }
    return false
  }

  const variants = {
    enter: { scale: 0.95, opacity: 0 },
    center: { scale: 1, opacity: 1 },
    exit: { scale: 1.05, opacity: 0 }
  }

  // Keyboard navigation for selection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "TEXTAREA" || document.activeElement?.tagName === "INPUT") return;
      
      const referenceDate = selection.end || selection.start || currentMonth;
      let nextDate: Date | null = null;
      
      if (e.key === "ArrowRight") nextDate = addDays(referenceDate, 1)
      if (e.key === "ArrowLeft") nextDate = subDays(referenceDate, 1)
      if (e.key === "ArrowDown") nextDate = addDays(referenceDate, 7)
      if (e.key === "ArrowUp") nextDate = subDays(referenceDate, 7)

      if (nextDate) {
        e.preventDefault();
        // Execute a single click for the new date and carry shift state implicitly!
        handleDayClick(nextDate, e.shiftKey)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selection, currentMonth, handleDayClick])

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
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="grid grid-cols-7 gap-y-2 gap-x-1 sm:gap-y-4 origin-center"
        >
          {days.map((day, idx) => {
            const isCurrentMonth = isSameMonth(day, monthStart)
            
            // Re-derive endpoints accurately for visual rounds
            let effectiveStart = selection.start;
            let effectiveEnd = selection.end;

            if (anchorDate && hoveredDay && isShiftDown) {
              effectiveStart = isBefore(anchorDate, hoveredDay) ? anchorDate : hoveredDay
              effectiveEnd = isAfter(anchorDate, hoveredDay) ? anchorDate : hoveredDay
            } else if (selection.start && selection.end) {
              effectiveStart = isBefore(selection.start, selection.end) ? selection.start : selection.end
              effectiveEnd = isAfter(selection.start, selection.end) ? selection.start : selection.end
            }

            const isStart = effectiveStart ? isSameDay(day, effectiveStart) : false
            const isEnd = effectiveEnd ? isSameDay(day, effectiveEnd) : false
            const isDayHovered = hoveredDay ? isSameDay(day, hoveredDay) : false
            const selected = isSelected(day)
            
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
                    "absolute inset-0 bg-[var(--dynamic-accent)] opacity-20",
                    isStart ? "rounded-l-full" : "",
                    isEnd ? "rounded-r-full" : "",
                  )} />
                )}

                {/* Day Circle/Button */}
                <button
                  type="button"
                  onClick={(e) => handleDayClick(day, e.shiftKey)}
                  className={cn(
                    "relative z-10 w-10 h-10 flex items-center justify-center rounded-full text-sm transition-colors",
                    !isCurrentMonth && "text-[var(--vscode-text-muted)] opacity-50",
                    isCurrentMonth && !isStart && !isEnd && !isToday(day) && "text-[var(--vscode-text)] hover:bg-[var(--vscode-border)]",
                    isToday(day) && !isStart && !isEnd && "text-[var(--dynamic-accent)] font-bold bg-[var(--dynamic-accent)]/10",
                    (isStart || isEnd) && "bg-[var(--dynamic-accent)] text-white font-semibold shadow-md",
                    // When shifting, preview single hovering style optionally
                    (!selected && isShiftDown && isDayHovered) && "bg-[var(--dynamic-accent)]/50 text-white"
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
