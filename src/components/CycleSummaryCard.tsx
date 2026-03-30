import { useMemo } from "react";
import { motion } from "framer-motion";
import { differenceInCalendarDays, addDays, format } from "date-fns";
import { CalendarCheck, TrendingUp, Clock, CalendarDays } from "lucide-react";

const CYCLE_LENGTH_DEFAULT = 28;

interface CycleSummaryCardProps {
  periodDates: Date[];
}

const CycleSummaryCard = ({ periodDates }: CycleSummaryCardProps) => {
  const sorted = useMemo(
    () => [...periodDates].sort((a, b) => a.getTime() - b.getTime()),
    [periodDates]
  );

  const cycles = useMemo(() => {
    if (sorted.length < 2) return [];
    const result: { start: Date; length: number }[] = [];
    for (let i = 1; i < sorted.length; i++) {
      const len = differenceInCalendarDays(sorted[i], sorted[i - 1]);
      if (len > 15 && len < 60) result.push({ start: sorted[i - 1], length: len });
    }
    return result;
  }, [sorted]);

  const avgCycleLength = useMemo(() => {
    if (cycles.length === 0) return CYCLE_LENGTH_DEFAULT;
    return Math.round(cycles.reduce((s, c) => s + c.length, 0) / cycles.length);
  }, [cycles]);

  const lastPeriodStart = sorted.length > 0 ? sorted[sorted.length - 1] : null;

  const currentCycleDay = lastPeriodStart
    ? differenceInCalendarDays(new Date(), lastPeriodStart) + 1
    : null;

  const nextPeriodDate = lastPeriodStart
    ? addDays(lastPeriodStart, avgCycleLength)
    : null;

  const daysUntilPeriod = nextPeriodDate
    ? differenceInCalendarDays(nextPeriodDate, new Date())
    : null;

  const accuracy = cycles.length >= 3 ? "High" : cycles.length >= 1 ? "Medium" : "Low";
  const accuracyColor =
    accuracy === "High"
      ? "text-green-600 bg-green-100"
      : accuracy === "Medium"
      ? "text-amber-600 bg-amber-100"
      : "text-muted-foreground bg-muted";

  const items = [
    {
      icon: CalendarCheck,
      label: "Next Period",
      value: nextPeriodDate ? format(nextPeriodDate, "MMM dd") : "—",
      sub: daysUntilPeriod != null && daysUntilPeriod > 0 ? `in ${daysUntilPeriod} days` : null,
    },
    {
      icon: Clock,
      label: "Cycle Day",
      value: currentCycleDay != null && currentCycleDay > 0 ? `Day ${currentCycleDay}` : "—",
      sub: null,
    },
    {
      icon: CalendarDays,
      label: "Last Period",
      value: lastPeriodStart ? format(lastPeriodStart, "MMM dd") : "—",
      sub: null,
    },
    {
      icon: TrendingUp,
      label: "Cycle Length",
      value: `${avgCycleLength} days`,
      sub: null,
    },
  ];

  return (
    <motion.div
      className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-base">Cycle Summary</h3>
        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${accuracyColor}`}>
          {accuracy} accuracy
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {items.map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-background/50">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Icon size={15} className="text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] text-muted-foreground">{label}</p>
              <p className="text-sm font-bold leading-tight">{value}</p>
              {sub && <p className="text-[10px] text-primary font-medium">{sub}</p>}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default CycleSummaryCard;
