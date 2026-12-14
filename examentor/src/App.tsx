import { useState } from "react";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import KeyNumbers from "./components/KeyNumbers";
import WhyExaMentor from "./components/WhyExaMentor";
import Subjects from "./components/Subjects";
import HowItWorks from "./components/HowItWorks";
import Assessment from "./components/Assessment";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import ScheduleModal from "./components/ScheduleModal";
import { track } from "./lib/analytics";
import { useRevealObserver } from "./lib/motion";

export default function App() {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  useRevealObserver();

  const openSchedule = (source: string) => {
    track("schedule_open", { button: source });
    setScheduleOpen(true);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <TopBar onOpenSchedule={() => openSchedule("top_bar")} />
      <main id="main">
        <Hero onOpenSchedule={() => openSchedule("hero")} />
        <KeyNumbers />
        <WhyExaMentor />
        <Subjects />
        <HowItWorks onOpenSchedule={() => openSchedule("how_it_works")} />
        <Assessment />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ScheduleModal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
      />
    </>
  );
}
