import { useRef, useEffect, useCallback, useState, useMemo } from "react";

interface ScrollPickerProps {
  items: (string | number)[];
  selected: string | number;
  onSelect: (item: string | number) => void;
  suffix?: string;
  itemHeight?: number;
  visibleItems?: number;
}

const ScrollPicker = ({ items, selected, onSelect, suffix, itemHeight = 56, visibleItems = 5 }: ScrollPickerProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const centerOffset = Math.floor(visibleItems / 2) * itemHeight;
  const scrollTimeout = useRef<ReturnType<typeof setTimeout>>();

  const selectedIdx = useMemo(() => items.indexOf(selected), [items, selected]);

  const scrollToItem = useCallback((item: string | number, smooth = false) => {
    if (!scrollRef.current) return;
    const idx = items.indexOf(item);
    if (idx === -1) return;
    scrollRef.current.scrollTo({ top: idx * itemHeight, behavior: smooth ? "smooth" : "auto" });
  }, [items, itemHeight]);

  useEffect(() => {
    requestAnimationFrame(() => scrollToItem(selected));
  }, []);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      if (!scrollRef.current) return;
      const idx = Math.round(scrollRef.current.scrollTop / itemHeight);
      const clamped = Math.max(0, Math.min(items.length - 1, idx));
      if (items[clamped] !== selected) onSelect(items[clamped]);
      // Snap to nearest
      scrollRef.current.scrollTo({ top: clamped * itemHeight, behavior: "smooth" });
    }, 80);
  };

  const getItemStyle = (idx: number) => {
    const distance = Math.abs(idx - selectedIdx);
    if (distance === 0) return { opacity: 1, scale: 1.15, blur: 0 };
    if (distance === 1) return { opacity: 0.55, scale: 0.95, blur: 0 };
    if (distance === 2) return { opacity: 0.3, scale: 0.85, blur: 0.5 };
    return { opacity: 0.15, scale: 0.8, blur: 1 };
  };

  return (
    <div className="relative w-full" style={{ height: visibleItems * itemHeight }}>
      {/* Top fade */}
      <div 
        className="absolute top-0 left-0 right-0 z-20 pointer-events-none"
        style={{ 
          height: centerOffset,
          background: "linear-gradient(to bottom, hsl(var(--dc-warm-start)), transparent)"
        }} 
      />
      {/* Bottom fade */}
      <div 
        className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
        style={{ 
          height: centerOffset,
          background: "linear-gradient(to top, hsl(var(--dc-warm-start)), transparent)"
        }} 
      />

      {/* Selection highlight band */}
      <div
        className="absolute left-2 right-2 z-10 pointer-events-none rounded-2xl"
        style={{
          top: centerOffset,
          height: itemHeight,
          background: "linear-gradient(135deg, rgba(255,228,240,0.6), rgba(240,228,255,0.6))",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.5)",
          boxShadow: "0 4px 20px rgba(219,112,147,0.15), inset 0 1px 0 rgba(255,255,255,0.4)",
        }}
      />

      {/* Scrollable items */}
      <div
        ref={scrollRef}
        className="h-full overflow-y-auto scrollbar-hide"
        style={{ paddingTop: centerOffset, paddingBottom: centerOffset }}
        onScroll={handleScroll}
      >
        {items.map((item, idx) => {
          const style = getItemStyle(idx);
          return (
            <div
              key={item}
              className="flex items-center justify-center gap-2 cursor-pointer"
              style={{ height: itemHeight }}
              onClick={() => { onSelect(item); scrollToItem(item, true); }}
            >
              <span
                className="font-semibold transition-all duration-300 ease-out"
                style={{
                  opacity: style.opacity,
                  transform: `scale(${style.scale})`,
                  filter: style.blur > 0 ? `blur(${style.blur}px)` : "none",
                  fontSize: idx === selectedIdx ? "1.75rem" : "1.1rem",
                  color: idx === selectedIdx ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
                }}
              >
                {item}
              </span>
              {suffix && idx === selectedIdx && (
                <span
                  className="text-base font-medium transition-all duration-300"
                  style={{ color: "hsl(var(--muted-foreground))", opacity: 0.8 }}
                >
                  {suffix}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ScrollPicker;
