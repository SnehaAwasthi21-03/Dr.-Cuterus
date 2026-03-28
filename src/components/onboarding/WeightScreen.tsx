import { useState } from "react";
import { motion } from "framer-motion";

const WeightScreen = ({ onNext }: { onNext: () => void }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [kg, setKg] = useState("");
  const [lbs, setLbs] = useState("");

  const value = unit === "metric" ? kg : lbs;
  const suffix = unit === "metric" ? "kg" : "lbs";
  const placeholder = unit === "metric" ? "e.g. 55" : "e.g. 121";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen dc-gradient-warm flex flex-col px-6 pt-10 pb-8"
    >
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="dc-heading text-xl font-bold text-center mb-8"
      >
        How much do you weigh?
      </motion.h2>

      {/* Unit toggle */}
      <div className="flex justify-center mb-10">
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

      {/* Number input */}
      <motion.div
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="dc-glass rounded-2xl py-6 px-8 flex items-center justify-center gap-3 mb-auto"
      >
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => {
            const v = e.target.value;
            if (v.length <= 6) {
              unit === "metric" ? setKg(v) : setLbs(v);
            }
          }}
          placeholder={placeholder}
          className="bg-transparent text-3xl font-bold text-center w-40 outline-none placeholder:text-muted-foreground/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <span className="text-xl font-medium text-muted-foreground">{suffix}</span>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        onClick={onNext}
        disabled={!value || parseFloat(value) <= 0}
        className="w-full dc-btn-primary text-sm mt-4 disabled:opacity-40"
      >
        Next
      </motion.button>
    </motion.div>
  );
};

export default WeightScreen;
