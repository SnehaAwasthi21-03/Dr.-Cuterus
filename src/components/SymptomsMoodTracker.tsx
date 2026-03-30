import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Plus, X } from "lucide-react";

const SYMPTOM_OPTIONS = [
  { emoji: "🤕", label: "Cramps" },
  { emoji: "😴", label: "Fatigue" },
  { emoji: "🤢", label: "Nausea" },
  { emoji: "💆", label: "Headache" },
  { emoji: "🍫", label: "Cravings" },
  { emoji: "💧", label: "Bloating" },
  { emoji: "😢", label: "Emotional" },
  { emoji: "🔥", label: "Acne" },
];

const MOOD_OPTIONS = [
  { emoji: "😊", label: "Happy" },
  { emoji: "😐", label: "Neutral" },
  { emoji: "😔", label: "Sad" },
  { emoji: "😤", label: "Irritable" },
  { emoji: "😰", label: "Anxious" },
  { emoji: "🥰", label: "Loving" },
  { emoji: "😌", label: "Calm" },
  { emoji: "🤗", label: "Energetic" },
];

const SymptomsMoodTracker = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [showNote, setShowNote] = useState(false);
  const [saved, setSaved] = useState(false);

  const toggleSymptom = (label: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    );
    setSaved(false);
  };

  const selectMood = (label: string) => {
    setSelectedMood((prev) => (prev === label ? null : label));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const hasSelections = selectedSymptoms.length > 0 || selectedMood;

  return (
    <motion.div
      className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
    >
      <h3 className="font-bold text-base mb-1">How are you feeling today?</h3>
      <p className="text-[10px] text-muted-foreground mb-4">Track your symptoms & mood</p>

      {/* Mood */}
      <p className="text-xs font-semibold mb-2">Mood</p>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {MOOD_OPTIONS.map(({ emoji, label }) => {
          const active = selectedMood === label;
          return (
            <button
              key={label}
              onClick={() => selectMood(label)}
              className={`flex flex-col items-center gap-1 px-2.5 py-2 rounded-xl transition-all flex-shrink-0 ${
                active ? "bg-primary/20 ring-1 ring-primary" : "bg-background/50"
              }`}
            >
              <span className="text-lg">{emoji}</span>
              <span className="text-[9px] font-medium">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Symptoms */}
      <p className="text-xs font-semibold mt-4 mb-2">Symptoms</p>
      <div className="flex flex-wrap gap-2">
        {SYMPTOM_OPTIONS.map(({ emoji, label }) => {
          const active = selectedSymptoms.includes(label);
          return (
            <button
              key={label}
              onClick={() => toggleSymptom(label)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                active
                  ? "bg-primary/20 ring-1 ring-primary text-foreground"
                  : "bg-background/50 text-muted-foreground"
              }`}
            >
              <span>{emoji}</span>
              {label}
              {active && <Check size={12} className="text-primary" />}
            </button>
          );
        })}
      </div>

      {/* Note */}
      <div className="mt-4">
        {!showNote ? (
          <button
            onClick={() => setShowNote(true)}
            className="flex items-center gap-1.5 text-xs font-medium text-primary"
          >
            <Plus size={14} />
            Add a personal note
          </button>
        ) : (
          <div className="relative">
            <textarea
              value={note}
              onChange={(e) => { setNote(e.target.value); setSaved(false); }}
              placeholder="How are you feeling today? Any notes..."
              className="w-full h-20 text-xs p-3 rounded-xl bg-background/50 border border-border/30 resize-none focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50"
            />
            <button
              onClick={() => { setShowNote(false); setNote(""); }}
              className="absolute top-2 right-2"
            >
              <X size={14} className="text-muted-foreground" />
            </button>
          </div>
        )}
      </div>

      {/* Save */}
      <AnimatePresence>
        {hasSelections && (
          <motion.button
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            onClick={handleSave}
            className={`mt-4 w-full py-2.5 rounded-xl text-xs font-bold transition-colors ${
              saved
                ? "bg-green-500 text-white"
                : "dc-btn-primary"
            }`}
          >
            {saved ? "✓ Saved!" : "Save today's log"}
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SymptomsMoodTracker;
