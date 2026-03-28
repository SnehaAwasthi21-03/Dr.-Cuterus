import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "./onboarding/SplashScreen";
import SignInScreen from "./onboarding/SignInScreen";
import CreateAccountScreen from "./onboarding/CreateAccountScreen";
import ForYourselfScreen from "./onboarding/ForYourselfScreen";
import HowFoundUsScreen from "./onboarding/HowFoundUsScreen";
import BirthYearScreen from "./onboarding/BirthYearScreen";
import GoalsScreen from "./onboarding/GoalsScreen";
import HelpScreen from "./onboarding/HelpScreen";
import GotItScreen from "./onboarding/GotItScreen";
import CyclePhaseScreen from "./onboarding/CyclePhaseScreen";
import PeriodFeelingsScreen from "./onboarding/PeriodFeelingsScreen";
import CycleMoodScreen from "./onboarding/CycleMoodScreen";
import RegularPeriodsScreen from "./onboarding/RegularPeriodsScreen";
import LastPeriodCalendar from "./onboarding/LastPeriodCalendar";
import LutealPhaseScreen from "./onboarding/LutealPhaseScreen";
import DischargeDecoderScreen from "./onboarding/DischargeDecoderScreen";
import HealthConditionsScreen from "./onboarding/HealthConditionsScreen";
import SymptomsScreen from "./onboarding/SymptomsScreen";
import CycleSymptomsScreen from "./onboarding/CycleSymptomsScreen";
import HeightScreen from "./onboarding/HeightScreen";
import WeightScreen from "./onboarding/WeightScreen";
import EnergyImpactScreen from "./onboarding/EnergyImpactScreen";
import SleepImpactScreen from "./onboarding/SleepImpactScreen";
import MentalHealthScreen from "./onboarding/MentalHealthScreen";
import SleepImprovementScreen from "./onboarding/SleepImprovementScreen";
import SleepHoursScreen from "./onboarding/SleepHoursScreen";
import CalculatingScreen from "./onboarding/CalculatingScreen";
import Dashboard from "./Dashboard";

const screens = [
  "splash", "signin", "create-account",
  // Auth gate: screens below only accessible after sign-in
  "for-yourself", "how-found", "birth-year", "goals", "help", "got-it",
  "for-yourself", "how-found", "birth-year", "goals", "help", "got-it",
  "regular-periods", "last-period", "luteal-phase",
  "discharge-decoder", "health-conditions", "symptoms", "cycle-symptoms",
  "height", "weight",
  "energy-impact", "sleep-impact", "mental-health",
  "sleep-improvement", "sleep-hours",
  "calculating", "dashboard"
] as const;

type Screen = typeof screens[number];

const OnboardingFlow = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [isSignedIn, setIsSignedIn] = useState(false);

  const goTo = (screen: Screen) => setCurrentScreen(screen);
  const next = () => {
    const idx = screens.indexOf(currentScreen);
    if (idx < screens.length - 1) goTo(screens[idx + 1]);
  };

  const handleSignIn = () => {
    setIsSignedIn(true);
    goTo("for-yourself");
  };

  const handleCreateAccount = () => {
    goTo("create-account");
  };

  const handleAccountCreated = () => {
    setIsSignedIn(true);
    goTo("for-yourself");
  };

  // Progress bar (only for data-collection screens, index 3–25)
  const dataScreens = screens.slice(3, -1); // exclude splash, signin, create-account, dashboard
  const dataIdx = dataScreens.indexOf(currentScreen as any);
  const showProgress = dataIdx >= 0;
  const progress = showProgress ? ((dataIdx + 1) / dataScreens.length) * 100 : 0;

  const renderScreen = () => {
    // Auth gate: if not signed in and trying to access post-auth screens
    if (!isSignedIn && screens.indexOf(currentScreen) > 2 && currentScreen !== "dashboard") {
      return (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="min-h-screen dc-gradient-warm flex flex-col items-center justify-center px-8"
        >
          <span className="text-5xl mb-4">🔒</span>
          <h2 className="dc-heading text-xl font-bold text-center mb-2">Sign in to continue</h2>
          <p className="text-muted-foreground text-sm text-center mb-6">
            Please sign in or create an account to continue your wellness journey.
          </p>
          <button onClick={() => goTo("signin")} className="w-full dc-btn-primary text-sm">
            Go to Sign In
          </button>
        </motion.div>
      );
    }

    switch (currentScreen) {
      case "splash": return <SplashScreen onComplete={() => goTo("signin")} />;
      case "signin": return <SignInScreen onSignIn={handleSignIn} onCreateAccount={handleCreateAccount} />;
      case "create-account": return <CreateAccountScreen onSubmit={handleAccountCreated} onBack={() => goTo("signin")} />;
      case "for-yourself": return <ForYourselfScreen onNext={next} />;
      case "how-found": return <HowFoundUsScreen onNext={next} />;
      case "birth-year": return <BirthYearScreen onNext={next} />;
      case "goals": return <GoalsScreen onNext={next} />;
      case "help": return <HelpScreen onNext={next} />;
      case "got-it": return <GotItScreen onNext={next} />;
      case "cycle-phase": return <CyclePhaseScreen onNext={next} />;
      case "period-feelings": return <PeriodFeelingsScreen onNext={next} />;
      case "cycle-mood": return <CycleMoodScreen onNext={next} />;
      case "regular-periods": return <RegularPeriodsScreen onNext={next} />;
      case "last-period": return <LastPeriodCalendar onNext={next} />;
      case "luteal-phase": return <LutealPhaseScreen onNext={next} />;
      case "discharge-decoder": return <DischargeDecoderScreen onNext={next} />;
      case "health-conditions": return <HealthConditionsScreen onNext={next} />;
      case "symptoms": return <SymptomsScreen onNext={next} />;
      case "cycle-symptoms": return <CycleSymptomsScreen onNext={next} />;
      case "height": return <HeightScreen onNext={next} />;
      case "weight": return <WeightScreen onNext={next} />;
      case "energy-impact": return <EnergyImpactScreen onNext={next} />;
      case "sleep-impact": return <SleepImpactScreen onNext={next} />;
      case "mental-health": return <MentalHealthScreen onNext={next} />;
      case "sleep-improvement": return <SleepImprovementScreen onNext={next} />;
      case "sleep-hours": return <SleepHoursScreen onNext={next} />;
      case "calculating": return <CalculatingScreen onComplete={() => goTo("dashboard")} />;
      case "dashboard": return <Dashboard />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen dc-gradient-bg flex items-center justify-center p-4">
      <div className="dc-phone-frame rounded-[2.5rem] dc-glass-strong overflow-hidden shadow-2xl relative">
        {/* Progress bar */}
        {showProgress && currentScreen !== "calculating" && (
          <div className="absolute top-0 left-0 right-0 z-50 px-4 pt-3">
            <div className="h-1 bg-muted/30 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-dc-pink-deep rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35 }}
            className="min-h-screen"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OnboardingFlow;
