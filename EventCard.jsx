import { motion } from "framer-motion";
import { MapPin, Clock, CalendarDays, ArrowUpRight } from "lucide-react";

const art = {
  haldi: <>
  <img
    src="images/Golden Haldi Ceremony Decor.png"
    alt=""
    className="event-art-image"
    style={{ width: "100%", height: "100%", objectFit: "cover", marginTop: "-1rem" }}
  />
  <span className="art-caption">
</span>
  
</>,
  shanti: <><img
    src="images/Grah Shanti Ceremony with Sacred Fire.png"
    alt=""
    className="event-art-image"
    style={{ width: "100%", height: "100%", objectFit: "cover", marginTop: "-1rem" }}
  />
  <span className="art-caption">
</span></>,
  wedding: <><img
    src="images/Opulent Indian Wedding Mandap Invitation.png" 
    alt=""
    className="event-art-image"
    style={{ width: "100%", height: "100%", objectFit: "cover", marginTop: "-1rem" }}
  />
  <span className="art-caption">
</span></>
};

export default function EventCard({ event, index }) {
  return (
    <motion.article className={`event-card ${event.tone}`} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.65, delay: index * 0.12 }}>
      <div className="event-art" aria-hidden="true">{art[event.tone]}<span className="event-number">{event.number}</span></div>
      <div className="event-info">
        <span className="event-kicker">THE CELEBRATION</span> 
        <h3>{event.title}</h3>
        <p className="event-note">{event.note}</p>
        <div className="event-meta">
          <p><CalendarDays size={16} /><span>{event.date}</span></p>
          <p><Clock size={16} /><span>{event.time}</span></p>
          <p className="venue-line"><MapPin size={16} /><span><strong>{event.venue}</strong><br />{event.address.map((line) => <span key={line}>{line}<br /></span>)}</span></p>
        </div>
        <a className="directions-link" href={event.mapUrl} target="_blank" rel="noreferrer">GET DIRECTIONS 📍 <ArrowUpRight size={16} /></a>
      </div>
    </motion.article>
  );
}
