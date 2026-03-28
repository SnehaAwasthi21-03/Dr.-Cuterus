import { useState, useRef } from "react";
import { motion } from "framer-motion";

const HeightScreen = ({ onNext }: { onNext: () => void }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("imperial");
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(8);
  const [cm, setCm] = useState(172);

  const feetRef = useRef<HTMLDivElement>(null);
  const inchRef = useRef<HTMLDivElement>(null);
  const cmRef = useRef<HTMLDivElement>(null);

  const ITEM_H = 48;

  const ScrollPicker = ({
    values,
    selected,
    onChange,
    pickerRef,
    suffix,
  }: {
    values: number[];
    selected: number;
    onChange: (v: number) => void;
    pickerRef: React.RefObject<HTMLDivElement>;
    suffix?: string;
  }) => {
    const handleScroll = () => {
      if (!pickerRef.current) return;
      const idx = Math.round(pickerRef.current.scrollTop / ITEM_H);
      if (values[idx] !== undefined) onChange(values[idx]);
    };

    return (
      <div className="relative h-[144px] overflow-hidden">
        {/* Selection highlight */}
        <div className="absolute top-[48px] left-0 right-0 h-[48px] border-t-2 border-b-2 border-dc-pink-deep/60 z-10 pointer-events-none" />
        <div
          ref={pickerRef}
          onScroll={handleScroll}
          className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          <div style={{ height: ITEM_H }} />
          {values.map((v) => (
            <div
              key={v}
              className={`h-[48px] flex items-center justify-center snap-center text-xl font-bold transition-all ${
                v === selected ? "text-foreground scale-110" : "text-muted-foreground/40 scale-90"
              }`}
            >
              {v}{suffix || ""}
            </div>
          ))}
          <div style={{ height: ITEM_H }} />
        </div>
      </div>
    );
  };

  const displayValue =
    unit === "imperial"
      ? `${feet}' ${inches}"`
      : `${cm} cm`;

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
                unit === u
                  ? "bg-white shadow-md text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      {/* Display value */}
      <motion.div
        key={displayValue}
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="dc-glass rounded-2xl py-5 px-8 text-center mb-auto"
      >
        <span className="text-3xl font-bold">{displayValue}</span>
      </motion.div>

      {/* Scroll pickers */}
      <div className="dc-glass rounded-t-3xl px-6 pt-4 pb-2 mt-6">
        {unit === "imperial" ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-20">
              <ScrollPicker
                values={[3, 4, 5, 6, 7]}
                selected={feet}
                onChange={setFeet}
                pickerRef={feetRef}
              />
            </div>
            <span className="text-lg font-bold text-muted-foreground mt-1">'</span>
            <div className="w-20">
              <ScrollPicker
                values={Array.from({ length: 12 }, (_, i) => i)}
                selected={inches}
                onChange={setInches}
                pickerRef={inchRef}
              />
            </div>
            <span className="text-lg font-bold text-muted-foreground mt-1">"</span>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-24">
              <ScrollPicker
                values={Array.from({ length: 81 }, (_, i) => 120 + i)}
                selected={cm}
                onChange={setCm}
                pickerRef={cmRef}
                suffix=" cm"
              />
            </div>
          </div>
        )}
      </div>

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
