const ForYourselfScreen = ({ onNext }: { onNext: () => void }) => (
  <div className="min-h-screen dc-gradient-warm flex flex-col items-center justify-center px-8">
    <h2 className="dc-heading text-xl font-semibold text-center mb-2">Are you using Dr. Cuterus for yourself?</h2>
    <p className="text-muted-foreground text-sm text-center mb-10">This helps us personalize your experience</p>

    <div className="w-full space-y-4">
      <button onClick={onNext} className="w-full dc-btn-primary text-sm py-4">Yes</button>
      <button onClick={onNext} className="w-full dc-glass-strong rounded-2xl py-4 text-sm font-semibold text-foreground hover:bg-white/40 transition-all">
        No, I have a partner code
      </button>
    </div>
  </div>
);

export default ForYourselfScreen;
