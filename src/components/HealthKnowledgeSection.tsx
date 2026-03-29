import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

import pcosImg from "@/assets/health/pcos.jpg";
import dischargeImg from "@/assets/health/discharge.jpg";
import fibroidsImg from "@/assets/health/fibroids.jpg";
import heavyImg from "@/assets/health/heavy-periods.jpg";
import absentImg from "@/assets/health/absent-periods.jpg";
import contraceptionImg from "@/assets/health/contraception.jpg";
import sexualImg from "@/assets/health/sexual-wellness.jpg";
import hygieneImg from "@/assets/health/hygiene.jpg";
import nutritionImg from "@/assets/health/nutrition.jpg";
import menopauseImg from "@/assets/health/menopause.jpg";
import doctorImg from "@/assets/health/doctor.jpg";
import yeastImg from "@/assets/health/yeast-infection.jpg";
import utisImg from "@/assets/health/utis.jpg";
import bvImg from "@/assets/health/bv.jpg";

interface TopicItem {
  emoji: string;
  text: string;
}

interface HealthTopic {
  title: string;
  image: string;
  color: string;
  border: string;
  headerEmoji: string;
  category: string;
  items: TopicItem[];
}

const topics: HealthTopic[] = [
  {
    title: "PCOD / PCOS", category: "Conditions & Disorders",
    image: pcosImg, color: "bg-dc-lavender", border: "border-dc-lavender-medium", headerEmoji: "🔬",
    items: [
      { emoji: "🔄", text: "Irregular or missed periods due to hormonal imbalance" },
      { emoji: "⚖️", text: "Unexplained weight gain, especially around the belly" },
      { emoji: "😣", text: "Acne, oily skin, and excess facial or body hair (hirsutism)" },
      { emoji: "🥚", text: "Ovaries develop small fluid-filled sacs (cysts)" },
      { emoji: "🩸", text: "Can cause heavy bleeding when periods do occur" },
      { emoji: "🍽️", text: "Insulin resistance is common — diet & exercise help manage it" },
      { emoji: "💊", text: "Treatment includes hormonal pills, metformin & lifestyle changes" },
      { emoji: "👩‍⚕️", text: "Affects 1 in 10 women — early diagnosis is key" },
    ],
  },
  {
    title: "Uterine Fibroids", category: "Conditions & Disorders",
    image: fibroidsImg, color: "bg-dc-pink", border: "border-dc-pink-medium", headerEmoji: "🔴",
    items: [
      { emoji: "🧬", text: "Non-cancerous growths in or on the uterus wall" },
      { emoji: "🩸", text: "Can cause very heavy or prolonged menstrual bleeding" },
      { emoji: "😖", text: "Pelvic pain, pressure, and frequent urination" },
      { emoji: "📏", text: "Range from tiny seedlings to large masses" },
      { emoji: "👶", text: "May affect fertility or cause complications in pregnancy" },
      { emoji: "💊", text: "Managed with medication, hormonal therapy or surgery" },
    ],
  },
  {
    title: "Heavy Periods", category: "Conditions & Disorders",
    image: heavyImg, color: "bg-dc-pink", border: "border-dc-coral", headerEmoji: "🩸",
    items: [
      { emoji: "⏱️", text: "Bleeding lasting more than 7 days is considered heavy" },
      { emoji: "🔄", text: "Soaking through a pad/tampon every 1-2 hours" },
      { emoji: "🫧", text: "Passing blood clots larger than a coin" },
      { emoji: "😴", text: "Can cause fatigue, dizziness, and anemia (low iron)" },
      { emoji: "⚠️", text: "Causes include fibroids, PCOS, thyroid issues, or clotting disorders" },
      { emoji: "🍎", text: "Iron-rich foods and supplements help manage anemia" },
      { emoji: "💊", text: "Hormonal treatments, IUDs, or surgery may help" },
      { emoji: "👩‍⚕️", text: "Always consult a doctor if bleeding disrupts daily life" },
    ],
  },
  {
    title: "Absent Periods", category: "Conditions & Disorders",
    image: absentImg, color: "bg-dc-lavender", border: "border-dc-lavender-deep", headerEmoji: "❌",
    items: [
      { emoji: "🤰", text: "First rule out pregnancy — the most common cause" },
      { emoji: "⚖️", text: "Extreme weight loss, stress, or over-exercising can stop periods" },
      { emoji: "🧠", text: "Hypothalamic amenorrhea — brain signals to ovaries are disrupted" },
      { emoji: "🦋", text: "Thyroid disorders (hypo/hyperthyroidism) affect cycles" },
      { emoji: "💊", text: "Certain medications or birth control may suppress periods" },
      { emoji: "🩺", text: "Missing 3+ periods in a row (amenorrhea) needs medical evaluation" },
    ],
  },
  {
    title: "Discharge & Types", category: "Infections & Discharge",
    image: dischargeImg, color: "bg-dc-peach", border: "border-dc-pink-medium", headerEmoji: "💧",
    items: [
      { emoji: "⚪", text: "White & thick — normal before/after period (progesterone phase)" },
      { emoji: "🫧", text: "Clear & stretchy — fertile window, indicates ovulation" },
      { emoji: "🟡", text: "Yellow/green with odor — possible infection (see a doctor)" },
      { emoji: "🟤", text: "Brown discharge — old blood, common at start/end of period" },
      { emoji: "🩸", text: "Pink discharge — light bleeding, implantation or hormonal shifts" },
      { emoji: "🧼", text: "Cottage cheese texture — may indicate yeast infection" },
      { emoji: "🐟", text: "Fishy smell with gray discharge — could be Bacterial Vaginosis" },
      { emoji: "✅", text: "Discharge is normal! It keeps the vagina clean & healthy" },
    ],
  },
  {
    title: "Yeast Infections", category: "Infections & Discharge",
    image: yeastImg, color: "bg-dc-peach", border: "border-dc-pink-medium", headerEmoji: "🍞",
    items: [
      { emoji: "🔬", text: "Caused by overgrowth of Candida fungus in the vagina" },
      { emoji: "🔥", text: "Itching, burning, and irritation around the vulva" },
      { emoji: "⚪", text: "Thick, white, cottage cheese-like discharge (usually odorless)" },
      { emoji: "😖", text: "Pain or burning during urination or intercourse" },
      { emoji: "💊", text: "Treated with antifungal creams, suppositories, or oral medication" },
      { emoji: "🍬", text: "High sugar diets and antibiotics can trigger yeast infections" },
      { emoji: "👗", text: "Wear breathable cotton underwear and avoid tight clothing" },
      { emoji: "🔄", text: "Recurring infections (4+ per year) need medical evaluation" },
    ],
  },
  {
    title: "UTIs", category: "Infections & Discharge",
    image: utisImg, color: "bg-dc-teal-light", border: "border-dc-teal", headerEmoji: "💦",
    items: [
      { emoji: "🔥", text: "Burning or stinging sensation when urinating" },
      { emoji: "🚽", text: "Frequent urge to urinate, even when bladder is empty" },
      { emoji: "🌡️", text: "Cloudy, dark, or strong-smelling urine" },
      { emoji: "😖", text: "Pelvic pain or pressure in the lower abdomen" },
      { emoji: "🦠", text: "Usually caused by E. coli bacteria entering the urethra" },
      { emoji: "💧", text: "Drink plenty of water to flush out bacteria" },
      { emoji: "🧼", text: "Wipe front to back and urinate after intercourse" },
      { emoji: "💊", text: "Antibiotics are the standard treatment — don't delay" },
    ],
  },
  {
    title: "Bacterial Vaginosis", category: "Infections & Discharge",
    image: bvImg, color: "bg-dc-lavender", border: "border-dc-lavender-deep", headerEmoji: "🦠",
    items: [
      { emoji: "⚖️", text: "Caused by imbalance of natural vaginal bacteria" },
      { emoji: "🐟", text: "Fishy odor, especially after intercourse" },
      { emoji: "🩶", text: "Thin, grayish-white discharge" },
      { emoji: "🔥", text: "May cause itching or burning (but often no symptoms)" },
      { emoji: "💊", text: "Treated with antibiotics (metronidazole or clindamycin)" },
      { emoji: "🚫", text: "Douching and scented products increase BV risk" },
      { emoji: "🔄", text: "Can recur — probiotics may help maintain healthy flora" },
      { emoji: "⚠️", text: "Untreated BV increases risk of STIs and pregnancy complications" },
    ],
  },
  {
    title: "Contraception", category: "Sexual & Reproductive Health",
    image: contraceptionImg, color: "bg-dc-teal-light", border: "border-dc-teal", headerEmoji: "💊",
    items: [
      { emoji: "💊", text: "Birth control pills — taken daily, regulate hormones & periods" },
      { emoji: "🔗", text: "IUD (Copper/Hormonal) — long-term, placed inside the uterus" },
      { emoji: "💉", text: "Depo shot — injection every 3 months" },
      { emoji: "🩹", text: "Patch — worn on skin, changed weekly" },
      { emoji: "🛡️", text: "Condoms — also protect against STIs" },
      { emoji: "📅", text: "Fertility awareness — tracking ovulation (less reliable)" },
      { emoji: "⚡", text: "Emergency contraception — within 72 hours of unprotected sex" },
      { emoji: "👩‍⚕️", text: "Consult a doctor to find the best method for you" },
    ],
  },
  {
    title: "Sexual Wellness", category: "Sexual & Reproductive Health",
    image: sexualImg, color: "bg-dc-peach", border: "border-dc-pink-medium", headerEmoji: "💕",
    items: [
      { emoji: "🛡️", text: "Use protection — condoms prevent STIs and pregnancy" },
      { emoji: "🩸", text: "Sex during period is safe — may relieve cramps" },
      { emoji: "💧", text: "Vaginal dryness is normal — use water-based lubricants" },
      { emoji: "😣", text: "Pain during sex (dyspareunia) — don't ignore it, see a doctor" },
      { emoji: "🧼", text: "Urinate after sex to reduce UTI risk" },
      { emoji: "🗣️", text: "Open communication with partner about comfort & consent" },
      { emoji: "🩺", text: "Regular STI screenings are important for sexual health" },
    ],
  },
  {
    title: "Menstrual Hygiene", category: "Wellness & Self-Care",
    image: hygieneImg, color: "bg-dc-pink", border: "border-dc-pink-medium", headerEmoji: "🧼",
    items: [
      { emoji: "🩹", text: "Change pads every 4-6 hours to prevent bacterial growth" },
      { emoji: "🫧", text: "Tampons should be changed every 4-8 hours (avoid TSS risk)" },
      { emoji: "🥤", text: "Menstrual cups — reusable, eco-friendly, lasts up to 12 hours" },
      { emoji: "🩲", text: "Period underwear — comfortable backup or standalone option" },
      { emoji: "🚿", text: "Wash genital area with plain water — avoid scented products" },
      { emoji: "🚫", text: "Never use douches or vaginal deodorants — they disrupt pH" },
      { emoji: "🗑️", text: "Dispose of products hygienically — wrap and bin, never flush" },
    ],
  },
  {
    title: "Nutrition & Lifestyle", category: "Wellness & Self-Care",
    image: nutritionImg, color: "bg-dc-teal-light", border: "border-dc-teal", headerEmoji: "🥗",
    items: [
      { emoji: "🥬", text: "Iron-rich foods (spinach, lentils) combat period-related anemia" },
      { emoji: "🐟", text: "Omega-3 fatty acids (fish, flaxseed) reduce inflammation & cramps" },
      { emoji: "🍫", text: "Dark chocolate — magnesium helps with cramps & mood" },
      { emoji: "💧", text: "Stay hydrated — water reduces bloating and headaches" },
      { emoji: "🏃‍♀️", text: "Light exercise (yoga, walking) eases cramps & boosts mood" },
      { emoji: "😴", text: "Sleep 7-9 hours — poor sleep worsens PMS symptoms" },
      { emoji: "☕", text: "Limit caffeine & salt — they increase bloating & breast tenderness" },
      { emoji: "🧘", text: "Stress management (meditation) helps regulate hormones" },
    ],
  },
  {
    title: "Menopause", category: "Life Stages & Medical",
    image: menopauseImg, color: "bg-dc-lavender", border: "border-dc-lavender-medium", headerEmoji: "🌸",
    items: [
      { emoji: "📅", text: "Menopause = no periods for 12 consecutive months (avg age 51)" },
      { emoji: "🔥", text: "Hot flashes & night sweats are the most common symptoms" },
      { emoji: "😴", text: "Sleep disturbances and mood changes are very common" },
      { emoji: "🦴", text: "Bone density decreases — increased risk of osteoporosis" },
      { emoji: "💧", text: "Vaginal dryness and decreased libido may occur" },
      { emoji: "🔄", text: "Perimenopause (transition) can last 4-8 years before menopause" },
      { emoji: "💊", text: "HRT (Hormone Replacement Therapy) helps manage severe symptoms" },
      { emoji: "🏋️‍♀️", text: "Weight-bearing exercise & calcium protect bone health" },
    ],
  },
  {
    title: "When to See a Doctor", category: "Life Stages & Medical",
    image: doctorImg, color: "bg-dc-pink", border: "border-dc-coral", headerEmoji: "🩺",
    items: [
      { emoji: "🔴", text: "Periods lasting more than 8 days or extremely heavy flow" },
      { emoji: "❌", text: "Missing 3+ periods in a row (not pregnant)" },
      { emoji: "😖", text: "Severe pain that doesn't improve with OTC painkillers" },
      { emoji: "🩸", text: "Bleeding between periods or after sex" },
      { emoji: "🟡", text: "Unusual discharge with strong odor or color changes" },
      { emoji: "🔄", text: "Sudden changes in cycle length or flow pattern" },
      { emoji: "🤒", text: "Fever, chills, or nausea during your period" },
      { emoji: "💊", text: "If symptoms significantly affect your daily life or mental health" },
    ],
  },
];

const CATEGORY_EMOJIS: Record<string, string> = {
  "Conditions & Disorders": "🩺",
  "Infections & Discharge": "🔬",
  "Sexual & Reproductive Health": "💕",
  "Wellness & Self-Care": "🧘",
  "Life Stages & Medical": "🌸",
};

const CATEGORY_ORDER = [
  "Conditions & Disorders",
  "Infections & Discharge",
  "Sexual & Reproductive Health",
  "Wellness & Self-Care",
  "Life Stages & Medical",
];

const HealthKnowledgeSection = ({ searchQuery = "" }: { searchQuery?: string }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const filtered = searchQuery
    ? topics.filter(t =>
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.items.some(item => item.text.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : topics;

  const grouped = CATEGORY_ORDER.map(cat => ({
    category: cat,
    emoji: CATEGORY_EMOJIS[cat],
    items: filtered.filter(t => t.category === cat),
  })).filter(g => g.items.length > 0);

  return (
    <div className="px-5 pb-4">
      {filtered.length === 0 && searchQuery && (
        <p className="text-xs text-muted-foreground text-center py-4">No health topics match "{searchQuery}"</p>
      )}
      {grouped.map((group) => (
        <div key={group.category} className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">{group.emoji}</span>
            <h3 className="font-bold text-sm text-foreground">{group.category}</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {group.items.map((topic, i) => {
              const origIndex = topics.indexOf(topic);
              const isExpanded = expandedIndex === origIndex;
              return (
                <motion.div
                  key={topic.title}
                  className={`rounded-2xl overflow-hidden ${isExpanded ? "col-span-3" : ""}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  layout
                >
                  <button
                    onClick={() => setExpandedIndex(isExpanded ? null : origIndex)}
                    className="w-full text-left"
                  >
                    <div className={`relative ${isExpanded ? "h-36" : "aspect-square"} overflow-hidden rounded-2xl`}>
                      <img
                        src={topic.image}
                        alt={topic.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-2.5">
                        <span className="text-lg">{topic.headerEmoji}</span>
                        <h4 className="font-bold text-white text-[11px] leading-tight drop-shadow-md mt-0.5">
                          {topic.title}
                        </h4>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className={`p-3 space-y-2 ${topic.color} rounded-b-2xl`}>
                          {topic.items.map((item, j) => (
                            <motion.div
                              key={j}
                              className="flex items-start gap-2 bg-background/40 rounded-xl p-2.5"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: j * 0.03 }}
                            >
                              <span className="text-base shrink-0">{item.emoji}</span>
                              <p className="text-[11px] text-foreground/80 leading-relaxed">{item.text}</p>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HealthKnowledgeSection;
