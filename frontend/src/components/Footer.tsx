import { useState } from "react";
import { Link } from "react-router-dom";
import { Coffee, Instagram, Facebook, MapPin, Phone, Mail, Send } from "lucide-react";
import { useToast } from "../context/ToastContext";

const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast("Subscribed! We'll send you the weekly brew.");
    setEmail("");
  };

  return (
    <footer className="mt-24 bg-ink-900 text-paper-100">
      <div className="max-w-7xl 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-10">
        <div className="sm:col-span-2 md:col-span-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-full bg-clay-500 flex items-center justify-center">
              <Coffee className="w-5 h-5 text-paper-50" aria-hidden />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-paper-50">FFC Cafe</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-clay-400">
                Brewed in Bhaktapur
              </p>
            </div>
          </div>
          <p className="text-paper-100/70 text-sm leading-relaxed max-w-sm mb-6">
            From the first chiya at sunrise to the last latte at closing — we
            believe a cafe is more than a menu. It's a corner of Bhaktapur that
            feels like home.
          </p>

          {/* Newsletter */}
          <form onSubmit={handleSubscribe} className="max-w-sm mb-6">
            <label
              htmlFor="footer-email"
              className="block text-clay-400 uppercase tracking-[0.25em] text-xs font-medium mb-2"
            >
              Get the weekly brew
            </label>
            <div className="flex gap-2">
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-paper-100/10 border border-paper-100/15 focus:border-clay-400 rounded-full px-4 py-2.5 text-sm text-paper-50 placeholder-paper-100/40 outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-clay-500 hover:bg-clay-600 text-paper-50 w-11 h-11 rounded-full flex items-center justify-center transition-colors flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-clay-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
              >
                <Send className="w-4 h-4" aria-hidden />
              </button>
            </div>
          </form>

          <div className="flex gap-3">
            {[
              { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
              { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`FFC Cafe on ${s.label}`}
                className="w-10 h-10 rounded-full bg-paper-100/10 hover:bg-clay-500 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-clay-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
              >
                <s.icon className="w-4 h-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>

        <nav className="md:col-span-3" aria-label="Footer">
          <h4 className="text-paper-50 font-medium mb-4 text-xs uppercase tracking-[0.25em]">
            Explore
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/menu" className="hover:text-clay-400 transition-colors">
                Menu
              </Link>
            </li>
            <li>
              <Link to="/reservation" className="hover:text-clay-400 transition-colors">
                Reservation
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-clay-400 transition-colors">
                Our Story
              </Link>
            </li>
            <li>
              <Link to="/reviews" className="hover:text-clay-400 transition-colors">
                Reviews
              </Link>
            </li>
            <li>
              <Link to="/events" className="hover:text-clay-400 transition-colors">
                Events
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-clay-400 transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <address className="md:col-span-4 not-italic">
          <h4 className="text-paper-50 font-medium mb-4 text-xs uppercase tracking-[0.25em]">
            Visit
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="w-4 h-4 text-clay-400 mt-0.5 flex-shrink-0" aria-hidden />
              <a
                href="https://www.google.com/maps/place/Foods+%26+Fun+Center+(FFC)/@27.6721208,85.3723907,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-clay-400 transition-colors"
              >
                Foods & Fun Center (FFC)
                <br />
                Bhaktapur, Nepal
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="w-4 h-4 text-clay-400 flex-shrink-0" aria-hidden />
              <a
                href="tel:+9779800000000"
                className="hover:text-clay-400 transition-colors"
              >
                +977 980-000-0000
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="w-4 h-4 text-clay-400 flex-shrink-0" aria-hidden />
              <a
                href="mailto:ffccafe@gmail.com"
                className="hover:text-clay-400 transition-colors"
              >
                ffccafe@gmail.com
              </a>
            </li>
          </ul>
          <p className="mt-5 text-clay-400 text-xs uppercase tracking-[0.3em]">
            Mon – Sun · 7 AM – 10 PM
          </p>
        </address>
      </div>

      <div className="border-t border-paper-100/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-paper-100/50 text-xs">
          <p>© {new Date().getFullYear()} FFC Cafe. Brewed with ♥ in Bhaktapur.</p>
          <p className="font-display italic">यहाँ चिया, खाना र साथी सबै भेटिन्छ</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
