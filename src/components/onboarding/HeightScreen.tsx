import { useState } from "react";
import { motion } from "framer-motion";
import ScrollPicker from "./ScrollPicker";

const HeightScreen = ({ onNext }: { onNext: () => void }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("imperial");
  const [cm, setCm] = useState(165);
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(5);

  const cmRange = Array.from({ length: 101 }, (_, i) => 120 + i); // 120-220
  const feetRange = Array.from({ length: 5 }, (_, i) => 3 + i); // 3-7
  const inchRange = Array.from({ length: 12 }, (_, i) => i); // 0-11

  const displayValue =
    unit === "imperial" ? `${feet}' ${inches}"` : `${cm} cm`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen dc-gradient-warm flex flex-col px-6 pt-10 pb-8"
    >
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="dc-heading text-xl font-bold text-center mb-2"
      >
        How tall are you?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground text-sm text-center mb-4"
      >
        Scroll to select your height
      </motion.p>

      {/* Display */}
      <motion.div
        key={displayValue}
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="dc-glass rounded-2xl py-4 px-8 text-center mb-4"
      >
        <span className="text-3xl font-bold">{displayValue}</span>
      </motion.div>

      {/* Unit toggle */}
      <div className="flex justify-center mb-4">
        <div className="dc-glass rounded-full p-1 flex gap-1">
          {(["metric", "imperial"] as const).map((u) => (
            <button
              key={u}
              onClick={() => setUnit(u)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                unit === u ? "bg-white shadow-md text-foreground" : "text-muted-foreground"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll Pickers */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex-1 flex items-center justify-center max-w-[320px] mx-auto w-full"
      >
        {unit === "metric" ? (
          <ScrollPicker
            items={cmRange}
            selected={cm}
            onSelect={(v) => setCm(v as number)}
            suffix="cm"
          />
        ) : (
          <div className="flex gap-6 w-full">
            <div className="flex-1">
              <p className="text-center text-xs font-medium text-muted-foreground mb-2">Feet</p>
              <ScrollPicker
                items={feetRange}
                selected={feet}
                onSelect={(v) => setFeet(v as number)}
                suffix="ft"
              />
            </div>
            <div className="flex-1">
              <p className="text-center text-xs font-medium text-muted-foreground mb-2">Inches</p>
              <ScrollPicker
                items={inchRange}
                selected={inches}
                onSelect={(v) => setInches(v as number)}
                suffix="in"
              />
            </div>
          </div>
        )}
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        onClick={onNext}
        className="w-full dc-btn-primary text-sm mt-4"
      >
        Next
      </motion.button>
    </motion.div>
  );
};

export default HeightScreen;
