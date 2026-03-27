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
import HealthConditionsScreen from "./onboarding/HealthConditionsScreen";
import SymptomsScreen from "./onboarding/SymptomsScreen";
import CalculatingScreen from "./onboarding/CalculatingScreen";
import Dashboard from "./Dashboard";

const screens = [
  "splash", "signin", "create-account", "for-yourself", "how-found",
  "birth-year", "goals", "help", "got-it", "cycle-phase",
  "period-feelings", "cycle-mood", "regular-periods",
  "last-period", "luteal-phase", "health-conditions", "symptoms",
  "calculating", "dashboard"
] as const;

type Screen = typeof screens[number];

const OnboardingFlow = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");

  const goTo = (screen: Screen) => setCurrentScreen(screen);
  const next = () => {
    const idx = screens.indexOf(currentScreen);
    if (idx < screens.length - 1) goTo(screens[idx + 1]);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "splash": return <SplashScreen onComplete={() => goTo("signin")} />;
      case "signin": return <SignInScreen onSignIn={() => goTo("for-yourself")} onCreateAccount={() => goTo("create-account")} />;
      case "create-account": return <CreateAccountScreen onSubmit={() => goTo("for-yourself")} onBack={() => goTo("signin")} />;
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
      case "health-conditions": return <HealthConditionsScreen onNext={next} />;
      case "symptoms": return <SymptomsScreen onNext={next} />;
      case "calculating": return <CalculatingScreen onComplete={() => goTo("dashboard")} />;
      case "dashboard": return <Dashboard />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen dc-gradient-bg flex items-center justify-center p-4">
      <div className="dc-phone-frame rounded-[2.5rem] dc-glass-strong overflow-hidden shadow-2xl">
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
