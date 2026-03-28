import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* Tiny sparkle star component */
const Sparkle = ({ x, y, delay, size = 4 }: { x: string; y: string; delay: number; size?: number }) => (
  <motion.div
    className="absolute"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: [0, 1, 0.6, 1, 0], scale: [0, 1, 0.8, 1, 0] }}
    transition={{ duration: 2.5, delay, repeat: Infinity, repeatDelay: 1 }}
  >
    <svg width={size * 2} height={size * 2} viewBox="0 0 16 16" fill="none">
      <path d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5L8 0Z" fill="hsl(330, 70%, 80%)" />
    </svg>
  </motion.div>
);

const sparkles = [
  { x: "20%", y: "18%", delay: 0.3, size: 5 },
  { x: "75%", y: "15%", delay: 0.8, size: 4 },
  { x: "15%", y: "40%", delay: 1.2, size: 3 },
  { x: "80%", y: "35%", delay: 0.5, size: 6 },
  { x: "30%", y: "60%", delay: 1.5, size: 3 },
  { x: "70%", y: "55%", delay: 0.9, size: 4 },
  { x: "55%", y: "20%", delay: 1.8, size: 3 },
  { x: "40%", y: "75%", delay: 0.6, size: 5 },
  { x: "85%", y: "65%", delay: 1.1, size: 3 },
  { x: "10%", y: "70%", delay: 1.4, size: 4 },
];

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
      {/* Sparkle stars */}
      {sparkles.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}

      {/* Soft glow behind logo */}
      <motion.div
        className="absolute w-56 h-56 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(232,116,158,0.25) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      />

      {/* Crescent moon logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative"
      >
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          {/* Outer glow */}
          <defs>
            <radialGradient id="moonGlow" cx="50%" cy="50%">
              <stop offset="0%" stopColor="hsl(330, 70%, 80%)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <linearGradient id="moonGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="hsl(330, 60%, 85%)" />
              <stop offset="50%" stopColor="hsl(280, 50%, 85%)" />
              <stop offset="100%" stopColor="hsl(330, 70%, 80%)" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="48" fill="url(#moonGlow)" />
          {/* Crescent shape */}
          <path
            d="M 55 8 A 42 42 0 1 0 55 92 A 34 34 0 1 1 55 8 Z"
            fill="url(#moonGrad)"
            stroke="hsl(330, 50%, 75%)"
            strokeWidth="0.5"
          />
          {/* Small stars on crescent */}
          <circle cx="35" cy="35" r="1.5" fill="hsl(45, 80%, 85%)" />
          <circle cx="28" cy="55" r="1" fill="hsl(45, 80%, 85%)" />
          <circle cx="42" cy="68" r="1.3" fill="hsl(45, 80%, 85%)" />
        </svg>

        {/* Breathing glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle, transparent 40%, rgba(232,116,158,0.15) 70%, transparent 100%)",
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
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
