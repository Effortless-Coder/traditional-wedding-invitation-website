import { motion } from "framer-motion";
import { useCountdown } from "../hooks/useCountdown";

const units = [
  ["days", "DAYS"], ["hours", "HOURS"], ["minutes", "MINUTES"], ["seconds", "SECONDS"]
];

export default function Countdown() {
  const time = useCountdown();
  return (
    <section
  className="countdown-section section-pad"
  id="countdown"
  style={{
    backgroundImage: "url('images/Luxurious Red and Gold Wedding Mandap.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  }}
>
      <div className="countdown-pattern" />
      <div className="section-heading countdown-heading">
        <span className="eyebrow">A NEW CHAPTER AWAITS</span>
        <div className="ornament-rule"><span></span></div>
        <h2>The Big Day<br /><i>Is Almost Here</i></h2>
        <p>Counting down to the beginning of forever.</p>
      </div>
      {time.complete ? <motion.p className="big-day" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>THE BIG DAY IS HERE!</motion.p> :
        <div className="countdown-grid">
          {units.map(([key, label]) => <div className="count-unit" key={key}>
            <div className="count-number" key={`${key}-${time[key]}`}>{String(time[key]).padStart(2, "0")}</div>
            <span>{label}</span>
          </div>)}
        </div>}
     <p
  className="countdown-date"
  style={{ color: "#ffffff", backgroundColor: "#8b5e3c", opacity: 0.8, padding: "0.5rem 1rem", borderRadius: "0.5rem", display: "inline-block", marginTop: "1rem" }}
  
>
  <b><u><h2>29 JANUARY 2027 <span>·</span> 7:00 PM <span>·</span> IST</h2></u></b>
</p>
    </section>
  );
}
