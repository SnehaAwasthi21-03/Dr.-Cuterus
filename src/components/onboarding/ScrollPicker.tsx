import { useRef, useEffect, useCallback, useState } from "react";

interface ScrollPickerProps {
  items: (string | number)[];
  selected: string | number;
  onSelect: (item: string | number) => void;
  suffix?: string;
  itemHeight?: number;
  visibleItems?: number;
}

const ScrollPicker = ({ items, selected, onSelect, suffix, itemHeight = 52, visibleItems = 5 }: ScrollPickerProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const centerOffset = Math.floor(visibleItems / 2) * itemHeight;
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout>>();

  const scrollToItem = useCallback((item: string | number, smooth = false) => {
    if (!scrollRef.current) return;
    const idx = items.indexOf(item);
    if (idx === -1) return;
    scrollRef.current.scrollTo({ top: idx * itemHeight, behavior: smooth ? "smooth" : "auto" });
  }, [items, itemHeight]);

  useEffect(() => {
    scrollToItem(selected);
  }, []);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    setIsScrolling(true);
    clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => setIsScrolling(false), 150);
    const idx = Math.round(scrollRef.current.scrollTop / itemHeight);
    const clamped = Math.max(0, Math.min(items.length - 1, idx));
    if (items[clamped] !== selected) onSelect(items[clamped]);
  };

  return (
    <div className="relative w-full" style={{ height: visibleItems * itemHeight }}>
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[hsl(var(--background))] to-transparent z-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[hsl(var(--background))] to-transparent z-20 pointer-events-none" />
      <div
        className="absolute left-0 right-0 z-10 pointer-events-none rounded-2xl dc-glass"
        style={{ top: centerOffset, height: itemHeight }}
      />
      <div
        ref={scrollRef}
        className="h-full overflow-y-auto scrollbar-hide snap-y snap-mandatory"
        style={{ paddingTop: centerOffset, paddingBottom: centerOffset }}
        onScroll={handleScroll}
      >
        {items.map((item) => {
          const isSelected = item === selected;
          return (
            <div
              key={item}
              className="snap-center flex items-center justify-center gap-2 transition-all duration-200"
              style={{ height: itemHeight }}
              onClick={() => { onSelect(item); scrollToItem(item, true); }}
            >
              <span className={`text-lg font-medium transition-all duration-200 cursor-pointer ${
                isSelected ? "text-foreground font-bold text-2xl" : "text-muted-foreground/40"
              }`}>
                {item}
              </span>
              {suffix && isSelected && (
                <span className="text-lg font-medium text-muted-foreground">{suffix}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ScrollPicker;
