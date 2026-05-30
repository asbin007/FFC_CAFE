import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface Special {
  title: string;
  description: string;
  price: string;
  badge: string;
  bg: string;
}

const specials: Special[] = [
  {
    title: "Thenduk + Sadeko Combo",
    description: "Any Thenduk + Peanut or Bhatmash Sadeko",
    price: "Rs. 250",
    badge: "Best Value",
    bg: "from-clay-500 to-clay-700",
  },
  {
    title: "Pizza Night Deal",
    description: "Any pizza + 2 cold drinks — perfect for sharing",
    price: "Rs. 450",
    badge: "Popular",
    bg: "from-ink-700 to-ink-900",
  },
  {
    title: "Sekuwa Platter",
    description: "Buff + Chicken Sekuwa with sides — charcoal grilled",
    price: "Rs. 580",
    badge: "Weekend Special",
    bg: "from-clay-600 to-clay-800",
  },
  {
    title: "Choila & Thukpa",
    description: "Buff Choila + Veg Thukpa — Newari meets Tibetan",
    price: "Rs. 520",
    badge: "Chef's Pick",
    bg: "from-leaf-500 to-leaf-600",
  },
];

const SpecialsCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % specials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + specials.length) % specials.length);
  const next = () => setCurrent((c) => (c + 1) % specials.length);

  const s = specials[current];

  return (
    <div className="relative overflow-hidden rounded-3xl">
      <div
        className={`bg-gradient-to-br ${s.bg} p-8 sm:p-10 text-paper-50 transition-all duration-500 relative`}
      >
        <div className="absolute inset-0 bg-noise opacity-15 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span className="text-xs uppercase tracking-[0.3em] text-paper-100/80 font-medium">
              Today's Specials
            </span>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <span className="bg-paper-50/20 text-paper-50 text-xs px-3 py-1 rounded-full font-medium">
              {s.badge}
            </span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl mb-2">{s.title}</h3>
          <p className="text-paper-100/80 text-base mb-4 max-w-md">{s.description}</p>
          <p className="font-display text-2xl text-gold-400 font-bold">{s.price}</p>

          {/* Dots */}
          <div className="flex gap-2 mt-6">
            {specials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to special ${i + 1}`}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? "bg-paper-50 w-6" : "bg-paper-50/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Nav arrows */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-paper-50/10 hover:bg-paper-50/20 flex items-center justify-center text-paper-50 transition-colors"
          aria-label="Previous special"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-paper-50/10 hover:bg-paper-50/20 flex items-center justify-center text-paper-50 transition-colors"
          aria-label="Next special"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default SpecialsCarousel;
