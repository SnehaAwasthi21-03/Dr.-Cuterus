import { useState } from "react";
import { motion } from "framer-motion";
import ScrollPicker from "./ScrollPicker";

const WeightScreen = ({ onNext }: { onNext: () => void }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [kg, setKg] = useState(55);
  const [lbs, setLbs] = useState(121);

  const kgRange = Array.from({ length: 151 }, (_, i) => 30 + i); // 30-180
  const lbsRange = Array.from({ length: 331 }, (_, i) => 66 + i); // 66-396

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
        How much do you weigh?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground text-sm text-center mb-8"
      >
        Scroll to select your weight
      </motion.p>

      {/* Unit toggle */}
      <div className="flex justify-center mb-6">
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

      {/* Scroll Picker */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex-1 flex items-center justify-center max-w-[280px] mx-auto w-full"
      >
        {unit === "metric" ? (
          <ScrollPicker
            items={kgRange}
            selected={kg}
            onSelect={(v) => setKg(v as number)}
            suffix="kg"
          />
        ) : (
          <ScrollPicker
            items={lbsRange}
            selected={lbs}
            onSelect={(v) => setLbs(v as number)}
            suffix="lbs"
          />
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

export default WeightScreen;
