import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: "smooth" });

  if (!visible) return null;

  return (
    <button
      onClick={scrollUp}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-20 w-12 h-12 bg-paper-50 border border-paper-200 rounded-full shadow-soft-lg flex items-center justify-center text-ink-700 hover:bg-clay-500 hover:text-paper-50 hover:border-clay-500 transition-all active:scale-90 animate-fade-up"
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
};

export default BackToTop;
