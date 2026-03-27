import { motion } from "framer-motion";

const CyclePhaseScreen = ({ onNext }: { onNext: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="min-h-screen flex flex-col pb-8"
  >
    {/* Top pink section with battery character */}
    <div className="bg-dc-pink/40 px-6 pt-10 pb-8 flex flex-col items-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="text-7xl mb-4"
      >
        🔋
      </motion.div>

      {/* Progress dots */}
      <div className="flex items-center gap-2 mb-4 w-full max-w-[200px]">
        <div className="w-4 h-4 rounded-full bg-green-500" />
        <div className="flex-1 h-1 bg-dc-pink-medium/30 rounded-full" />
        <div className="w-2.5 h-2.5 rounded-full bg-dc-pink-medium/30" />
        <div className="flex-1 h-1 bg-dc-pink-medium/30 rounded-full" />
        <div className="w-2.5 h-2.5 rounded-full bg-dc-pink-medium/30" />
        <div className="flex-1 h-1 bg-dc-pink-medium/30 rounded-full" />
        <div className="w-2.5 h-2.5 rounded-full bg-dc-pink-medium/30" />
      </div>

      {/* Factor cards */}
      <div className="grid grid-cols-3 gap-2 w-full">
        {[
          { icon: "🔄", label: "Cycle phase", active: true },
          { icon: "🎯", label: "Symptoms", active: false },
          { icon: "🏃‍♀️", label: "Activity", active: false },
        ].map(({ icon, label, active }) => (
          <div
            key={label}
            className={`rounded-xl p-3 text-center text-xs font-medium ${
              active
                ? "border-2 border-green-500 bg-background"
                : "bg-background/60"
            }`}
          >
            <span className="text-lg block mb-1">{icon}</span>
            {label}
          </div>
        ))}
      </div>
    </div>

    {/* Content */}
    <div className="px-8 pt-8 flex-1 flex flex-col dc-gradient-warm">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-dc-pink-deep text-sm font-semibold text-center mb-4"
      >
        Your battery will be impacted by four factors
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="dc-heading text-xl font-bold text-center mb-3"
      >
        One contributing factor will be your{" "}
        <span className="text-green-600">cycle phase</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-muted-foreground text-sm text-center leading-relaxed"
      >
        This is made up of your follicular phase (which includes your period) and your
        luteal phase (which includes your fertile days).
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={onNext}
        className="w-full dc-btn-primary text-sm mt-auto"
      >
        Next
      </motion.button>
    </div>
  </motion.div>
);

export default CyclePhaseScreen;
