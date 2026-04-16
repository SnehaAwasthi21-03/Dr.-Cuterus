import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays, Lightbulb, Heart, MessageCircle, Settings,
  Calendar, Info, Plus, CheckCircle
} from "lucide-react";
import cardMoodEnergy from "@/assets/card-mood-energy.jpg";
import cardMoodSwings from "@/assets/card-mood-swings.jpg";
import cardDischarge from "@/assets/card-discharge.jpg";
import cardSleep from "@/assets/card-sleep.jpg";
import cardNutrition from "@/assets/card-nutrition.jpg";
import cardHydration from "@/assets/card-hydration.jpg";
import cardMindfulness from "@/assets/card-mindfulness.jpg";
import { isSameDay, differenceInCalendarDays, format } from "date-fns";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer, Label
} from "recharts";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Calendar as ShadcnCalendar } from "./ui/calendar";
import { cn } from "@/lib/utils";
import SettingsSection from "./SettingsSection";
import { User } from "lucide-react";
import DrCuterusLogo from "./DrCuterusLogo";
import PeriodCalendar from "./PeriodCalendar";
import InsightsSection from "./InsightsSection";
import MessagesSection from "./MessagesSection";
import HealthTipsSection from "./HealthTipsSection";
import CycleSummaryCard from "./CycleSummaryCard";
import InlineCalendar from "./InlineCalendar";
import SymptomsMoodTracker from "./SymptomsMoodTracker";
import DailyWellnessLog from "./DailyWellnessLog";

const CYCLE_LENGTH_DEFAULT = 28;

const TodaySection = ({ onOpenCalendar, periodDates, onTogglePeriodDate, onNavigateToSettings }: { onOpenCalendar: () => void; periodDates: Date[]; onTogglePeriodDate: (date: Date) => void; onNavigateToSettings: () => void }) => {
  const [showLogCalendar, setShowLogCalendar] = useState(false);
  const today = new Date();
  const periodInDays = 10;
  const todayDate = today.getDate();
  const monthName = today.toLocaleString("default", { month: "long" });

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

  const cycleVariation = useMemo(() => {
    if (cycles.length < 2) return null;
    const min = Math.min(...cycles.map((c) => c.length));
    const max = Math.max(...cycles.map((c) => c.length));
    return { min, max };
  }, [cycles]);

  const isNormal = (len: number) => len >= 21 && len <= 35;

  const chartData = useMemo(
    () => cycles.map((c) => ({ date: format(c.start, "MMM dd"), length: c.length })),
    [cycles]
  );

  const hasData = sorted.length >= 2 && cycles.length > 0;

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-3">
        <button onClick={onNavigateToSettings}>
          <Avatar className="w-10 h-10 border-2 border-dc-pink cursor-pointer hover:scale-105 transition-transform">
            <AvatarFallback className="bg-dc-lavender">
              <User size={18} className="text-dc-pink-deep" />
            </AvatarFallback>
          </Avatar>
        </button>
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

      {/* Period Countdown Card */}
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-3xl p-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-sm text-foreground font-semibold mb-1">Period in</p>
        <h1 className="text-6xl font-black dc-text-gradient leading-tight">
          {periodInDays} days
        </h1>
        <div className="flex items-center justify-center gap-1.5 mt-3 mb-5">
          <p className="text-sm text-muted-foreground">Low chances of getting pregnant</p>
          <Info size={14} className="text-muted-foreground" />
        </div>
        <button onClick={() => setShowLogCalendar((v) => !v)} className="dc-btn-primary !rounded-full !px-8 !py-3 text-sm">
          {showLogCalendar ? "Done" : "Log period"}
        </button>
      </motion.div>

      {/* Cycle Summary Card */}
      <CycleSummaryCard periodDates={periodDates} />

      {/* Period Log Calendar - shown when Log period is clicked */}
      <AnimatePresence>
        {showLogCalendar && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden mx-5 mt-4"
          >
            <div className="dc-glass-strong rounded-2xl p-4">
              <p className="text-xs font-semibold text-center mb-2">Tap dates to log your period days</p>
              <ShadcnCalendar
                mode="multiple"
                selected={periodDates}
                onSelect={(dates) => {
                  if (!dates) return;
                  // Find added or removed date
                  const added = dates.find((d) => !periodDates.some((p) => isSameDay(p, d)));
                  const removed = periodDates.find((p) => !dates.some((d) => isSameDay(d, p)));
                  if (added) onTogglePeriodDate(added);
                  else if (removed) onTogglePeriodDate(removed);
                }}
                className={cn("p-3 pointer-events-auto w-full")}
                classNames={{
                  months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                  month: "space-y-4 w-full",
                  table: "w-full border-collapse space-y-1",
                  head_row: "flex w-full",
                  head_cell: "text-muted-foreground rounded-md w-full font-normal text-[0.8rem]",
                  row: "flex w-full mt-2",
                  cell: "h-9 w-full text-center text-sm p-0 relative",
                  day: "h-9 w-9 p-0 font-normal mx-auto aria-selected:opacity-100 hover:bg-primary/10 rounded-full flex items-center justify-center transition-colors",
                  day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                  day_today: "ring-1 ring-primary",
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Symptoms & Mood Tracker */}
      <div id="symptoms-tracker">
        <SymptomsMoodTracker />
      </div>

      {/* Daily Wellness Log */}
      <div id="wellness-log">
        <DailyWellnessLog />
      </div>

      {/* My Daily Insights */}
      <div className="mt-8 px-5">
        <h3 className="font-semibold text-base mb-4 text-foreground">My daily insights</h3>
        <div className="flex gap-3 overflow-x-auto pb-3 -mx-1 px-1 scrollbar-hide">
          {/* Log symptoms card */}
          <motion.div
            className="flex-shrink-0 w-36 h-40 dc-glass-strong rounded-2xl p-3 flex flex-col items-center justify-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.03 }}
            onClick={() => document.getElementById('symptoms-tracker')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <p className="text-[10px] font-semibold text-center leading-tight text-foreground">Log your symptoms</p>
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <Plus size={16} className="text-dc-pink-deep" />
            </div>
          </motion.div>

          {/* Insight cards with images */}
          {[
            { title: "Mood & Energy", img: cardMoodEnergy, thought: "Your energy peaks mid-cycle — plan big tasks then!" },
            { title: "Mood Swings", img: cardMoodSwings, thought: "Hormonal shifts are normal. Be gentle with yourself 💛" },
            { title: "Discharge Guide", img: cardDischarge, thought: "Discharge changes throughout your cycle — it's healthy!" },
            { title: "Sleep Quality", img: cardSleep, thought: "Progesterone rises before your period, affecting sleep 🌙" },
            { title: "Nutrition Tips", img: cardNutrition, thought: "Iron-rich foods help replenish what you lose during periods 🥬" },
            { title: "Hydration", img: cardHydration, thought: "Staying hydrated eases bloating and cramps 💧" },
            { title: "Mindfulness", img: cardMindfulness, thought: "5 min of deep breathing can reduce PMS anxiety 🧘" },
          ].map(({ title, img, thought }) => (
            <motion.div
              key={title}
              className="flex-shrink-0 w-36 h-40 rounded-2xl overflow-hidden relative"
              whileHover={{ scale: 1.03 }}
            >
              <img src={img} alt={title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-2 left-2.5 right-2 z-10">
                <p className="text-[10px] font-bold text-white leading-tight">{title}</p>
                <p className="text-[8px] text-white/80 leading-snug mt-0.5">{thought}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upcoming Predictions */}
      <div className="mt-6 mx-5">
        <motion.div
          className="dc-glass-strong rounded-2xl p-5"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="font-bold text-base mb-4 text-foreground">Upcoming Predictions</h3>
          <div className="flex items-center gap-4">
            {/* Donut Chart */}
            <div className="relative w-32 h-32 flex-shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {/* Menstrual - dark/black */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(0 0% 20%)" strokeWidth="12"
                  strokeDasharray={`${0.18 * 251.3} ${251.3 - 0.18 * 251.3}`} strokeDashoffset="0" strokeLinecap="round" />
                {/* Follicular - light pink */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(340 80% 85%)" strokeWidth="12"
                  strokeDasharray={`${0.32 * 251.3} ${251.3 - 0.32 * 251.3}`} strokeDashoffset={`${-0.18 * 251.3}`} strokeLinecap="round" />
                {/* Ovulatory - pink */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(340 70% 65%)" strokeWidth="12"
                  strokeDasharray={`${0.14 * 251.3} ${251.3 - 0.14 * 251.3}`} strokeDashoffset={`${-0.50 * 251.3}`} strokeLinecap="round" />
                {/* Luteal - orange */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(30 85% 55%)" strokeWidth="12"
                  strokeDasharray={`${0.36 * 251.3} ${251.3 - 0.36 * 251.3}`} strokeDashoffset={`${-0.64 * 251.3}`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black">4</span>
                <span className="text-[9px] font-semibold text-muted-foreground tracking-wider">PHASES</span>
              </div>
            </div>

            {/* Phase list */}
            <div className="flex-1 space-y-2.5">
              <p className="text-xs text-muted-foreground leading-snug mb-3">
                Your cycle is expected to transition into the Follicular phase in 4 days.
              </p>
              {[
                { name: "Follicular", color: "bg-dc-pink-medium", info: "In 4 Days" },
                { name: "Ovulatory", color: "bg-primary", info: "In 12 Days" },
                { name: "Luteal", color: "bg-dc-gold", info: "In 15 Days" },
                { name: "Menstrual", color: "bg-foreground", info: "Current", isCurrent: true },
              ].map(({ name, color, info, isCurrent }) => (
                <div key={name} className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
                  <span className="text-xs font-semibold flex-1 text-foreground">{name}</span>
                  <span className={`text-[10px] font-medium ${isCurrent ? "text-dc-pink-deep" : "text-muted-foreground"}`}>{info}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Daily Routine Symptoms */}
      <div className="mt-4 mx-5 mb-4">
        <motion.div
          className="dc-glass-strong rounded-2xl p-5"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="font-bold text-base mb-4 text-foreground">Daily Routine Symptoms</h3>
          <div className="space-y-3">
            {[
              { emoji: "💧", title: "Light Spotting", desc: "Typical for early luteal" },
              { emoji: "😐", title: "Mild Mood Swings", desc: "Hormonal shift detected" },
              { emoji: "🤕", title: "Cramps", desc: "Lower abdomen discomfort" },
              { emoji: "😴", title: "Fatigue", desc: "Low energy throughout the day" },
              { emoji: "🍫", title: "Cravings", desc: "Sugar & comfort food urges" },
              { emoji: "💆", title: "Headache", desc: "Mild tension headache" },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                  <span className="text-lg">{emoji}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{title}</p>
                  <p className="text-[10px] text-muted-foreground">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* My Cycles & Trends */}
      {hasData && (
        <>
          <motion.div
            className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="font-bold text-base mb-4 text-foreground">My cycles</h3>
            <div className="space-y-0">
              <div className="flex items-center justify-between py-4 border-b border-border/30">
                <div>
                  <p className="text-xs text-muted-foreground">Previous cycle length</p>
                  <p className="text-xl font-bold mt-0.5 text-foreground">{cycles[cycles.length - 1].length} days</p>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-500 fill-green-500" />
                  <span className="text-xs font-bold">
                    {isNormal(cycles[cycles.length - 1].length) ? "NORMAL" : "IRREGULAR"}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-border/30">
                <div>
                  <p className="text-xs text-muted-foreground">Average cycle length</p>
                  <p className="text-xl font-bold mt-0.5 text-foreground">{avgCycleLength} days</p>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-500 fill-green-500" />
                  <span className="text-xs font-bold">
                    {isNormal(avgCycleLength) ? "NORMAL" : "IRREGULAR"}
                  </span>
                </div>
              </div>
              {cycleVariation && (
                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Cycle length variation</p>
                    <p className="text-xl font-bold mt-0.5 text-foreground">{cycleVariation.min}-{cycleVariation.max} days</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-500 fill-green-500" />
                    <span className="text-xs font-bold">
                      {cycleVariation.max - cycleVariation.min <= 7 ? "REGULAR" : "IRREGULAR"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            className="mx-5 mt-4 mb-4 dc-glass-strong rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h3 className="font-bold text-base mb-2 text-foreground">Cycle trends</h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Your last {cycles.length} cycle{cycles.length > 1 ? "s" : ""} tracked below.
            </p>
            <div className="w-full h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 85%)" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: "hsl(0 0% 50%)" }} axisLine={false} tickLine={false}>
                    <Label value="Cycle start" position="bottom" offset={5} style={{ fontSize: 10, fill: "hsl(0 0% 60%)" }} />
                  </XAxis>
                  <YAxis domain={[15, 45]} tick={{ fontSize: 10, fill: "hsl(0 0% 50%)" }} axisLine={false} tickLine={false}>
                    <Label value="Days" angle={-90} position="insideLeft" offset={20} style={{ fontSize: 10, fill: "hsl(0 0% 60%)" }} />
                  </YAxis>
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} formatter={(value: number) => [`${value} days`, "Cycle length"]} />
                  <ReferenceLine y={21} stroke="hsl(0 0% 80%)" strokeDasharray="4 4" />
                  <ReferenceLine y={35} stroke="hsl(0 0% 80%)" strokeDasharray="4 4" />
                  <Line type="monotone" dataKey="length" stroke="hsl(340 70% 55%)" strokeWidth={2.5} dot={{ r: 5, fill: "hsl(340 70% 55%)", stroke: "hsl(340 70% 55%)" }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-4 h-3 rounded-sm bg-muted" />
              <span className="text-[10px] text-muted-foreground">Normal range (21-35 days)</span>
            </div>
          </motion.div>
        </>
      )}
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
  const [darkMode, setDarkMode] = useState(false);

  const togglePeriodDate = (date: Date) => {
    setPeriodDates((prev) =>
      prev.some((d) => isSameDay(d, date))
        ? prev.filter((d) => !isSameDay(d, date))
        : [...prev, date]
    );
  };

  return (
    <div className={`min-h-screen dc-gradient-warm flex flex-col ${darkMode ? "dark" : ""}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="flex-1 flex flex-col"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "Today" && <TodaySection onOpenCalendar={() => setCalendarOpen(true)} periodDates={periodDates} onTogglePeriodDate={togglePeriodDate} onNavigateToSettings={() => setActiveTab("Settings")} />}
          {activeTab === "Insights" && <InsightsSection periodDates={periodDates} />}
          {activeTab === "Health Tips" && <HealthTipsSection />}
          {activeTab === "Messages" && <MessagesSection />}
          {activeTab === "Settings" && <SettingsSection darkMode={darkMode} onDarkModeChange={setDarkMode} />}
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
