import { useState } from "react";
import { Calendar } from "lucide-react";

interface Props {
  value: string; // YYYY-MM-DD
  onChange: (date: string) => void;
}

const toIso = (d: Date): string => {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface ChipDay {
  iso: string;
  label: string;
  sub: string;
}

const buildDays = (count: number): ChipDay[] => {
  const today = new Date();
  return Array.from({ length: count }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    let label: string;
    if (i === 0) label = "Today";
    else if (i === 1) label = "Tomorrow";
    else label = dayLabels[d.getDay()];
    const sub = `${d.getDate()} ${d.toLocaleString("default", { month: "short" })}`;
    return { iso: toIso(d), label, sub };
  });
};

const DateChips = ({ value, onChange }: Props) => {
  const [showCustom, setShowCustom] = useState(false);
  const days = buildDays(7);
  const today = days[0].iso;
  const isInChips = days.some((d) => d.iso === value);

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
        {days.map((d) => {
          const selected = d.iso === value;
          return (
            <button
              type="button"
              key={d.iso}
              onClick={() => onChange(d.iso)}
              aria-pressed={selected}
              className={`snap-start flex-shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-2xl border transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-clay-400 focus:ring-offset-2 focus:ring-offset-paper-50 ${
                selected
                  ? "bg-clay-500 text-paper-50 border-clay-500 shadow-soft"
                  : "bg-paper-100 text-ink-700 border-paper-200 hover:border-clay-200"
              }`}
            >
              <span className="text-xs uppercase tracking-wider font-medium">
                {d.label}
              </span>
              <span className="font-display text-lg leading-none mt-1">{d.sub}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setShowCustom((v) => !v)}
          aria-pressed={showCustom}
          className={`snap-start flex-shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-2xl border transition-all active:scale-95 focus:outline-none focus:ring-2 focus:ring-clay-400 ${
            showCustom || !isInChips
              ? "bg-ink-900 text-paper-50 border-ink-900"
              : "bg-paper-100 text-ink-700 border-paper-200 hover:border-clay-200"
          }`}
        >
          <Calendar className="w-5 h-5 mb-1" />
          <span className="text-xs uppercase tracking-wider font-medium">More</span>
        </button>
      </div>

      {(showCustom || !isInChips) && (
        <div className="mt-3 animate-fade-in">
          <input
            type="date"
            min={today}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label="Pick a custom date"
            className="w-full bg-paper-100 border border-paper-200 focus:border-clay-400 rounded-xl px-4 py-3 text-ink-900 outline-none transition-colors"
          />
        </div>
      )}
    </div>
  );
};

export default DateChips;
