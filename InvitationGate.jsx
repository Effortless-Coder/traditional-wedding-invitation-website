
import { useState } from "react";
import { motion } from "framer-motion";

export default function InvitationGate({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const doorTransition = {
    duration: 1.35,
    ease: [0.65, 0, 0.35, 1]
  };

  function handleOpen() {
    if (isOpening) return;
    setIsOpening(true);
  }

  return (
    <motion.div
      className="gate-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65 }}
      onClick={handleOpen}
      style={{ cursor: isOpening ? "default" : "pointer" }}
    >
      <div className="gate-glow" />

      <div className="gate-topline">
        
      </div>

      <motion.div
        className="gate-door gate-door-left"
        animate={
          isOpening
            ? { rotateY: -105, x: -12 }
            : { rotateY: 0, x: 0 }
        }
        transition={doorTransition}
        onAnimationComplete={() => {
          if (isOpening) onOpen();
        }}
      >
        <div className="door-panel">
          <span className="door-flower">✿</span>
          <span className="door-line" />
          <span className="door-flower small">❀</span>
        </div>
      </motion.div>

      <motion.div
        className="gate-door gate-door-right"
        animate={
          isOpening
            ? { rotateY: 105, x: 12 }
            : { rotateY: 0, x: 0 }
        }
        transition={doorTransition}
      >
        <div className="door-panel">
          <span className="door-flower">✿</span>
          <span className="door-line" />
          <span className="door-flower small">❀</span>
        </div>
      </motion.div>

      <div className="gate-copy">
        <span className="eyebrow light"></span>
        <h1><i></i></h1>
        <span className="tap-note">
          
        </span>
      </div>

      <div className="gate-bottom">
        
      </div>
    </motion.div>
  );
}
