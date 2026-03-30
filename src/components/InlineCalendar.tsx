import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, isSameDay, isSameMonth, format,
  addMonths, subMonths, differenceInCalendarDays, addDays
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CYCLE_LENGTH_DEFAULT = 28;
const OVULATION_DAY_BEFORE_END = 14;
const FERTILE_WINDOW_START = 5;

interface InlineCalendarProps {
  periodDates: Date[];
  onDateTap?: (date: Date) => void;
}

const InlineCalendar = ({ periodDates, onDateTap }: InlineCalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const sorted = useMemo(
    () => [...periodDates].sort((a, b) => a.getTime() - b.getTime()),
    [periodDates]
  );

  const avgCycleLength = useMemo(() => {
    if (sorted.length < 2) return CYCLE_LENGTH_DEFAULT;
    const gaps: number[] = [];
    for (let i = 1; i < sorted.length; i++) {
      const len = differenceInCalendarDays(sorted[i], sorted[i - 1]);
      if (len > 15 && len < 60) gaps.push(len);
    }
    return gaps.length > 0 ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : CYCLE_LENGTH_DEFAULT;
  }, [sorted]);

  const lastPeriod = sorted.length > 0 ? sorted[sorted.length - 1] : null;

  const ovulationDate = lastPeriod
    ? addDays(lastPeriod, avgCycleLength - OVULATION_DAY_BEFORE_END)
    : null;

  const fertileStart = ovulationDate ? addDays(ovulationDate, -FERTILE_WINDOW_START) : null;
  const fertileEnd = ovulationDate ? addDays(ovulationDate, 1) : null;

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart);
  const calEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  const isPeriod = (d: Date) => periodDates.some((p) => isSameDay(p, d));
  const isOvulation = (d: Date) => ovulationDate ? isSameDay(d, ovulationDate) : false;
  const isFertile = (d: Date) => {
    if (!fertileStart || !fertileEnd) return false;
    return d >= fertileStart && d <= fertileEnd && !isOvulation(d);
  };

  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <motion.div
      className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
    >
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="w-8 h-8 rounded-lg bg-background/50 flex items-center justify-center">
          <ChevronLeft size={16} className="text-foreground" />
        </button>
        <h3 className="font-bold text-sm">{format(currentMonth, "MMMM yyyy")}</h3>
        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="w-8 h-8 rounded-lg bg-background/50 flex items-center justify-center">
          <ChevronRight size={16} className="text-foreground" />
        </button>
      </div>

      {/* Week headers */}
      <div className="grid grid-cols-7 mb-1">
        {weekDays.map((d) => (
          <div key={d} className="text-center text-[10px] font-semibold text-muted-foreground py-1">{d}</div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-y-1">
        {days.map((day) => {
          const inMonth = isSameMonth(day, currentMonth);
          const today = isSameDay(day, new Date());
          const period = isPeriod(day);
          const ovul = isOvulation(day);
          const fertile = isFertile(day);

          let bg = "";
          let textColor = inMonth ? "text-foreground" : "text-muted-foreground/40";

          if (period) {
            bg = "bg-primary/80";
            textColor = "text-primary-foreground";
          } else if (ovul) {
            bg = "bg-accent";
            textColor = "text-accent-foreground";
          } else if (fertile) {
            bg = "bg-secondary/60";
            textColor = "text-secondary-foreground";
          }

          return (
            <button
              key={day.toISOString()}
              onClick={() => onDateTap?.(day)}
              className={`relative w-full aspect-square flex items-center justify-center rounded-full text-xs font-medium transition-colors ${bg} ${textColor}`}
            >
              {day.getDate()}
              {today && (
                <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border/30">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-primary/80" />
          <span className="text-[10px] text-muted-foreground">Period</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-accent" />
          <span className="text-[10px] text-muted-foreground">Ovulation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-secondary/60" />
          <span className="text-[10px] text-muted-foreground">Fertile</span>
        </div>
      </div>
    </motion.div>
  );
};

export default InlineCalendar;
