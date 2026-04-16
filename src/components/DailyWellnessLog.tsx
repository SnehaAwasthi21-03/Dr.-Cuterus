import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Save, Pencil, Trash2, Hash, ChevronDown, Clock, ChevronRight, ArrowLeft } from "lucide-react";

interface WellnessEntry {
  id: string;
  date: Date;
  mood: string | null;
  symptoms: string[];
  periodStatus: string;
  thoughts: string;
  hashtags: string;
}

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

const SYMPTOM_TAGS = [
  "Headache", "Fatigue", "Cramps", "Bloating", "Nausea",
  "Back Pain", "Acne", "Cravings", "Insomnia", "Mood Swings",
];

const PERIOD_OPTIONS = ["No Period", "Light", "Medium", "Heavy", "Spotting"];

const getMoodEmoji = (label: string | null) =>
  MOOD_OPTIONS.find((m) => m.label === label)?.emoji ?? "—";

const DailyWellnessLog = () => {
  const [thoughts, setThoughts] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [periodStatus, setPeriodStatus] = useState("No Period");
  const [showPeriodDropdown, setShowPeriodDropdown] = useState(false);
  const [saved, setSaved] = useState(false);
  const [logExists, setLogExists] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);

  // History stored in local state (persists within session)
  const [history, setHistory] = useState<WellnessEntry[]>([
    // Sample past entries for demo
    {
      id: "demo-1",
      date: new Date(Date.now() - 86400000),
      mood: "Calm",
      symptoms: ["Fatigue", "Bloating"],
      periodStatus: "Light",
      thoughts: "Feeling okay today, a bit tired but managing well.",
      hashtags: "selfcare, rest",
    },
    {
      id: "demo-2",
      date: new Date(Date.now() - 86400000 * 2),
      mood: "Happy",
      symptoms: ["Cravings"],
      periodStatus: "No Period",
      thoughts: "Great energy today! Went for a walk 🌿",
      hashtags: "wellness, goodday",
    },
    {
      id: "demo-3",
      date: new Date(Date.now() - 86400000 * 3),
      mood: "Anxious",
      symptoms: ["Headache", "Insomnia", "Mood Swings"],
      periodStatus: "Heavy",
      thoughts: "Rough day. Cramps were intense, tried a heating pad.",
      hashtags: "periodday, cramps",
    },
    {
      id: "demo-4",
      date: new Date(Date.now() - 86400000 * 5),
      mood: "Energetic",
      symptoms: [],
      periodStatus: "No Period",
      thoughts: "Felt amazing! Productive morning and yoga in the evening.",
      hashtags: "energy, yoga",
    },
  ]);

  const toggleSymptom = (tag: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(tag) ? prev.filter((s) => s !== tag) : [...prev, tag]
    );
    setSaved(false);
  };

  const handleSave = () => {
    const newEntry: WellnessEntry = {
      id: Date.now().toString(),
      date: new Date(),
      mood: selectedMood,
      symptoms: [...selectedSymptoms],
      periodStatus,
      thoughts,
      hashtags,
    };
    setHistory((prev) => [newEntry, ...prev]);
    setSaved(true);
    setLogExists(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleUpdate = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = () => {
    setThoughts("");
    setHashtags("");
    setSelectedMood(null);
    setSelectedSymptoms([]);
    setPeriodStatus("No Period");
    setLogExists(false);
    setSaved(false);
  };

  const deleteHistoryEntry = (id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
    if (expandedEntry === id) setExpandedEntry(null);
  };

  const hasContent = thoughts || selectedMood || selectedSymptoms.length > 0 || hashtags;

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  const getRelativeDay = (date: Date) => {
    const diff = Math.floor((Date.now() - date.getTime()) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    return `${diff} days ago`;
  };

  // ─── History View ───
  if (showHistory) {
    return (
      <motion.div
        className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <button
            onClick={() => setShowHistory(false)}
            className="p-1.5 rounded-lg bg-background/50 hover:bg-accent/50 transition-colors"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h3 className="font-bold text-base">Wellness History</h3>
            <p className="text-[10px] text-muted-foreground">{history.length} past entries</p>
          </div>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-8">
            <Clock size={28} className="mx-auto text-muted-foreground/40 mb-2" />
            <p className="text-xs text-muted-foreground">No logs yet. Start logging today!</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1 scrollbar-hide">
            {history.map((entry) => {
              const isExpanded = expandedEntry === entry.id;
              return (
                <motion.div
                  key={entry.id}
                  layout
                  className="rounded-xl bg-background/40 border border-border/20 overflow-hidden"
                >
                  {/* Summary row */}
                  <button
                    onClick={() => setExpandedEntry(isExpanded ? null : entry.id)}
                    className="w-full flex items-center gap-3 p-3 text-left"
                  >
                    <span className="text-xl">{getMoodEmoji(entry.mood)}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold truncate">
                        {entry.mood ?? "No mood"}{" "}
                        {entry.symptoms.length > 0 && (
                          <span className="text-muted-foreground font-normal">
                            · {entry.symptoms.length} symptom{entry.symptoms.length > 1 ? "s" : ""}
                          </span>
                        )}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {formatDate(entry.date)} · {getRelativeDay(entry.date)}
                      </p>
                    </div>
                    <ChevronRight
                      size={14}
                      className={`text-muted-foreground transition-transform ${isExpanded ? "rotate-90" : ""}`}
                    />
                  </button>

                  {/* Expanded detail */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-3 pb-3 space-y-2.5">
                          {/* Period */}
                          {entry.periodStatus !== "No Period" && (
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-semibold text-muted-foreground">Period:</span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/15 text-primary font-medium">
                                {entry.periodStatus}
                              </span>
                            </div>
                          )}

                          {/* Symptoms */}
                          {entry.symptoms.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {entry.symptoms.map((s) => (
                                <span
                                  key={s}
                                  className="px-2 py-0.5 rounded-full bg-primary/10 text-[10px] font-medium text-foreground"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Thoughts */}
                          {entry.thoughts && (
                            <p className="text-[11px] text-foreground/80 leading-relaxed bg-background/30 rounded-lg p-2.5">
                              {entry.thoughts}
                            </p>
                          )}

                          {/* Hashtags */}
                          {entry.hashtags && (
                            <p className="text-[10px] text-primary/70">
                              {entry.hashtags.split(",").map((t) => `#${t.trim()}`).join(" ")}
                            </p>
                          )}

                          {/* Delete */}
                          <button
                            onClick={() => deleteHistoryEntry(entry.id)}
                            className="flex items-center gap-1 text-[10px] font-medium text-destructive hover:text-destructive/80 transition-colors mt-1"
                          >
                            <Trash2 size={11} /> Remove entry
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    );
  }

  // ─── Main Log View ───
  return (
    <motion.div
      className="mx-5 mt-4 dc-glass-strong rounded-2xl p-5"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-bold text-base">Daily Wellness Log</h3>
        <button
          onClick={() => setShowHistory(true)}
          className="flex items-center gap-1 text-[10px] font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          <Clock size={12} /> History
        </button>
      </div>
      <p className="text-[10px] text-muted-foreground mb-4">
        {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
      </p>

      {/* Mood Selector */}
      <p className="text-xs font-semibold mb-2">How's your mood?</p>
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {MOOD_OPTIONS.map(({ emoji, label }) => {
          const active = selectedMood === label;
          return (
            <button
              key={label}
              onClick={() => { setSelectedMood(prev => prev === label ? null : label); setSaved(false); }}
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

      {/* Period Details */}
      <div className="mt-4 relative">
        <p className="text-xs font-semibold mb-2">Period Status</p>
        <button
          onClick={() => setShowPeriodDropdown(!showPeriodDropdown)}
          className="flex items-center justify-between w-full px-3 py-2 rounded-xl bg-background/50 border border-border/30 text-xs font-medium"
        >
          <span>{periodStatus}</span>
          <ChevronDown size={14} className={`text-muted-foreground transition-transform ${showPeriodDropdown ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence>
          {showPeriodDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="absolute z-10 mt-1 w-full rounded-xl bg-background/95 backdrop-blur-md border border-border/30 shadow-lg overflow-hidden"
            >
              {PERIOD_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setPeriodStatus(opt); setShowPeriodDropdown(false); setSaved(false); }}
                  className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${
                    periodStatus === opt ? "bg-primary/15 text-primary" : "hover:bg-accent/50"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Symptom Tags */}
      <p className="text-xs font-semibold mt-4 mb-2">Symptoms</p>
      <div className="flex flex-wrap gap-2">
        {SYMPTOM_TAGS.map((tag) => {
          const active = selectedSymptoms.includes(tag);
          return (
            <button
              key={tag}
              onClick={() => toggleSymptom(tag)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                active
                  ? "bg-primary/20 ring-1 ring-primary text-foreground"
                  : "bg-background/50 text-muted-foreground"
              }`}
            >
              {tag}
              {active && <Check size={12} className="text-primary" />}
            </button>
          );
        })}
      </div>

      {/* Thoughts */}
      <p className="text-xs font-semibold mt-4 mb-2">Thoughts</p>
      <textarea
        value={thoughts}
        onChange={(e) => { setThoughts(e.target.value); setSaved(false); }}
        placeholder="How are you feeling today? Write freely..."
        className="w-full h-24 text-xs p-3 rounded-xl bg-background/50 border border-border/30 resize-none focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50"
      />

      {/* Hashtags */}
      <div className="mt-3 relative">
        <Hash size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50" />
        <input
          type="text"
          value={hashtags}
          onChange={(e) => { setHashtags(e.target.value); setSaved(false); }}
          placeholder="selfcare, periodday, wellness"
          className="w-full text-xs py-2.5 pl-8 pr-3 rounded-xl bg-background/50 border border-border/30 focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground/50"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-4">
        {!logExists ? (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            disabled={!hasContent}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
              saved
                ? "bg-green-500 text-white"
                : hasContent
                  ? "dc-btn-primary"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            {saved ? <><Check size={14} /> Saved!</> : <><Save size={14} /> Save Log</>}
          </motion.button>
        ) : (
          <>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleUpdate}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                saved ? "bg-green-500 text-white" : "dc-btn-primary"
              }`}
            >
              {saved ? <><Check size={14} /> Updated!</> : <><Pencil size={14} /> Update</>}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleDelete}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-destructive/15 text-destructive hover:bg-destructive/25 transition-colors"
            >
              <Trash2 size={14} /> Delete
            </motion.button>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default DailyWellnessLog;
