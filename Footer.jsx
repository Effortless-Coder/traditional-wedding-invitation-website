import { motion } from "framer-motion";

export default function Footer({ onReplay }) {
  return (
    <footer className="footer-section">
      <div className="footer-ornament">✧　❀　✧</div>
      <span className="eyebrow">WITH LOVE & BLESSINGS</span>
      <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Mahek <i>&</i> Bhavya</motion.h2>
      <p className="footer-line">WE CAN'T WAIT TO CELEBRATE WITH YOU!</p>
      <p className="gujarati">Maisuriya Family Warmly Welcomes You.</p>
      <button className="replay-button" onClick={onReplay}>↶ &nbsp; REPLAY INVITATION</button>
      <div className="footer-bottom"><span>29 JANUARY 2027</span><span>SURAT, GUJARAT</span></div>
    </footer>
  );
}
