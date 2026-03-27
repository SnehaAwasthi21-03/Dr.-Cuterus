import { motion } from "framer-motion";
import { Home, Activity, Compass, Users, User, Droplets, Heart, Zap, Moon, BookOpen } from "lucide-react";

const Dashboard = () => {
  const cycleDay = 19;
  const totalDays = 28;
  const phase = "Luteal Phase";

  return (
    <div className="min-h-screen dc-gradient-warm flex flex-col pb-20">
      {/* Header */}
      <div className="px-6 pt-10 pb-4">
        <p className="text-sm text-muted-foreground">Good morning</p>
        <h1 className="dc-heading text-2xl font-semibold">Sneha ✨</h1>
      </div>

      {/* Cycle Phase Card */}
      <div className="px-6 mb-4">
        <div className="dc-glass-strong rounded-2xl p-5">
          <div className="flex items-center gap-5">
            {/* Circular progress */}
            <div className="relative w-20 h-20 flex-shrink-0">
              <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="hsl(var(--dc-pink))" strokeWidth="6" />
                <circle
                  cx="40" cy="40" r="34" fill="none"
                  stroke="url(#progressGrad)" strokeWidth="6"
                  strokeDasharray={`${(cycleDay / totalDays) * 213.6} 213.6`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#e8749e" />
                    <stop offset="100%" stopColor="#b87fd4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold dc-text-gradient">Day {cycleDay}</span>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-sm">Today is Day {cycleDay}</h3>
              <p className="dc-text-gradient font-bold text-sm">{phase}</p>
              <p className="text-xs text-muted-foreground mt-1">Next period in ~9 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Log Buttons */}
      <div className="px-6 mb-4">
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: <Droplets size={18} />, label: "Period" },
            { icon: <Heart size={18} />, label: "Symptoms" },
            { icon: <Activity size={18} />, label: "Discharge" },
            { icon: <span className="text-lg">😊</span>, label: "Mood" },
          ].map(({ icon, label }) => (
            <button key={label} className="dc-glass rounded-xl py-3 flex flex-col items-center gap-1.5 transition-all hover:scale-[1.03]">
              <span className="text-dc-pink-deep">{icon}</span>
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Today's Insights */}
      <div className="px-6 mb-4">
        <h3 className="font-semibold text-sm mb-3">Today's Insights</h3>
        <div className="space-y-2.5">
          {[
            { icon: <Zap size={16} />, title: "Energy Level", desc: "Moderate — winding down phase", color: "text-dc-gold" },
            { icon: <Moon size={16} />, title: "Sleep Quality", desc: "May need extra rest tonight", color: "text-dc-lavender-deep" },
            { icon: <Heart size={16} />, title: "Mood Forecast", desc: "PMS symptoms may begin soon", color: "text-dc-coral" },
          ].map(({ icon, title, desc, color }) => (
            <motion.div key={title} className="dc-glass rounded-xl px-4 py-3 flex items-center gap-3" whileHover={{ scale: 1.01 }}>
              <span className={color}>{icon}</span>
              <div>
                <p className="text-xs font-semibold">{title}</p>
                <p className="text-[10px] text-muted-foreground">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Health Tips */}
      <div className="px-6 mb-4">
        <h3 className="font-semibold text-sm mb-3">Health Tips</h3>
        <div className="dc-glass-strong rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <BookOpen size={18} className="text-dc-pink-deep mt-0.5" />
            <div>
              <p className="text-xs font-semibold">Luteal Phase Nutrition</p>
              <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed">
                Focus on complex carbs and magnesium-rich foods. Dark chocolate, leafy greens, and sweet potatoes can help manage PMS symptoms.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages & Partner */}
      <div className="px-6 mb-4">
        <h3 className="font-semibold text-sm mb-3">Messages & Partner</h3>
        <div className="dc-glass rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-dc-lavender flex items-center justify-center">
              <Users size={16} className="text-dc-lavender-deep" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold">Invite your partner</p>
              <p className="text-[10px] text-muted-foreground">Share cycle insights & stay connected</p>
            </div>
            <button className="dc-btn-primary !py-1.5 !px-3 text-[10px]">Invite</button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[375px] dc-glass-strong border-t border-white/30">
        <div className="flex justify-around py-3">
          {[
            { icon: <Home size={18} />, label: "Home", active: true },
            { icon: <Activity size={18} />, label: "Cycle" },
            { icon: <Compass size={18} />, label: "Discover" },
            { icon: <Users size={18} />, label: "Community" },
            { icon: <User size={18} />, label: "Me" },
          ].map(({ icon, label, active }) => (
            <button key={label} className={`flex flex-col items-center gap-0.5 ${active ? "text-dc-pink-deep" : "text-muted-foreground"}`}>
              {icon}
              <span className="text-[9px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
