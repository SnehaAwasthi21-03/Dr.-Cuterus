import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* 4-point sparkle star */
const Sparkle = ({ x, y, delay, size = 4 }: { x: string; y: string; delay: number; size?: number }) => (
  <motion.div
    className="absolute"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: [0, 1, 0.5, 1, 0], scale: [0, 1, 0.7, 1, 0] }}
    transition={{ duration: 3, delay, repeat: Infinity, repeatDelay: 1.5 }}
  >
    <svg width={size * 3} height={size * 3} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 0L13.5 10.5L24 12L13.5 13.5L12 24L10.5 13.5L0 12L10.5 10.5L12 0Z"
        fill="white"
        fillOpacity="0.85"
      />
    </svg>
  </motion.div>
);

/* Small dot star */
const DotStar = ({ x, y, delay }: { x: string; y: string; delay: number }) => (
  <motion.div
    className="absolute w-1 h-1 rounded-full bg-white/60"
    style={{ left: x, top: y }}
    animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.2, 0.8] }}
    transition={{ duration: 2.5, delay, repeat: Infinity }}
  />
);

const sparkles = [
  { x: "25%", y: "22%", delay: 0.2, size: 4 },
  { x: "72%", y: "18%", delay: 1.0, size: 5 },
  { x: "18%", y: "48%", delay: 0.6, size: 3 },
  { x: "78%", y: "42%", delay: 1.4, size: 4 },
  { x: "62%", y: "28%", delay: 0.8, size: 3 },
  { x: "35%", y: "68%", delay: 1.8, size: 3 },
  { x: "80%", y: "60%", delay: 0.4, size: 4 },
  { x: "15%", y: "65%", delay: 1.2, size: 3 },
];

const dotStars = [
  { x: "30%", y: "15%", delay: 0.5 },
  { x: "68%", y: "25%", delay: 1.3 },
  { x: "22%", y: "55%", delay: 0.9 },
  { x: "75%", y: "50%", delay: 1.7 },
  { x: "50%", y: "20%", delay: 0.3 },
  { x: "85%", y: "30%", delay: 1.1 },
  { x: "12%", y: "35%", delay: 1.5 },
  { x: "60%", y: "65%", delay: 0.7 },
  { x: "42%", y: "78%", delay: 1.9 },
  { x: "88%", y: "70%", delay: 0.1 },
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
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, hsl(340, 80%, 78%) 0%, hsl(330, 70%, 75%) 30%, hsl(310, 55%, 72%) 60%, hsl(280, 50%, 75%) 100%)",
      }}
    >
      {/* Dot stars */}
      {dotStars.map((s, i) => (
        <DotStar key={`dot-${i}`} {...s} />
      ))}

      {/* Sparkle stars */}
      {sparkles.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}

      {/* Outer soft glow */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 280,
          height: 280,
          background: "radial-gradient(circle, rgba(255,255,255,0.25) 0%, rgba(255,200,230,0.15) 40%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Crescent moon */}
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10"
        style={{ width: 180, height: 180 }}
      >
        {/* Breathing glow behind moon */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 240,
            height: 240,
            top: -30,
            left: -30,
            background: "radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,220,240,0.25) 35%, rgba(255,200,230,0.1) 55%, transparent 75%)",
          }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <svg width="180" height="180" viewBox="0 0 180 180" fill="none" className="relative z-10">
          <defs>
            <linearGradient id="moonBody" x1="30" y1="15" x2="120" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#f0e6ff" />
              <stop offset="60%" stopColor="#e8d5f5" />
              <stop offset="100%" stopColor="#e0c8f0" />
            </linearGradient>
            <filter id="moonGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="outerGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="20" />
            </filter>
            <filter id="midGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="12" />
            </filter>
          </defs>

          {/* Soft wide outer glow */}
          <path
            d="M 100 12 A 65 65 0 1 0 100 168 A 50 50 0 1 1 100 12 Z"
            fill="white"
            opacity="0.4"
            filter="url(#outerGlow)"
          />

          {/* Medium glow */}
          <path
            d="M 100 12 A 65 65 0 1 0 100 168 A 50 50 0 1 1 100 12 Z"
            fill="white"
            opacity="0.6"
            filter="url(#midGlow)"
          />

          {/* Main crescent body */}
          <path
            d="M 100 12 A 65 65 0 1 0 100 168 A 50 50 0 1 1 100 12 Z"
            fill="url(#moonBody)"
            filter="url(#moonGlow)"
          />

          {/* Bright inner edge highlight */}
          <path
            d="M 100 12 A 65 65 0 1 0 100 168 A 50 50 0 1 1 100 12 Z"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            opacity="0.8"
          />

          {/* Surface texture for realism */}
          <circle cx="50" cy="65" r="4" fill="#ddc8ee" opacity="0.3" />
          <circle cx="62" cy="95" r="5" fill="#ddc8ee" opacity="0.2" />
          <circle cx="42" cy="85" r="3" fill="#ddc8ee" opacity="0.25" />
          <circle cx="70" cy="50" r="2.5" fill="#ddc8ee" opacity="0.2" />
        </svg>
      </motion.div>

      {/* App name */}
      {phase >= 1 && (
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-semibold mt-8 text-white drop-shadow-lg"
          style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "0.02em" }}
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
          className="mt-3 text-xs tracking-[0.25em] font-medium text-white/70 uppercase"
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
              className="w-2 h-2 rounded-full bg-white/80"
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
