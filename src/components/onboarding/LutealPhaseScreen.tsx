import { motion } from "framer-motion";

const LutealPhaseScreen = ({ onNext }: { onNext: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="min-h-screen flex flex-col pb-8"
  >
    {/* Hormone graph section */}
    <div className="bg-dc-pink/30 px-4 pt-10 pb-6">
      {/* Cycle badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-end mb-2"
      >
        <div className="dc-glass-strong rounded-xl px-4 py-2">
          <p className="text-[10px] text-muted-foreground flex items-center gap-1">🔄 Cycle</p>
          <p className="font-bold text-sm">Luteal</p>
        </div>
      </motion.div>

      {/* Hormone curves SVG */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        viewBox="0 0 320 160"
        className="w-full h-40"
        fill="none"
      >
        {/* Estrogen curve (teal) */}
        <path
          d="M 10 120 C 40 120, 60 30, 100 25 C 130 22, 140 80, 180 90 C 210 95, 230 60, 260 55 C 280 52, 300 80, 310 90"
          stroke="hsl(175, 60%, 50%)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Progesterone curve (orange) */}
        <path
          d="M 10 125 C 50 125, 100 120, 140 115 C 170 112, 190 40, 220 35 C 250 30, 270 70, 310 100"
          stroke="hsl(25, 80%, 60%)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Current position dashed line */}
        <line x1="200" y1="10" x2="200" y2="140" stroke="hsl(340, 70%, 65%)" strokeWidth="1.5" strokeDasharray="4 4" />
        <polygon points="196,138 204,138 200,148" fill="hsl(340, 70%, 65%)" />

        {/* Labels */}
        <text x="50" y="18" fontSize="10" fontWeight="600" fill="hsl(175, 60%, 45%)">Estrogen</text>
        <text x="220" y="18" fontSize="10" fontWeight="600" fill="hsl(25, 80%, 55%)">Progesterone</text>

        {/* Phase bars */}
        <rect x="10" y="145" width="70" height="6" rx="3" fill="hsl(340, 80%, 75%)" />
        <rect x="80" y="145" width="30" height="6" rx="3" fill="hsl(0, 0%, 82%)" />
        <rect x="110" y="145" width="60" height="6" rx="3" fill="hsl(175, 50%, 70%)" />
        <rect x="170" y="145" width="140" height="6" rx="3" fill="hsl(0, 0%, 85%)" />
      </motion.svg>

      {/* Phase labels */}
      <div className="flex justify-between px-2 mt-2">
        <div className="text-center">
          <p className="text-[10px] text-dc-coral font-medium">Period</p>
          <p className="text-[9px] text-muted-foreground">Follicular</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-dc-teal font-medium">Fertile days</p>
        </div>
        <div className="text-center">
          <p className="text-[9px] text-muted-foreground">Luteal</p>
        </div>
      </div>

      {/* Emoji annotations */}
      <div className="flex justify-between px-4 mt-1">
        <span className="text-lg">😔</span>
        <span className="text-lg">⚡</span>
        <span className="text-lg">😌</span>
        <span className="text-lg">😣</span>
      </div>
    </div>

    {/* Text content */}
    <div className="px-8 pt-6 flex-1 flex flex-col dc-gradient-warm">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="dc-heading text-xl font-bold text-center mb-3"
      >
        You're in your <span className="text-dc-coral">luteal</span> phase
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-muted-foreground text-sm text-center leading-relaxed"
      >
        This is the second half of your cycle, starting after ovulation and ending before
        your period. Progesterone levels rise in this phase.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        onClick={onNext}
        className="w-full dc-btn-primary text-sm mt-auto"
      >
        Next
      </motion.button>
    </div>
  </motion.div>
);

export default LutealPhaseScreen;
