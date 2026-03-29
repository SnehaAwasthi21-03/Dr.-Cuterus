import { motion } from "framer-motion";
import { CheckCircle, AlertTriangle, AlertCircle } from "lucide-react";

type Status = "ok" | "warning" | "attention";

interface DischargeType {
  name: string;
  status: Status;
  statusText: string;
  color: string;
  emoji: string;
}

const DISCHARGE_TYPES: DischargeType[][] = [
  [
    { name: "Creamy white", status: "ok", statusText: "Usually OK", color: "bg-purple-300", emoji: "🤍" },
    { name: "Sticky white", status: "ok", statusText: "Usually OK", color: "bg-purple-300", emoji: "🤍" },
    { name: "Clear", status: "ok", statusText: "Usually OK", color: "bg-purple-200", emoji: "💧" },
    { name: "Clear watery", status: "ok", statusText: "Usually OK", color: "bg-purple-200", emoji: "💦" },
    { name: "Egg white", status: "ok", statusText: "Usually OK", color: "bg-purple-200", emoji: "🥚" },
  ],
  [
    { name: "Spotting", status: "warning", statusText: "Possible issue", color: "bg-red-200", emoji: "🔴" },
    { name: "Yellow", status: "warning", statusText: "Possible issue", color: "bg-yellow-200", emoji: "🟡" },
    { name: "No discharge", status: "warning", statusText: "Possible issue", color: "bg-gray-200", emoji: "⚪" },
  ],
  [
    { name: "Clumpy white", status: "attention", statusText: "Needs attention", color: "bg-red-100", emoji: "⚠️" },
    { name: "Green", status: "attention", statusText: "Needs attention", color: "bg-green-200", emoji: "🟢" },
    { name: "Gray", status: "attention", statusText: "Needs attention", color: "bg-gray-300", emoji: "🩶" },
  ],
];

const ROW_LABELS = ["Normal Types", "Monitor These", "See a Doctor"];

const StatusBadge = ({ status, text }: { status: Status; text: string }) => {
  if (status === "ok")
    return (
      <div className="flex items-center gap-1">
        <CheckCircle size={12} className="text-green-500 fill-green-500" />
        <span className="text-[9px] font-semibold text-green-700">{text}</span>
      </div>
    );
  if (status === "warning")
    return (
      <div className="flex items-center gap-1">
        <AlertTriangle size={12} className="text-amber-500 fill-amber-500" />
        <span className="text-[9px] font-semibold text-amber-700">{text}</span>
      </div>
    );
  return (
    <div className="flex items-center gap-1">
      <AlertCircle size={12} className="text-red-500 fill-red-500" />
      <span className="text-[9px] font-semibold text-red-700">{text}</span>
    </div>
  );
};

const CYCLE_DISCHARGE = [
  { phase: "Period", types: ["Brown", "Red", "Pink"], colors: ["🟤", "🔴", "🩷"] },
  { phase: "Out of period", types: ["White", "Cream", "Clear"], colors: ["🤍", "🧈", "💧"] },
  { phase: "Ovulation", types: ["Clear", "Whitish"], colors: ["💧", "🤍"] },
];

const DOS = [
  { icon: "🚿", text: "Cleaning with warm water" },
  { icon: "🧴", text: "pH-balanced hygiene products" },
  { icon: "👙", text: "Breathable underwear" },
];

const DONTS = [
  { icon: "🚫", text: "Douching" },
  { icon: "🧼", text: "Scented soap" },
  { icon: "❌", text: "Vaginal deodorants" },
];

const DischargeDecoderSection = () => {
  return (
    <div className="mt-6">
      <div className="px-5 mb-3">
        <h3 className="font-bold text-base">Discharge Decoder 🔍</h3>
        <p className="text-[11px] text-muted-foreground mt-1">Understand what your discharge is telling you</p>
      </div>

      {/* Discharge types - horizontal scrollable rows */}
      {DISCHARGE_TYPES.map((row, rowIdx) => (
        <div key={rowIdx} className="mb-3">
          <p className="px-5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            {ROW_LABELS[rowIdx]}
          </p>
          <div className="flex gap-2.5 overflow-x-auto px-5 pb-2 scrollbar-hide">
            {row.map((item) => (
              <motion.div
                key={item.name}
                className={`flex-shrink-0 w-28 rounded-2xl p-3 flex flex-col items-center gap-2 ${item.color} border border-white/50`}
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-[10px] font-bold text-foreground text-center leading-tight">{item.name}</p>
                <span className="text-2xl">{item.emoji}</span>
                <StatusBadge status={item.status} text={item.statusText} />
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      {/* Discharge throughout cycle */}
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-2xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h4 className="font-bold text-sm mb-3">Throughout your cycle</h4>
        <div className="space-y-2.5">
          {CYCLE_DISCHARGE.map(({ phase, types, colors }) => (
            <div key={phase} className="flex items-center gap-3 py-2 border-b border-border/20 last:border-0">
              <p className="text-xs font-semibold w-20 shrink-0">{phase}</p>
              <div className="flex gap-3">
                {types.map((t, i) => (
                  <div key={t} className="flex flex-col items-center gap-1">
                    <span className="text-lg">{colors[i]}</span>
                    <span className="text-[9px] text-muted-foreground font-medium">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Normal amount */}
      <motion.div
        className="mx-5 mt-3 dc-glass-strong rounded-2xl p-4 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-xs text-muted-foreground">Normal amount of discharge per day</p>
        <p className="text-lg font-bold mt-1">up to ~5 ml, or 1 teaspoon</p>
        <span className="text-2xl">🥄</span>
      </motion.div>

      {/* Do's and Don'ts */}
      <motion.div
        className="mx-5 mt-3 dc-glass-strong rounded-2xl p-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold mb-3">Do's</span>
            <div className="space-y-2.5">
              {DOS.map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-2">
                  <span className="text-sm">{icon}</span>
                  <p className="text-[11px] font-medium leading-tight">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold mb-3">Don'ts</span>
            <div className="space-y-2.5">
              {DONTS.map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-2">
                  <span className="text-sm">{icon}</span>
                  <p className="text-[11px] font-medium leading-tight">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DischargeDecoderSection;
