import { useEffect, useState } from "react";

const TARGET = new Date("2027-01-29T19:00:00+05:30").getTime();

function getRemaining() {
  const distance = Math.max(0, TARGET - Date.now());
  return {
    complete: distance <= 0,
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000),
  };
}

export function useCountdown() {
  const [remaining, setRemaining] = useState(getRemaining);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return remaining;
}
