import { useState } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

const LastPeriodCalendar = ({ onNext }: { onNext: () => void }) => {
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [month, setMonth] = useState(2); // March 2026
  const monthNames = ["January", "February", "March"];
  const daysInMonth = [31, 28, 31];
  const startDays = [3, 6, 6]; // 2026 start days (0=Sun)

  const days = Array.from({ length: daysInMonth[month] }, (_, i) => i + 1);
  const blanks = Array.from({ length: startDays[month] }, (_, i) => i);

  return (
    <div className="min-h-screen dc-gradient-warm flex flex-col px-6 pt-14 pb-8">
      <h2 className="dc-heading text-xl font-semibold text-center mb-2">When did your last period start?</h2>
      <p className="text-muted-foreground text-sm text-center mb-6">Select the first day of your last period</p>

      <div className="dc-glass-strong rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setMonth(m => Math.max(0, m - 1))} className="p-1 text-dc-pink-deep"><ChevronLeft size={18} /></button>
          <span className="font-semibold text-sm">{monthNames[month]} 2026</span>
          <button onClick={() => setMonth(m => Math.min(2, m + 1))} className="p-1 text-dc-pink-deep"><ChevronRight size={18} /></button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
            <div key={i} className="text-xs text-muted-foreground font-medium py-1">{d}</div>
          ))}
          {blanks.map(i => <div key={`b${i}`} />)}
          {days.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDate(day)}
              className={`w-9 h-9 rounded-full text-xs font-medium flex items-center justify-center mx-auto transition-all ${
                selectedDate === day
                  ? "dc-btn-primary !p-0 !shadow-md"
                  : "hover:bg-dc-pink/50"
              }`}
            >
              {selectedDate === day ? <Check size={14} /> : day}
            </button>
          ))}
        </div>
      </div>

      <button className="text-xs text-dc-pink-deep font-medium mt-4 text-center">I don't remember</button>

      <button onClick={onNext} disabled={!selectedDate} className="w-full dc-btn-primary text-sm mt-auto disabled:opacity-40">
        Next
      </button>
    </div>
  );
};

export default LastPeriodCalendar;
