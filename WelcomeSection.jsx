import { motion } from "framer-motion";

export default function WelcomeSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-art" role="img" aria-label="Watercolor illustration of an Indian palace garden, mandap, lotus flowers and peacocks" />
      <div className="hero-wash" />
      <motion.div className="hero-content" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
        <span className="eyebrow">TOGETHER WITH THEIR FAMILIES</span>
        <div className="ornament-rule"><span>✧</span></div>
        <h1>Mahek <i>&</i><br />Bhavya</h1>
        <p className="hero-tying">ARE TYING THE KNOT</p>
        <p className="hero-message">Your presence and blessings would make<br className="desktop-break" /> our celebration even more special.</p>
        <div className="hero-date">
          <span className="date-line" />
          <strong>29 JANUARY 2027</strong>
          <span className="date-location">SURAT, GUJARAT</span>
          <span className="date-line" />
        </div>
        <p className="gujarati">Maisuriya Family Warmly Welcomes You.</p>
      </motion.div>
      <a className="scroll-cue" href="#celebrations" aria-label="Scroll to celebrations"><span /> DISCOVER THE CELEBRATIONS</a>
    </section>
  );
}
