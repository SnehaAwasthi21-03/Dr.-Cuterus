import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { motion } from "framer-motion";

const LastPeriodCalendar = ({ onNext }: { onNext: () => void }) => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [dontRemember, setDontRemember] = useState(false);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  // Allow 12 months back and 2 months forward
  const minDate = new Date(today.getFullYear() - 1, today.getMonth(), 1);
  const maxDate = new Date(today.getFullYear(), today.getMonth() + 6, 0);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const canGoPrev = viewYear > minDate.getFullYear() || (viewYear === minDate.getFullYear() && viewMonth > minDate.getMonth());
  const canGoNext = viewYear < maxDate.getFullYear() || (viewYear === maxDate.getFullYear() && viewMonth < maxDate.getMonth());

  const prevMonth = () => {
    if (!canGoPrev) return;
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (!canGoNext) return;
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const { days, blanks, daysInMonth } = useMemo(() => {
    const dim = new Date(viewYear, viewMonth + 1, 0).getDate();
    const startDay = new Date(viewYear, viewMonth, 1).getDay();
    return {
      daysInMonth: dim,
      days: Array.from({ length: dim }, (_, i) => i + 1),
      blanks: Array.from({ length: startDay }, (_, i) => i),
    };
  }, [viewMonth, viewYear]);

  const isSelected = (day: number) =>
    selectedDate &&
    selectedDate.getDate() === day &&
    selectedDate.getMonth() === viewMonth &&
    selectedDate.getFullYear() === viewYear;

  const isToday = (day: number) =>
    today.getDate() === day &&
    today.getMonth() === viewMonth &&
    today.getFullYear() === viewYear;

  const isFuture = (day: number) => {
    const d = new Date(viewYear, viewMonth, day);
    return d > maxDate;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen dc-gradient-warm flex flex-col px-6 pt-14 pb-8"
    >
      <motion.h2
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="dc-heading text-xl font-bold text-center mb-2"
      >
        When did your last period start?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground text-sm text-center mb-6"
      >
        Select the first day of your last period
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="dc-glass-strong rounded-2xl p-4"
      >
        {/* Month navigation */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevMonth}
            disabled={!canGoPrev}
            className="p-2 rounded-full hover:bg-muted/50 transition-colors disabled:opacity-20"
          >
            <ChevronLeft size={18} className="text-dc-pink-deep" />
          </button>
          <span className="font-semibold text-sm">
            {monthNames[viewMonth]} {viewYear}
          </span>
          <button
            onClick={nextMonth}
            disabled={!canGoNext}
            className="p-2 rounded-full hover:bg-muted/50 transition-colors disabled:opacity-20"
          >
            <ChevronRight size={18} className="text-dc-pink-deep" />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 text-center mb-1">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div key={i} className="text-xs text-muted-foreground font-medium py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Day grid */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {blanks.map((i) => (
            <div key={`b${i}`} />
          ))}
          {days.map((day) => {
            const selected = isSelected(day);
            const future = isFuture(day);
            const todayMark = isToday(day);

            return (
              <button
                key={day}
                disabled={future}
                onClick={() =>
                  setSelectedDate(new Date(viewYear, viewMonth, day))
                }
                className={`w-9 h-9 rounded-full text-xs font-medium flex items-center justify-center mx-auto transition-all ${
                  selected
                    ? "dc-btn-primary !p-0 !shadow-md"
                    : future
                    ? "text-muted-foreground/25 cursor-not-allowed"
                    : todayMark
                    ? "ring-2 ring-dc-pink-deep/40 text-dc-pink-deep font-bold"
                    : "hover:bg-dc-pink/50"
                }`}
              >
                {selected ? <Check size={14} /> : day}
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        onClick={() => { setSelectedDate(null); setDontRemember(true); }}
        className="text-xs text-dc-pink-deep font-medium mt-4 text-center"
      >
        I don't remember
      </motion.button>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        onClick={onNext}
        disabled={!selectedDate && !dontRemember}
        className="w-full dc-btn-primary text-sm mt-auto disabled:opacity-40"
      >
        Next
      </motion.button>
    </motion.div>
  );
};

export default LastPeriodCalendar;
