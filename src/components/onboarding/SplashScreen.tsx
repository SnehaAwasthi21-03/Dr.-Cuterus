import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Logo, { SparkleGroup } from "../DrCuterusLogo";

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 1800),
      setTimeout(() => setPhase(3), 2800),
      setTimeout(() => onComplete(), 4500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="min-h-screen dc-gradient-warm flex flex-col items-center justify-center relative overflow-hidden">
      <SparkleGroup />

      {/* Glow circle */}
      <motion.div
        className="absolute w-48 h-48 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(232,116,158,0.2) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="dc-pulse-glow"
      >
        <Logo size={100} />
      </motion.div>

      {/* App name */}
      {phase >= 1 && (
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="dc-heading text-3xl font-semibold mt-6 dc-text-gradient"
        >
          Dr. Cuterus
        </motion.h1>
      )}

      {/* Tagline */}
      {phase >= 2 && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-3 text-xs tracking-[0.25em] font-medium text-muted-foreground uppercase"
        >
          Feminine Energy Reimagined
        </motion.p>
      )}

      {/* Loading dots */}
      {phase >= 3 && (
        <motion.div className="flex gap-1.5 mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-dc-pink-deep"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
              transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default SplashScreen;
