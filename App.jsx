import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import InvitationGate from "./components/InvitationGate";
import WelcomeSection from "./components/WelcomeSection";
import EventSection from "./components/EventSection";
import Countdown from "./components/Countdown";
import MusicPlayer from "./components/MusicPlayer";
import Footer from "./components/Footer";
import FloatingPetals from "./components/FloatingPetals";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicStart, setMusicStart] = useState(0);
  const [gateKey, setGateKey] = useState(0);
  const reduceMotion = useReducedMotion();

  function openInvitation() {
    setOpened(true);
    setMusicStart((v) => v + 1);
  }

  function replayInvitation() {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    setOpened(false);
    setGateKey((v) => v + 1);
  }

  return (
    <main>
      <AnimatePresence>
        {!opened && <motion.div key={gateKey} className="gate-layer" exit={{ opacity: 0 }} transition={{ duration: 1.8 }}><InvitationGate onOpen={openInvitation} /></motion.div>}
      </AnimatePresence>
      {opened && <motion.div className="site-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.05 }}>
        <FloatingPetals />
        <MusicPlayer startSignal={musicStart} />
        <WelcomeSection />
        <EventSection />
        <Countdown />
        <Footer onReplay={replayInvitation} />
      </motion.div>}
    </main>
  );
}
