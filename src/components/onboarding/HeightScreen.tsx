import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollPicker from "./ScrollPicker";

const HeightScreen = ({ onNext }: { onNext: () => void }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("imperial");
  const [cm, setCm] = useState(165);
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(5);

  const cmRange = Array.from({ length: 101 }, (_, i) => 120 + i);
  const feetRange = Array.from({ length: 5 }, (_, i) => 3 + i);
  const inchRange = Array.from({ length: 12 }, (_, i) => i);

  const displayValue = unit === "imperial" ? `${feet}' ${inches}"` : `${cm} cm`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen dc-gradient-warm flex flex-col px-6 pt-10 pb-8"
    >
      {/* Icon */}
      <motion.div
        initial={{ scale: 0, rotate: 15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="mx-auto mb-4"
      >
        <div className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, rgba(200,162,255,0.4), rgba(255,182,193,0.4))", backdropFilter: "blur(8px)" }}>
          <span className="text-3xl">📏</span>
        </div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="dc-heading text-xl font-bold text-center mb-1"
      >
        How tall are you?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground text-sm text-center mb-4"
      >
        Height helps us calculate your health metrics
      </motion.p>

      {/* Display badge */}
      <motion.div
        key={displayValue}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mx-auto mb-4 px-8 py-3 rounded-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(240,228,255,0.7), rgba(255,228,240,0.7))",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.5)",
          boxShadow: "0 4px 20px rgba(180,140,255,0.12)",
        }}
      >
        <span className="text-2xl font-bold text-foreground">{displayValue}</span>
      </motion.div>

      {/* Unit toggle */}
      <div className="flex justify-center mb-4">
        <div className="rounded-full p-1 flex gap-1"
          style={{ background: "rgba(240,228,255,0.4)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.3)" }}>
          {(["metric", "imperial"] as const).map((u) => (
            <button
              key={u}
              onClick={() => setUnit(u)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                unit === u ? "bg-white/80 shadow-md text-foreground" : "text-muted-foreground"
              }`}
            >
              {u === "metric" ? "cm" : "ft / in"}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll Pickers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex-1 flex items-center justify-center max-w-[340px] mx-auto w-full"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={unit}
            initial={{ opacity: 0, x: unit === "metric" ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: unit === "metric" ? 20 : -20 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {unit === "metric" ? (
              <ScrollPicker items={cmRange} selected={cm} onSelect={(v) => setCm(v as number)} suffix="cm" />
            ) : (
              <div className="flex gap-4 w-full">
                <div className="flex-1">
                  <div className="text-center mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Feet</span>
                  </div>
                  <ScrollPicker items={feetRange} selected={feet} onSelect={(v) => setFeet(v as number)} suffix="ft" />
                </div>
                <div className="w-px self-stretch my-8 rounded-full" style={{ background: "linear-gradient(to bottom, transparent, rgba(219,112,147,0.2), transparent)" }} />
                <div className="flex-1">
                  <div className="text-center mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Inches</span>
                  </div>
                  <ScrollPicker items={inchRange} selected={inches} onSelect={(v) => setInches(v as number)} suffix="in" />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileTap={{ scale: 0.97 }}
        onClick={onNext}
        className="w-full dc-btn-primary text-sm mt-4"
      >
        Next
      </motion.button>
    </motion.div>
  );
};

export default HeightScreen;
