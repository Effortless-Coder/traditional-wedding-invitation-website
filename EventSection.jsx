import { motion } from "framer-motion";
import { events } from "../data/events";
import EventCard from "./EventCard";

export default function EventSection() {
  return (
    <section className="events-section section-pad" id="celebrations">
      <div className="section-heading">
        <span className="eyebrow">SAVE THE DATES</span>
        <div className="ornament-rule"><span>✧</span></div>
        <motion.h2 initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Let's Celebrate<br /><i>Together</i></motion.h2>
        <p>Three beautiful occasions, one unforgettable celebration.</p>
      </div>
      <div className="events-grid">
        {events.map((event, index) => <EventCard key={event.id} event={event} index={index} />)}
      </div>
    </section>
  );
}
