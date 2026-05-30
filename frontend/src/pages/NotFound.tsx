import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Coffee, ArrowLeft, Search } from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

const popularLinks = [
  { to: "/menu", label: "Browse Menu" },
  { to: "/gallery", label: "Photo Gallery" },
  { to: "/reservation", label: "Reserve a Table" },
  { to: "/contact", label: "Contact Us" },
];

const NotFound = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/menu?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="py-32 min-h-[80vh] flex items-center">
      <Container>
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex w-20 h-20 rounded-full bg-clay-50 items-center justify-center mb-8 animate-float">
            <Coffee className="w-9 h-9 text-clay-500" />
          </div>
          <p className="text-clay-500 uppercase tracking-[0.3em] text-xs font-medium mb-4">
            Lost your way?
          </p>
          <h1 className="font-display text-7xl sm:text-8xl text-ink-900 leading-none mb-5">
            4<em className="text-clay-500 not-italic">0</em>4
          </h1>
          <p className="text-ink-500 text-lg mb-8 leading-relaxed">
            We couldn't find that page. But the kettle's on, and there's always a
            seat for you back home.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="max-w-sm mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500/60 w-4 h-4" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the menu..."
                className="w-full bg-paper-100 border border-paper-200 focus:border-clay-400 rounded-full pl-11 pr-5 py-3 text-ink-900 placeholder-ink-500/50 outline-none transition-colors text-sm"
              />
            </div>
          </form>

          <Link to="/">
            <Button size="lg">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>

          {/* Popular links */}
          <div className="mt-12 pt-8 border-t border-paper-200">
            <p className="text-ink-500 text-xs uppercase tracking-[0.25em] mb-4">
              Popular pages
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {popularLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="bg-paper-100 hover:bg-paper-200 border border-paper-200 text-ink-700 px-4 py-2 rounded-full text-sm transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default NotFound;
