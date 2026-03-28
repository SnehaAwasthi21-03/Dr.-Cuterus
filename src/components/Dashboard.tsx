import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, Lightbulb, Heart, MessageCircle, Settings,
  Calendar, Info, Plus, Moon, FileText, ChevronRight
} from "lucide-react";
import { isSameDay } from "date-fns";
import DrCuterusLogo from "./DrCuterusLogo";
import PeriodCalendar from "./PeriodCalendar";

const DAYS_OF_WEEK = ["S", "M", "T", "W", "T", "F", "S"];

const getWeekDates = () => {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - dayOfWeek + i);
    dates.push(d);
  }
  return dates;
};

const TodaySection = ({ onOpenCalendar }: { onOpenCalendar: () => void }) => {
  const today = new Date();
  const weekDates = getWeekDates();
  const periodInDays = 10;
  const todayDate = today.getDate();

  const monthName = today.toLocaleString("default", { month: "long" });

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-3">
        <div className="w-10 h-10">
          <DrCuterusLogo />
        </div>
        <h2 className="dc-heading text-lg font-semibold">
          {todayDate} {monthName}
        </h2>
        <button
          onClick={onOpenCalendar}
          className="w-10 h-10 flex items-center justify-center rounded-xl dc-glass"
        >
          <Calendar size={18} className="text-dc-pink-deep" />
        </button>
      </div>

      {/* Week Strip */}
      <div className="px-4 py-3">
        <div className="flex justify-between items-center">
          {weekDates.map((date, i) => {
            const isToday = date.getDate() === todayDate;
            const isPast = date < today && !isToday;
            return (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <span className={`text-[10px] font-medium ${isToday ? "text-foreground font-bold" : "text-muted-foreground"}`}>
                  {isToday ? "TODAY" : DAYS_OF_WEEK[i]}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all
                  ${isToday
                    ? "bg-muted text-foreground shadow-md"
                    : isPast
                      ? "text-dc-teal"
                      : "text-muted-foreground"
                  }`}
                  style={
                    isPast
                      ? { border: "2px dashed hsl(var(--dc-teal))" }
                      : isToday
                        ? {}
                        : { border: "2px solid transparent" }
                  }
                >
                  {date.getDate()}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Period Countdown Card */}
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-3xl p-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-sm font-semibold text-foreground mb-1">Period in</p>
        <h1 className="text-6xl font-black dc-text-gradient leading-tight">
          {periodInDays} days
        </h1>
        <div className="flex items-center justify-center gap-1.5 mt-3 mb-5">
          <p className="text-sm text-muted-foreground">Low chances of getting pregnant</p>
          <Info size={14} className="text-muted-foreground" />
        </div>
        <button className="dc-btn-primary !rounded-full !px-8 !py-3 text-sm">
          Log period
        </button>
      </motion.div>

      {/* My Daily Insights */}
      <div className="mt-8 px-5">
        <h3 className="font-semibold text-base mb-4">My daily insights</h3>
        <div className="flex gap-3 overflow-x-auto pb-3 -mx-1 px-1 scrollbar-hide">
          {/* Log symptoms card */}
          <motion.div
            className="flex-shrink-0 w-36 h-44 dc-glass-strong rounded-2xl p-4 flex flex-col items-center justify-center gap-3"
            whileHover={{ scale: 1.03 }}
          >
            <p className="text-xs font-semibold text-center">Log your symptoms</p>
            <div className="w-10 h-10 rounded-full bg-dc-pink flex items-center justify-center">
              <Plus size={20} className="text-dc-pink-deep" />
            </div>
          </motion.div>

          {/* Insight cards */}
          {[
            { title: "Mood & Energy Tracker", bg: "from-dc-lavender to-dc-pink", emoji: "🌸" },
            { title: "Relationships and Mood Swings", bg: "from-dc-coral/30 to-dc-peach", emoji: "💫" },
            { title: "Let's talk about discharge", bg: "from-dc-teal-light to-dc-lavender", emoji: "🦋" },
          ].map(({ title, bg, emoji }) => (
            <motion.div
              key={title}
              className={`flex-shrink-0 w-40 h-44 rounded-2xl p-4 flex flex-col justify-between bg-gradient-to-br ${bg} border border-white/40`}
              whileHover={{ scale: 1.03 }}
            >
              <p className="text-xs font-bold text-foreground leading-tight">{title}</p>
              <span className="text-3xl self-end">{emoji}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sleep & Reports */}
      <div className="mt-6 mx-5">
        <motion.div
          className="rounded-2xl p-5 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, hsl(270 50% 35%), hsl(330 40% 30%))" }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {/* Sparkle decorations */}
          <div className="absolute top-3 right-8 text-white/30 dc-sparkle">✦</div>
          <div className="absolute top-6 right-20 text-white/20 dc-sparkle" style={{ animationDelay: "0.5s" }}>✦</div>
          <div className="absolute bottom-8 left-10 text-white/15 dc-sparkle" style={{ animationDelay: "1s" }}>✦</div>

          <div className="flex gap-2 mb-4">
            <button className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-white text-xs font-medium">
              <Moon size={12} /> Sleep
            </button>
            <button className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1.5 text-white text-xs font-medium">
              <FileText size={12} /> Reports
            </button>
          </div>
          <p className="text-white/80 text-xs leading-relaxed">
            Track your sleep patterns and view detailed cycle reports to better understand your body.
          </p>
          <button className="mt-3 flex items-center gap-1 text-white text-xs font-semibold">
            Explore <ChevronRight size={14} />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

const PlaceholderSection = ({ title }: { title: string }) => (
  <div className="flex-1 flex items-center justify-center pb-24">
    <div className="text-center">
      <h2 className="dc-heading text-xl font-semibold mb-2">{title}</h2>
      <p className="text-sm text-muted-foreground">Coming soon ✨</p>
    </div>
  </div>
);

const NAV_ITEMS = [
  { icon: CalendarDays, label: "Today" },
  { icon: Lightbulb, label: "Insights" },
  { icon: Heart, label: "Health Tips" },
  { icon: MessageCircle, label: "Messages" },
  { icon: Settings, label: "Settings" },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Today");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [periodDates, setPeriodDates] = useState<Date[]>([]);

  const togglePeriodDate = (date: Date) => {
    setPeriodDates((prev) =>
      prev.some((d) => isSameDay(d, date))
        ? prev.filter((d) => !isSameDay(d, date))
        : [...prev, date]
    );
  };

  return (
    <div className="min-h-screen dc-gradient-warm flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="flex-1 flex flex-col"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "Today" && <TodaySection onOpenCalendar={() => setCalendarOpen(true)} />}
          {activeTab !== "Today" && <PlaceholderSection title={activeTab} />}
        </motion.div>
      </AnimatePresence>

      <PeriodCalendar
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        periodDates={periodDates}
        onTogglePeriodDate={togglePeriodDate}
      />

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 dc-glass-strong border-t border-white/30 z-50">
        <div className="max-w-lg mx-auto flex justify-around py-2.5 px-2">
          {NAV_ITEMS.map(({ icon: Icon, label }) => {
            const isActive = activeTab === label;
            return (
              <button
                key={label}
                onClick={() => setActiveTab(label)}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all ${
                  isActive ? "text-dc-pink-deep" : "text-muted-foreground"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
                <span className={`text-[9px] ${isActive ? "font-bold" : "font-medium"}`}>{label}</span>
                {isActive && (
                  <motion.div
                    className="w-1 h-1 rounded-full bg-dc-pink-deep"
                    layoutId="navDot"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
