import { useMemo } from "react";
import { motion } from "framer-motion";
import { Info, CheckCircle } from "lucide-react";
import { differenceInCalendarDays, format, isSameDay } from "date-fns";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer, Label
} from "recharts";

interface InsightsSectionProps {
  periodDates: Date[];
}

const CYCLE_LENGTH_DEFAULT = 28;
const PERIOD_DURATION_DEFAULT = 5;

const InsightsSection = ({ periodDates }: InsightsSectionProps) => {
  const sorted = useMemo(
    () => [...periodDates].sort((a, b) => a.getTime() - b.getTime()),
    [periodDates]
  );

  // Calculate cycles from sorted period start dates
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

      {!hasData ? (
        <div className="mx-5 mt-4 dc-glass-strong rounded-2xl p-8 text-center">
          <p className="text-3xl mb-3">📊</p>
          <h3 className="font-bold text-base mb-2">No cycle data yet</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Log at least 2 period start dates in the calendar to see your cycle insights and trends.
          </p>
        </div>
      ) : (
        <>
          {/* My Cycles Card */}
          <motion.div
            className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="font-bold text-base mb-4">My cycles</h3>
            <div className="space-y-0">
              {/* Previous cycle length */}
              <div className="flex items-center justify-between py-4 border-b border-border/30">
                <div>
                  <p className="text-xs text-muted-foreground">Previous cycle length</p>
                  <p className="text-xl font-bold mt-0.5">{cycles[cycles.length - 1].length} days</p>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-500 fill-green-500" />
                  <span className="text-xs font-bold">
                    {isNormal(cycles[cycles.length - 1].length) ? "NORMAL" : "IRREGULAR"}
                  </span>
                  <Info size={16} className="text-muted-foreground" />
                </div>
              </div>

              {/* Previous period length */}
              <div className="flex items-center justify-between py-4 border-b border-border/30">
                <div>
                  <p className="text-xs text-muted-foreground">Previous period length</p>
                  <p className="text-xl font-bold mt-0.5">{PERIOD_DURATION_DEFAULT} days</p>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={20} className="text-green-500 fill-green-500" />
                  <span className="text-xs font-bold">NORMAL</span>
                  <Info size={16} className="text-muted-foreground" />
                </div>
              </div>

              {/* Cycle length variation */}
              {cycleVariation && (
                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Cycle length variation</p>
                    <p className="text-xl font-bold mt-0.5">
                      {cycleVariation.min}-{cycleVariation.max} days
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={20} className="text-green-500 fill-green-500" />
                    <span className="text-xs font-bold">
                      {cycleVariation.max - cycleVariation.min <= 7 ? "REGULAR" : "IRREGULAR"}
                    </span>
                    <Info size={16} className="text-muted-foreground" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Cycle Trends Chart */}
          <motion.div
            className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-base">Cycle trends</h3>
              <Info size={16} className="text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Your last {cycles.length} complete cycle{cycles.length > 1 ? "s were" : " was"} within the{" "}
              <span className="font-bold text-foreground">
                {cycles.every((c) => isNormal(c.length)) ? "normal" : "mixed"}
              </span>{" "}
              range. See the graph below for your cycle trend.
            </p>

            <div className="w-full h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 85%)" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: "hsl(0 0% 50%)" }}
                    axisLine={false}
                    tickLine={false}
                  >
                    <Label value="Cycle start date" position="bottom" offset={5} style={{ fontSize: 10, fill: "hsl(0 0% 60%)" }} />
                  </XAxis>
                  <YAxis
                    domain={[15, 45]}
                    tick={{ fontSize: 10, fill: "hsl(0 0% 50%)" }}
                    axisLine={false}
                    tickLine={false}
                  >
                    <Label value="Cycle length, days" angle={-90} position="insideLeft" offset={20} style={{ fontSize: 10, fill: "hsl(0 0% 60%)" }} />
                  </YAxis>
                  <Tooltip
                    contentStyle={{ fontSize: 12, borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                    formatter={(value: number) => [`${value} days`, "Cycle length"]}
                  />
                  {/* Normal range band */}
                  <ReferenceLine y={21} stroke="hsl(0 0% 80%)" strokeDasharray="4 4" />
                  <ReferenceLine y={35} stroke="hsl(0 0% 80%)" strokeDasharray="4 4" />
                  <Line
                    type="monotone"
                    dataKey="length"
                    stroke="hsl(0 0% 30%)"
                    strokeWidth={2.5}
                    dot={{ r: 5, fill: "hsl(0 0% 25%)", stroke: "hsl(0 0% 25%)" }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <div className="w-4 h-3 rounded-sm bg-muted" />
              <span className="text-[10px] text-muted-foreground">Within a normal range (21-35 days)</span>
            </div>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default InsightsSection;
