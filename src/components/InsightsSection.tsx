import { useMemo } from "react";
import { motion } from "framer-motion";
import { Info, CheckCircle, AlertTriangle, Heart, Shield, Stethoscope } from "lucide-react";
import { differenceInCalendarDays, format } from "date-fns";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer, Label
} from "recharts";

interface InsightsSectionProps {
  periodDates: Date[];
}

const PERIOD_DURATION_DEFAULT = 5;

const healthTopics = [
  {
    icon: "🔄",
    title: "Normal Cycle",
    desc: "A healthy cycle lasts 21–35 days. Variations within this range are perfectly normal.",
    color: "bg-dc-lavender",
    border: "border-dc-lavender-medium",
  },
  {
    icon: "🩸",
    title: "Period Duration",
    desc: "Periods typically last 2–8 days. Flow can vary from light to heavy across days.",
    color: "bg-dc-pink",
    border: "border-dc-pink-medium",
  },
  {
    icon: "🌙",
    title: "Cycle Phases",
    desc: "Your cycle has 4 phases: Menstrual → Follicular → Ovulation → Luteal. Each affects energy & mood differently.",
    color: "bg-dc-lavender",
    border: "border-dc-lavender-medium",
  },
  {
    icon: "😣",
    title: "Common Symptoms",
    desc: "Cramps, mood swings, bloating, breast tenderness and fatigue are common and usually manageable.",
    color: "bg-dc-peach",
    border: "border-dc-pink-medium",
  },
  {
    icon: "⚠️",
    title: "PCOS",
    desc: "Polycystic Ovary Syndrome causes irregular periods, acne, and weight gain. Affects 1 in 10 women.",
    color: "bg-dc-pink",
    border: "border-dc-coral",
  },
  {
    icon: "💜",
    title: "Endometriosis",
    desc: "Tissue similar to the uterine lining grows outside the uterus, causing severe pain and heavy bleeding.",
    color: "bg-dc-lavender",
    border: "border-dc-lavender-deep",
  },
  {
    icon: "🔴",
    title: "Fibroids",
    desc: "Non-cancerous growths in the uterus that can cause heavy, prolonged periods and pelvic pressure.",
    color: "bg-dc-pink",
    border: "border-dc-pink-medium",
  },
  {
    icon: "😔",
    title: "PMS",
    desc: "Premenstrual Syndrome causes mood changes, irritability and cravings 1–2 weeks before your period.",
    color: "bg-dc-peach",
    border: "border-dc-pink-medium",
  },
  {
    icon: "💊",
    title: "Contraception",
    desc: "Hormonal contraceptives can regulate periods, reduce cramps and manage conditions like PCOS.",
    color: "bg-dc-teal-light",
    border: "border-dc-teal",
  },
  {
    icon: "💕",
    title: "Sex During Period",
    desc: "Safe for most people. May even help relieve cramps. Use protection to prevent infections & pregnancy.",
    color: "bg-dc-pink",
    border: "border-dc-pink-medium",
  },
  {
    icon: "🩺",
    title: "When to See a Doctor",
    desc: "Consult a doctor for irregular cycles, very painful periods, extremely heavy bleeding or periods lasting >8 days.",
    color: "bg-dc-lavender",
    border: "border-dc-coral",
  },
];

const InsightsSection = ({ periodDates }: InsightsSectionProps) => {
  const sorted = useMemo(
    () => [...periodDates].sort((a, b) => a.getTime() - b.getTime()),
    [periodDates]
  );

  const cycles = useMemo(() => {
    if (sorted.length < 2) return [];
    const result: { start: Date; length: number }[] = [];
    for (let i = 1; i < sorted.length; i++) {
      const len = differenceInCalendarDays(sorted[i], sorted[i - 1]);
      if (len > 15 && len < 60) {
        result.push({ start: sorted[i - 1], length: len });
      }
    }
    return result;
  }, [sorted]);

  const cycleVariation = useMemo(() => {
    if (cycles.length < 2) return null;
    const min = Math.min(...cycles.map((c) => c.length));
    const max = Math.max(...cycles.map((c) => c.length));
    return { min, max };
  }, [cycles]);

  const isNormal = (len: number) => len >= 21 && len <= 35;

  const chartData = useMemo(
    () =>
      cycles.map((c) => ({
        date: format(c.start, "MMM dd"),
        length: c.length,
      })),
    [cycles]
  );

  const hasData = sorted.length >= 2 && cycles.length > 0;

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <div className="px-5 pt-6 pb-3">
        <h2 className="dc-heading text-lg font-semibold">Insights</h2>
      </div>

      {/* Cycle Data Section */}
      {hasData && (
        <>
          <motion.div
            className="mx-5 mt-2 dc-glass-strong rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="font-bold text-base mb-4">My cycles</h3>
            <div className="space-y-0">
              <div className="flex items-center justify-between py-3 border-b border-border/30">
                <div>
                  <p className="text-xs text-muted-foreground">Previous cycle length</p>
                  <p className="text-xl font-bold mt-0.5">{cycles[cycles.length - 1].length} days</p>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-500 fill-green-500" />
                  <span className="text-xs font-bold">
                    {isNormal(cycles[cycles.length - 1].length) ? "NORMAL" : "IRREGULAR"}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border/30">
                <div>
                  <p className="text-xs text-muted-foreground">Previous period length</p>
                  <p className="text-xl font-bold mt-0.5">{PERIOD_DURATION_DEFAULT} days</p>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={18} className="text-green-500 fill-green-500" />
                  <span className="text-xs font-bold">NORMAL</span>
                </div>
              </div>
              {cycleVariation && (
                <div className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Cycle length variation</p>
                    <p className="text-xl font-bold mt-0.5">
                      {cycleVariation.min}-{cycleVariation.max} days
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-500 fill-green-500" />
                    <span className="text-xs font-bold">
                      {cycleVariation.max - cycleVariation.min <= 7 ? "REGULAR" : "IRREGULAR"}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-bold text-base mb-1">Cycle trends</h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Your last {cycles.length} cycle{cycles.length > 1 ? "s" : ""} —{" "}
              <span className="font-bold text-foreground">
                {cycles.every((c) => isNormal(c.length)) ? "normal" : "mixed"}
              </span>{" "}
              range.
            </p>
            <div className="w-full h-44">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 85%)" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: "hsl(0 0% 50%)" }} axisLine={false} tickLine={false}>
                    <Label value="Cycle start" position="bottom" offset={5} style={{ fontSize: 10, fill: "hsl(0 0% 60%)" }} />
                  </XAxis>
                  <YAxis domain={[15, 45]} tick={{ fontSize: 10, fill: "hsl(0 0% 50%)" }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ fontSize: 12, borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                    formatter={(value: number) => [`${value} days`, "Cycle length"]}
                  />
                  <ReferenceLine y={21} stroke="hsl(0 0% 80%)" strokeDasharray="4 4" />
                  <ReferenceLine y={35} stroke="hsl(0 0% 80%)" strokeDasharray="4 4" />
                  <Line
                    type="monotone"
                    dataKey="length"
                    stroke="hsl(330 70% 60%)"
                    strokeWidth={2.5}
                    dot={{ r: 5, fill: "hsl(330 70% 60%)", stroke: "hsl(330 70% 60%)" }}
                    activeDot={{ r: 7 }}
                  />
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

      {/* Health Knowledge Section */}
      <div className="px-5 mt-6 mb-3">
        <h3 className="dc-heading text-base font-semibold">Health Knowledge 💡</h3>
        <p className="text-xs text-muted-foreground mt-1">Essential info about your cycle & reproductive health</p>
      </div>

      <div className="px-5 space-y-3 pb-4">
        {healthTopics.map((topic, i) => (
          <motion.div
            key={topic.title}
            className={`${topic.color} rounded-2xl p-4 border ${topic.border}`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl mt-0.5 shrink-0">{topic.icon}</span>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm text-foreground">{topic.title}</h4>
                <p className="text-xs text-foreground/70 leading-relaxed mt-1">{topic.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSection;
