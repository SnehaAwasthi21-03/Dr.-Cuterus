import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Search, User } from "lucide-react";
import { differenceInCalendarDays, format } from "date-fns";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer, Label
} from "recharts";
import HealthKnowledgeSection from "./HealthKnowledgeSection";
import BacterialHealthSection from "./BacterialHealthSection";
import LifeStagesSection from "./LifeStagesSection";
import DischargeDecoderSection from "./DischargeDecoderSection";

interface InsightsSectionProps {
  periodDates: Date[];
}

const PERIOD_DURATION_DEFAULT = 5;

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
  const [searchQuery, setSearchQuery] = useState("");
  

  // Determine which sections match the search
  const q = searchQuery.toLowerCase().trim();
  const sectionMatches = useMemo(() => {
    if (!q) return { cycles: true, knowledge: true, bacterial: true, discharge: true, lifeStages: true };
    const keywords: Record<string, string[]> = {
      cycles: ["cycle", "period", "trend", "length", "irregular", "normal", "variation"],
      knowledge: ["menstrual", "hormone", "symptom", "nutrition", "hygiene", "fertility", "pregnancy", "sexual", "contraception", "menopause", "discharge", "pcos", "fibroid", "heavy", "absent", "doctor", "mental", "skin", "yeast", "uti", "bv", "basics"],
      bacterial: ["bacteria", "intimate", "infection", "vaginal", "ph", "probiotic", "lactobacillus"],
      discharge: ["discharge", "hygiene", "clean", "soap", "douche", "underwear"],
      lifeStages: ["puberty", "teen", "pregnancy", "menopause", "postpartum", "aging", "life stage", "adolescent"],
    };
    return {
      cycles: keywords.cycles.some(k => k.includes(q) || q.includes(k)),
      knowledge: keywords.knowledge.some(k => k.includes(q) || q.includes(k)),
      bacterial: keywords.bacterial.some(k => k.includes(q) || q.includes(k)),
      discharge: keywords.discharge.some(k => k.includes(q) || q.includes(k)),
      lifeStages: keywords.lifeStages.some(k => k.includes(q) || q.includes(k)),
    };
  }, [q]);

  const anyMatch = !q || Object.values(sectionMatches).some(v => v);

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Header with profile & search */}
      <div className="px-5 pt-6 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-primary/80 to-accent/60 flex items-center justify-center shadow-md">
            <User size={18} className="text-primary-foreground" />
          </div>
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search health topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl dc-glass-strong border border-border/30 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        {/* Section intro below search */}
        <div className="mt-4">
          <h2 className="text-xl font-extrabold tracking-tight dc-text-gradient leading-tight">Insights</h2>
          <p className="text-[11px] text-muted-foreground mt-0.5 italic">
            Your health knowledge hub — cycles, wellness & more ✨
          </p>
        </div>

        {/* No results */}
        {q && !anyMatch && (
          <div className="mt-6 text-center py-8">
            <p className="text-3xl mb-2">🔍</p>
            <p className="text-sm font-semibold text-muted-foreground">No topics found for "{searchQuery}"</p>
            <p className="text-xs text-muted-foreground mt-1">Try searching for cycles, hormones, discharge, hygiene...</p>
          </div>
        )}
      </div>

      {/* Cycle Data Section */}
      {hasData && (!q || sectionMatches.cycles) && (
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
      {(!q || sectionMatches.knowledge) && (
        <HealthKnowledgeSection searchQuery={searchQuery} />
      )}

      {/* Bacterial & Intimate Health */}
      {(!q || sectionMatches.bacterial) && (
        <BacterialHealthSection searchQuery={searchQuery} />
      )}

      {/* Discharge Decoder */}
      {(!q || sectionMatches.discharge) && (
        <DischargeDecoderSection />
      )}

      {/* Life Stages Section */}
      {(!q || sectionMatches.lifeStages) && (
        <>
          <div className="px-5 mt-6 mb-3">
            <h3 className="dc-heading text-base font-semibold">Life Stages 🌿</h3>
            <p className="text-xs text-muted-foreground mt-1">Understanding your body through every phase of life</p>
          </div>
          <LifeStagesSection searchQuery={searchQuery} />
        </>
      )}
    </div>
  );
};

export default InsightsSection;
