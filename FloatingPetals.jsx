import { motion, useReducedMotion } from "framer-motion";

const petals = Array.from({ length: 9 }, (_, i) => ({
  left: `${8 + ((i * 17) % 86)}%`,
  delay: i * 1.3,
  duration: 11 + (i % 4) * 2,
  size: 7 + (i % 3) * 3
}));

export default function FloatingPetals() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <div className="petal-layer" aria-hidden="true">{petals.map((p, i) => <motion.span key={i} className="petal" style={{ left: p.left, width: p.size, height: p.size * 1.35 }} initial={{ y: "-8vh", opacity: 0, rotate: 0 }} animate={{ y: "108vh", opacity: [0, 0.55, 0.45, 0], rotate: 240 }} transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }} />)}</div>;
}
