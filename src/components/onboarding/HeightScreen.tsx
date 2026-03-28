import { useState } from "react";
import { motion } from "framer-motion";

const HeightScreen = ({ onNext }: { onNext: () => void }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("imperial");
  const [cm, setCm] = useState("");
  const [feet, setFeet] = useState("");
  const [inches, setInches] = useState("");

  const isValid =
    unit === "metric"
      ? cm !== "" && parseFloat(cm) > 0
      : feet !== "" && parseFloat(feet) > 0;

  const displayValue =
    unit === "imperial"
      ? `${feet || "0"}' ${inches || "0"}"`
      : `${cm || "0"} cm`;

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
        How tall are you?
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

      {/* Display */}
      <motion.div
        key={displayValue}
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="dc-glass rounded-2xl py-5 px-8 text-center mb-6"
      >
        <span className="text-3xl font-bold">{displayValue}</span>
      </motion.div>

      {/* Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="dc-glass rounded-2xl py-6 px-8 mb-auto"
      >
        {unit === "imperial" ? (
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-1">
              <input
                type="number"
                inputMode="numeric"
                value={feet}
                onChange={(e) => {
                  if (e.target.value.length <= 1) setFeet(e.target.value);
                }}
                placeholder="5"
                className="bg-transparent text-2xl font-bold text-center w-16 outline-none placeholder:text-muted-foreground/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="text-lg font-bold text-muted-foreground">ft</span>
            </div>
            <div className="flex items-center gap-1">
              <input
                type="number"
                inputMode="numeric"
                value={inches}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === "" || (parseInt(v) >= 0 && parseInt(v) <= 11 && v.length <= 2)) {
                    setInches(v);
                  }
                }}
                placeholder="8"
                className="bg-transparent text-2xl font-bold text-center w-16 outline-none placeholder:text-muted-foreground/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <span className="text-lg font-bold text-muted-foreground">in</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <input
              type="number"
              inputMode="numeric"
              value={cm}
              onChange={(e) => {
                if (e.target.value.length <= 3) setCm(e.target.value);
              }}
              placeholder="172"
              className="bg-transparent text-2xl font-bold text-center w-24 outline-none placeholder:text-muted-foreground/40 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <span className="text-lg font-medium text-muted-foreground">cm</span>
          </div>
        )}
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        onClick={onNext}
        disabled={!isValid}
        className="w-full dc-btn-primary text-sm mt-4 disabled:opacity-40"
      >
        Next
      </motion.button>
    </motion.div>
  );
};

export default HeightScreen;
