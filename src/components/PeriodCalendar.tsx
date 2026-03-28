import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Droplets } from "lucide-react";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, isToday } from "date-fns";

interface PeriodCalendarProps {
  open: boolean;
  onClose: () => void;
  periodDates: Date[];
  onTogglePeriodDate: (date: Date) => void;
}

const PeriodCalendar = ({ open, onClose, periodDates, onTogglePeriodDate }: PeriodCalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = endOfWeek(endOfMonth(currentMonth));
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const isPeriodDate = (date: Date) =>
    periodDates.some((d) => isSameDay(d, date));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />

          {/* Panel */}
          <motion.div
            className="relative mt-auto dc-glass-strong rounded-t-3xl overflow-hidden"
            style={{ maxHeight: "85vh" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/20">
              <h3 className="dc-heading text-base font-semibold">Period Calendar</h3>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <X size={16} />
              </button>
            </div>

            {/* Month navigation */}
            <div className="flex items-center justify-between px-5 py-3">
              <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="w-8 h-8 rounded-full dc-glass flex items-center justify-center">
                <ChevronLeft size={16} />
              </button>
              <h4 className="font-semibold text-sm dc-text-gradient">
                {format(currentMonth, "MMMM yyyy")}
              </h4>
              <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="w-8 h-8 rounded-full dc-glass flex items-center justify-center">
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 px-4">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <div key={d} className="text-center text-[10px] font-semibold text-muted-foreground py-2">{d}</div>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 px-4 pb-4">
              {days.map((day, i) => {
                const inMonth = isSameMonth(day, currentMonth);
                const today = isToday(day);
                const isPeriod = isPeriodDate(day);

                return (
                  <button
                    key={i}
                    onClick={() => inMonth && onTogglePeriodDate(day)}
                    disabled={!inMonth}
                    className={`relative h-10 flex items-center justify-center text-xs rounded-full transition-all
                      ${!inMonth ? "opacity-20 pointer-events-none" : ""}
                      ${today && !isPeriod ? "ring-2 ring-dc-pink-deep ring-offset-1" : ""}
                      ${isPeriod ? "bg-dc-pink-deep text-white font-bold shadow-md" : "hover:bg-dc-pink/50"}
                    `}
                  >
                    {day.getDate()}
                    {isPeriod && (
                      <Droplets size={8} className="absolute -bottom-0.5 text-white" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend & info */}
            <div className="px-5 pb-6 pt-2 border-t border-white/20">
              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-dc-pink-deep" />
                  <span className="text-[10px] text-muted-foreground">Period day</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full ring-2 ring-dc-pink-deep" />
                  <span className="text-[10px] text-muted-foreground">Today</span>
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground">
                Tap any date to log or remove a period day. Scroll months with the arrows.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PeriodCalendar;
