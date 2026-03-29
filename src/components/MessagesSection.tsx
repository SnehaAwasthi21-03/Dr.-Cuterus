import { useState } from "react";
import { motion } from "framer-motion";
import { Send, User, Search, Bot } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  time: string;
}

const QA: Record<string, string> = {
  "Why is my period late?": "Periods can be late due to stress, weight changes, hormonal imbalances, excessive exercise, or changes in routine. If you miss more than 3 cycles, it's best to consult a doctor. 💗",
  "How to reduce cramps?": "Try a heating pad on your lower abdomen, gentle stretching or yoga, staying hydrated, and anti-inflammatory foods like ginger tea. Over-the-counter pain relief can also help. 🌸",
  "What does discharge mean?": "Vaginal discharge is completely normal! Clear or white discharge is healthy. Changes in color, smell, or consistency may indicate an infection — consult your doctor if concerned. 🦋",
  "Tips for PMS relief": "Stay active with light exercise, eat balanced meals rich in iron & magnesium, get enough sleep, reduce caffeine & salt, and practice mindfulness or deep breathing. 💆‍♀️",
  "Foods to eat during period": "Iron-rich foods (spinach, lentils), omega-3s (salmon, walnuts), dark chocolate, bananas, ginger tea, and plenty of water help ease symptoms and replenish nutrients. 🥗",
  "How to track ovulation?": "Track your basal body temperature each morning, monitor cervical mucus changes (clear & stretchy = fertile), or use ovulation test strips. Ovulation typically occurs 12-16 days before your next period. 📊",
  "Is irregular cycle normal?": "Some irregularity is normal, especially during puberty, postpartum, or perimenopause. Cycles between 21-35 days are considered normal. Consistently irregular cycles should be discussed with a doctor. ✅",
  "Best exercises for cramps": "Walking, gentle yoga (child's pose, cat-cow), swimming, and light stretching help increase blood flow and reduce cramp pain. Avoid intense workouts during heavy flow days. 🧘‍♀️",
};

const QUICK_QUESTIONS = Object.keys(QA);

const MessagesSection = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi there! 👋 I'm your health assistant. Ask me anything about your cycle, symptoms, or wellness tips!",
      time: "Now",
    },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
      time: now,
    };
    const answer = QA[text.trim()] || "Great question! I'd recommend discussing this with your healthcare provider for personalized advice. In the meantime, keep tracking your symptoms — it really helps! 💕";
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: answer,
      time: now,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="flex-1 flex flex-col pb-20">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <Avatar className="w-10 h-10 border-2 border-dc-pink">
          <AvatarFallback className="bg-dc-lavender">
            <User size={18} className="text-dc-pink-deep" />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="font-semibold text-base">Health Assistant</h2>
          <p className="text-[10px] text-muted-foreground">Online • Ask me anything</p>
        </div>
        <button className="w-9 h-9 flex items-center justify-center rounded-xl dc-glass">
          <Search size={16} className="text-muted-foreground" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 space-y-3">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-dc-pink flex items-center justify-center flex-shrink-0 mt-1">
                <Bot size={14} className="text-dc-pink-deep" />
              </div>
            )}
            <div
              className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-dc-pink-deep text-white rounded-br-md"
                  : "dc-glass-strong rounded-bl-md"
              }`}
            >
              <p>{msg.content}</p>
              <p className={`text-[9px] mt-1 ${msg.role === "user" ? "text-white/60" : "text-muted-foreground"}`}>
                {msg.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Questions */}
      {true && (
        <div className="px-5 py-3">
          <p className="text-[10px] font-semibold text-muted-foreground mb-2">Quick questions</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="text-[11px] font-medium px-3 py-1.5 rounded-full dc-glass-strong border border-white/30 text-foreground hover:bg-dc-pink/20 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 dc-glass-strong rounded-2xl px-4 py-2 border border-white/30">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            onClick={() => sendMessage(input)}
            className="w-8 h-8 rounded-full bg-dc-pink-deep flex items-center justify-center"
          >
            <Send size={14} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessagesSection;
