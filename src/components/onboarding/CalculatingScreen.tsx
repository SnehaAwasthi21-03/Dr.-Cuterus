import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SparkleGroup } from "../DrCuterusLogo";

const CalculatingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 2;
      });
    }, 60);
    const timer = setTimeout(onComplete, 3500);
    return () => { clearInterval(interval); clearTimeout(timer); };
  }, [onComplete]);

  return (
    <div className="min-h-screen dc-gradient-warm flex flex-col items-center justify-center px-8 relative">
      <SparkleGroup />

      <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
        <span className="text-5xl">📅</span>
      </motion.div>

      <h2 className="dc-heading text-xl font-semibold mt-6 text-center">Calculating your cycle predictions...</h2>
      <p className="text-muted-foreground text-sm mt-2 text-center">Analyzing your data to personalize your experience</p>

      <div className="w-full max-w-[240px] mt-8">
        <div className="h-2 rounded-full bg-dc-pink/50 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "var(--dc-gradient-button)" }}
            animate={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">{progress}%</p>
      </div>
    </div>
  );
};

export default CalculatingScreen;
