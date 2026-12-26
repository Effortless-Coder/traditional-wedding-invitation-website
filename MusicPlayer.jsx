import { useEffect, useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";

export default function MusicPlayer({ startSignal }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(true);

  useEffect(() => {
    if (!startSignal || !audioRef.current || !available) return;
    audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [startSignal, available]);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio || !available) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/public/audio/vidssave.com Wedding Mashup _ Aaj sajeya + Mast magan _ Flute version _ Live shows _ Instrumental 128KBPS.mp3" loop preload="none" onError={() => { setAvailable(false); setPlaying(false); }} />
      <button className="music-toggle" onClick={toggle} aria-label={available ? (playing ? "Pause background music" : "Play background music") : "Background music unavailable"} title={available ? (playing ? "Pause music" : "Play music") : "Add public/audio/wedding.mp3 to enable music"} disabled={!available}>
        {available ? (playing ? <Music2 size={18} /> : <VolumeX size={18} />) : <VolumeX size={18} />}
        <span>{available ? (playing ? "MUSIC ON" : "MUSIC OFF") : "MUSIC N/A"}</span>
      </button>
    </>
  );
}
