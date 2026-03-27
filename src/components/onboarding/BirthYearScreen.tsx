import { useState, useRef, useEffect } from "react";

const BirthYearScreen = ({ onNext }: { onNext: () => void }) => {
  const [selectedYear, setSelectedYear] = useState(2000);
  const scrollRef = useRef<HTMLDivElement>(null);
  const years = Array.from({ length: 50 }, (_, i) => 1975 + i);

  useEffect(() => {
    if (scrollRef.current) {
      const idx = years.indexOf(selectedYear);
      const itemHeight = 48;
      scrollRef.current.scrollTop = idx * itemHeight - 96;
    }
  }, []);

  return (
    <div className="min-h-screen dc-gradient-warm flex flex-col items-center px-8 pt-14 pb-8">
      <h2 className="dc-heading text-xl font-semibold text-center mb-2">When were you born?</h2>
      <p className="text-muted-foreground text-sm text-center mb-8">Your cycle can change with age. Knowing it helps us make better predictions.</p>

      <div className="relative w-full max-w-[200px] h-[240px] overflow-hidden">
        {/* Selection highlight */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-12 dc-glass-strong rounded-xl z-10 pointer-events-none" />
        
        <div
          ref={scrollRef}
          className="h-full overflow-y-auto scrollbar-hide py-[96px] snap-y snap-mandatory"
          onScroll={(e) => {
            const scrollTop = e.currentTarget.scrollTop;
            const idx = Math.round(scrollTop / 48);
            if (years[idx]) setSelectedYear(years[idx]);
          }}
        >
          {years.map(year => (
            <div
              key={year}
              className={`h-12 flex items-center justify-center text-lg font-medium snap-center transition-all ${
                year === selectedYear ? "text-dc-pink-deep scale-110 font-bold" : "text-muted-foreground/50"
              }`}
            >
              {year}
            </div>
          ))}
        </div>
      </div>

      <button onClick={onNext} className="w-full dc-btn-primary text-sm mt-8">Select</button>
    </div>
  );
};

export default BirthYearScreen;
