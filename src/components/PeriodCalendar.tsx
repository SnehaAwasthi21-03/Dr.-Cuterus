import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Droplets } from "lucide-react";
import {
  format, addMonths, startOfMonth, endOfMonth,
  startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth,
  isSameDay, isToday, differenceInCalendarDays
} from "date-fns";

interface PeriodCalendarProps {
  open: boolean;
  onClose: () => void;
  periodDates: Date[];
  onTogglePeriodDate: (date: Date) => void;
}

const CYCLE_LENGTH = 28;
const PERIOD_DURATION = 5;

type PhaseType = "period" | "maybe-fertile" | "fertile" | "not-fertile" | "none";

const getPhase = (day: Date, periodStarts: Date[]): PhaseType => {
  if (periodStarts.length === 0) return "none";

  // Find the most recent period start on or before this day
  const sorted = [...periodStarts].sort((a, b) => a.getTime() - b.getTime());

  // Check all period starts — project forward from each
  for (const start of sorted) {
    const diff = differenceInCalendarDays(day, start);
    if (diff < 0) continue;
    const cycleDay = diff % CYCLE_LENGTH;

    if (cycleDay < PERIOD_DURATION) return "period";
    if (cycleDay >= 7 && cycleDay <= 8) return "maybe-fertile";
    if (cycleDay >= 9 && cycleDay <= 13) return "fertile";
  }

  // Use the latest start to classify
  const lastStart = sorted[sorted.length - 1];
  const diff = differenceInCalendarDays(day, lastStart);
  if (diff < 0) return "none";
  const cycleDay = diff % CYCLE_LENGTH;

  if (cycleDay < PERIOD_DURATION) return "period";
  if (cycleDay >= 7 && cycleDay <= 8) return "maybe-fertile";
  if (cycleDay >= 9 && cycleDay <= 13) return "fertile";
  return "not-fertile";
};

const phaseStyles = (phase: PhaseType): string => {
  switch (phase) {
    case "period":
      return "bg-dc-pink-deep text-white font-bold shadow-md";
    case "maybe-fertile":
      return "border-2 border-yellow-400 text-foreground";
    case "fertile":
      return "border-2 border-green-500 text-foreground";
    case "not-fertile":
      return "border-2 border-blue-400 text-foreground";
    default:
      return "hover:bg-white/40";
  }
};

const MonthGrid = ({
  month,
  periodStarts,
  onTogglePeriodDate,
}: {
  month: Date;
  periodStarts: Date[];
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
          const phase = inMonth ? getPhase(day, periodStarts) : "none";
          const isPeriodStart = periodStarts.some((d) => isSameDay(d, day));

          return (
            <button
              key={i}
              onClick={() => inMonth && onTogglePeriodDate(day)}
              disabled={!inMonth}
              className={`relative h-10 flex items-center justify-center text-xs rounded-full transition-all
                ${!inMonth ? "opacity-0 pointer-events-none" : ""}
                ${today && phase === "none" ? "ring-2 ring-dc-pink-deep ring-offset-1" : ""}
                ${phaseStyles(phase)}
              `}
            >
              {inMonth && day.getDate()}
              {phase === "period" && (
                <Droplets size={8} className="absolute -bottom-0.5 text-white" />
              )}
              {isPeriodStart && (
                <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-dc-pink-deep border border-white" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const PeriodCalendar = ({ open, onClose, periodDates, onTogglePeriodDate }: PeriodCalendarProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Generate months from Jan 2021 to Dec of current year + 1
  const months = useMemo(() => {
    const list: Date[] = [];
    const startYear = 2021;
    const endYear = new Date().getFullYear() + 1;
    for (let y = startYear; y <= endYear; y++) {
      for (let m = 0; m < 12; m++) {
        list.push(new Date(y, m, 1));
      }
    }
    return list;
  }, []);

  // Scroll to current month on open
  useEffect(() => {
    if (open && scrollRef.current) {
      const now = new Date();
      const idx = months.findIndex(
        (m) => m.getFullYear() === now.getFullYear() && m.getMonth() === now.getMonth()
      );
      if (idx > 0) {
        setTimeout(() => {
          const el = scrollRef.current?.children[idx] as HTMLElement;
          el?.scrollIntoView({ block: "start" });
        }, 350);
      }
    }
  }, [open, months]);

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
            className="relative flex-1 rounded-t-3xl overflow-hidden flex flex-col mt-0"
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

            {/* Day headers */}
            <div className="grid grid-cols-7 px-5 py-2 border-b border-dc-lavender/50 bg-dc-lavender/30">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <div key={d} className="text-center text-[10px] font-semibold text-dc-lavender-deep">{d}</div>
              ))}
            </div>

            {/* Scrollable months */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 pt-4 pb-8">
              {months.map((month) => (
                <MonthGrid
                  key={month.toISOString()}
                  month={month}
                  periodStarts={periodDates}
                  onTogglePeriodDate={onTogglePeriodDate}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="px-5 py-3 border-t border-dc-lavender/50 bg-dc-lavender/20">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-dc-pink-deep" />
                  <span className="text-[10px] text-muted-foreground">Period</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full border-2 border-yellow-400" />
                  <span className="text-[10px] text-muted-foreground">May-be Fertile</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full border-2 border-green-500" />
                  <span className="text-[10px] text-muted-foreground">Fertile</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full border-2 border-blue-400" />
                  <span className="text-[10px] text-muted-foreground">Not Fertile</span>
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
