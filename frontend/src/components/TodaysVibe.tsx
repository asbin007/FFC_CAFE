import { useEffect, useState } from "react";
import { Music, Sun, Moon, Coffee } from "lucide-react";

interface Vibe {
  icon: typeof Music;
  mood: string;
  description: string;
  playlist: string;
  color: string;
}

const getVibe = (): Vibe => {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const nepalHour = new Date(utcMs + 5.75 * 3600000).getHours();

  if (nepalHour >= 7 && nepalHour < 11) {
    return {
      icon: Coffee,
      mood: "Morning Calm",
      description: "Soft acoustic, warm chiya, slow start to the day.",
      playlist: "Lo-fi & Acoustic",
      color: "bg-gold-400/10 text-gold-500",
    };
  }
  if (nepalHour >= 11 && nepalHour < 16) {
    return {
      icon: Sun,
      mood: "Afternoon Energy",
      description: "Upbeat indie, cold coffee, good conversations.",
      playlist: "Indie & Chill Pop",
      color: "bg-clay-50 text-clay-500",
    };
  }
  if (nepalHour >= 16 && nepalHour < 20) {
    return {
      icon: Music,
      mood: "Evening Guff",
      description: "Mellow beats, board games out, golden hour light.",
      playlist: "Neo-Soul & R&B",
      color: "bg-clay-100 text-clay-600",
    };
  }
  return {
    icon: Moon,
    mood: "Night Mode",
    description: "We're closed, but dreaming of tomorrow's brew.",
    playlist: "Jazz & Ambient",
    color: "bg-ink-900/10 text-ink-700",
  };
};

const TodaysVibe = () => {
  const [vibe, setVibe] = useState(getVibe());

  useEffect(() => {
    const interval = setInterval(() => setVibe(getVibe()), 60000);
    return () => clearInterval(interval);
  }, []);

  const Icon = vibe.icon;

  return (
    <div className="bg-paper-50 border border-paper-200 rounded-3xl p-6 flex items-center gap-5 hover:shadow-soft transition-shadow">
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${vibe.color}`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-ink-500 mb-0.5">
          Current vibe
        </p>
        <h4 className="font-display text-xl text-ink-900">{vibe.mood}</h4>
        <p className="text-ink-500 text-sm">{vibe.description}</p>
        <p className="text-clay-500 text-xs mt-1 font-medium">
          🎵 {vibe.playlist}
        </p>
      </div>
    </div>
  );
};

export default TodaysVibe;
