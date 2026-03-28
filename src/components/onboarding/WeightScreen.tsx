import { useState, useRef } from "react";
import { motion } from "framer-motion";

const WeightScreen = ({ onNext }: { onNext: () => void }) => {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [kgWhole, setKgWhole] = useState(46);
  const [kgDecimal, setKgDecimal] = useState(9);
  const [lbsWhole, setLbsWhole] = useState(103);
  const [lbsDecimal, setLbsDecimal] = useState(4);

  const wholeRef = useRef<HTMLDivElement>(null);
  const decRef = useRef<HTMLDivElement>(null);

  const ITEM_H = 48;

  const ScrollPicker = ({
    values,
    selected,
    onChange,
    pickerRef,
  }: {
    values: number[];
    selected: number;
    onChange: (v: number) => void;
    pickerRef: React.RefObject<HTMLDivElement>;
  }) => {
    const handleScroll = () => {
      if (!pickerRef.current) return;
      const idx = Math.round(pickerRef.current.scrollTop / ITEM_H);
      if (values[idx] !== undefined) onChange(values[idx]);
    };

    return (
      <div className="relative h-[144px] overflow-hidden">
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
              {v}
            </div>
          ))}
          <div style={{ height: ITEM_H }} />
        </div>
      </div>
    );
  };

  const whole = unit === "metric" ? kgWhole : lbsWhole;
  const dec = unit === "metric" ? kgDecimal : lbsDecimal;
  const suffix = unit === "metric" ? "kg" : "lbs";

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

      {/* Display */}
      <motion.div
        key={`${whole}.${dec}`}
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        className="dc-glass rounded-2xl py-5 px-8 text-center mb-auto"
      >
        <span className="text-3xl font-bold">{whole}</span>
        <span className="text-3xl font-bold text-muted-foreground"> . </span>
        <span className="text-3xl font-bold">{dec}</span>
        <span className="text-xl font-medium text-muted-foreground ml-2">{suffix}</span>
      </motion.div>

      {/* Scroll pickers */}
      <div className="dc-glass rounded-t-3xl px-6 pt-4 pb-2 mt-6">
        <div className="flex items-center justify-center gap-2">
          <div className="w-20">
            <ScrollPicker
              values={Array.from({ length: 151 }, (_, i) => 30 + i)}
              selected={whole}
              onChange={(v) => unit === "metric" ? setKgWhole(v) : setLbsWhole(v)}
              pickerRef={wholeRef}
            />
          </div>
          <span className="text-lg font-bold text-muted-foreground">.</span>
          <div className="w-20">
            <ScrollPicker
              values={Array.from({ length: 10 }, (_, i) => i)}
              selected={dec}
              onChange={(v) => unit === "metric" ? setKgDecimal(v) : setLbsDecimal(v)}
              pickerRef={decRef}
            />
          </div>
          <span className="text-lg font-medium text-muted-foreground">{suffix}</span>
        </div>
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

export default WeightScreen;
