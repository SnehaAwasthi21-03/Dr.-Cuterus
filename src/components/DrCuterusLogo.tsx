import { motion } from "framer-motion";

const Sparkle = ({ delay, x, y, size = 12 }: { delay: number; x: string; y: string; size?: number }) => (
  <motion.div
    className="absolute"
    style={{ left: x, top: y }}
    initial={{ opacity: 0, scale: 0, rotate: 0 }}
    animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], rotate: [0, 180, 360] }}
    transition={{ duration: 2, delay, repeat: Infinity, repeatDelay: 1 }}
  >
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="rgba(232,116,158,0.6)" />
    </svg>
  </motion.div>
);

export const SparkleGroup = () => (
  <>
    <Sparkle delay={0} x="20%" y="15%" size={10} />
    <Sparkle delay={0.5} x="75%" y="20%" size={14} />
    <Sparkle delay={1} x="15%" y="70%" size={8} />
    <Sparkle delay={1.5} x="80%" y="65%" size={12} />
    <Sparkle delay={0.8} x="50%" y="10%" size={10} />
    <Sparkle delay={1.2} x="60%" y="80%" size={8} />
  </>
);

export const Logo = ({ size = 80, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#e8749e" />
        <stop offset="100%" stopColor="#b87fd4" />
      </linearGradient>
    </defs>
    {/* Crescent / womb-inspired shape */}
    <path
      d="M50 10C30 10 15 28 15 50C15 72 30 90 50 90C38 82 30 67 30 50C30 33 38 18 50 10Z"
      fill="url(#logoGrad)"
      opacity="0.9"
    />
    {/* Flower petal */}
    <ellipse cx="58" cy="38" rx="18" ry="10" transform="rotate(-30 58 38)" fill="url(#logoGrad)" opacity="0.5" />
    <ellipse cx="65" cy="52" rx="16" ry="9" transform="rotate(15 65 52)" fill="url(#logoGrad)" opacity="0.4" />
    <ellipse cx="55" cy="62" rx="14" ry="8" transform="rotate(45 55 62)" fill="url(#logoGrad)" opacity="0.35" />
    {/* Center dot */}
    <circle cx="48" cy="50" r="5" fill="url(#logoGrad)" opacity="0.8" />
  </svg>
);

export default Logo;
