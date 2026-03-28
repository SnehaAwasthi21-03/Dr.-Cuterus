import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Droplets } from "lucide-react";
import {
  format, addMonths, subMonths, startOfMonth, endOfMonth,
  startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth,
  isSameDay, isToday
} from "date-fns";

interface PeriodCalendarProps {
  open: boolean;
  onClose: () => void;
  periodDates: Date[];
  onTogglePeriodDate: (date: Date) => void;
}

const MonthGrid = ({
  month,
  periodDates,
  onTogglePeriodDate,
}: {
  month: Date;
  periodDates: Date[];
  onTogglePeriodDate: (date: Date) => void;
}) => {
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month));
    const end = endOfWeek(endOfMonth(month));
    return eachDayOfInterval({ start, end });
  }, [month]);

  return (
    <div className="mb-6">
      <h4 className="font-semibold text-sm dc-text-gradient px-1 mb-2">
        {format(month, "MMMM yyyy")}
      </h4>
      <div className="grid grid-cols-7">
        {days.map((day, i) => {
          const inMonth = isSameMonth(day, month);
          const today = isToday(day);
          const isPeriod = periodDates.some((d) => isSameDay(d, day));

          return (
            <button
              key={i}
              onClick={() => inMonth && onTogglePeriodDate(day)}
              disabled={!inMonth}
              className={`relative h-10 flex items-center justify-center text-xs rounded-full transition-all
                ${!inMonth ? "opacity-0 pointer-events-none" : ""}
                ${today && !isPeriod ? "ring-2 ring-dc-pink-deep ring-offset-1" : ""}
                ${isPeriod ? "bg-dc-pink-deep text-white font-bold shadow-md" : "hover:bg-white/40"}
              `}
            >
              {inMonth && day.getDate()}
              {isPeriod && (
                <Droplets size={8} className="absolute -bottom-0.5 text-white" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const PeriodCalendar = ({ open, onClose, periodDates, onTogglePeriodDate }: PeriodCalendarProps) => {
  const months = useMemo(() => {
    const today = new Date();
    const list: Date[] = [];
    for (let i = -6; i <= 6; i++) {
      list.push(addMonths(startOfMonth(today), i));
    }
    return list;
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            className="relative mt-12 flex-1 rounded-t-3xl overflow-hidden flex flex-col"
            style={{ background: "hsl(270 100% 97%)" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-dc-lavender">
              <h3 className="dc-heading text-base font-semibold">Period Calendar</h3>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-dc-lavender flex items-center justify-center">
                <X size={16} className="text-dc-lavender-deep" />
              </button>
            </div>

            {/* Day headers - sticky */}
            <div className="grid grid-cols-7 px-5 py-2 border-b border-dc-lavender/50 bg-dc-lavender/30">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <div key={d} className="text-center text-[10px] font-semibold text-dc-lavender-deep">{d}</div>
              ))}
            </div>

            {/* Scrollable months */}
            <div className="flex-1 overflow-y-auto px-5 pt-4 pb-8">
              {months.map((month) => (
                <MonthGrid
                  key={month.toISOString()}
                  month={month}
                  periodDates={periodDates}
                  onTogglePeriodDate={onTogglePeriodDate}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="px-5 py-3 border-t border-dc-lavender/50 bg-dc-lavender/20">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-dc-pink-deep" />
                  <span className="text-[10px] text-muted-foreground">Period day</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full ring-2 ring-dc-pink-deep" />
                  <span className="text-[10px] text-muted-foreground">Today</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PeriodCalendar;
