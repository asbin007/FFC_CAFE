import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { useToast } from "../context/ToastContext";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      toast("Message sent. We'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
      setSending(false);
    }, 600);
  };

  const cards = [
    {
      icon: MapPin,
      title: "Visit",
      lines: ["Foods & Fun Center (FFC)", "Bhaktapur, Nepal"],
    },
    { icon: Phone, title: "Call", lines: ["+977 980-000-0000", "7 AM – 9 PM"] },
    {
      icon: Mail,
      title: "Email",
      lines: ["ffccafe@gmail.com", "We reply within 24h"],
    },
  ];

  return (
    <div className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Say hello"
          subtitle="Questions, bookings, or just a friendly note — we'd love to hear from you."
        />

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {cards.map((c) => (
            <div
              key={c.title}
              className="bg-paper-50 border border-paper-200 rounded-3xl p-7 text-center hover:border-clay-200 hover:shadow-soft transition-all group"
            >
              <div className="inline-flex w-12 h-12 rounded-2xl bg-clay-50 items-center justify-center mb-4 group-hover:bg-clay-500 transition-colors">
                <c.icon className="w-5 h-5 text-clay-500 group-hover:text-paper-50 transition-colors" />
              </div>
              <h3 className="font-display text-xl text-ink-900 mb-2">{c.title}</h3>
              {c.lines.map((line) => (
                <p key={line} className="text-ink-500 text-sm">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Google Maps Embed */}
        <div className="mb-12 rounded-3xl overflow-hidden border border-paper-200 shadow-soft">
          <iframe
            title="FFC Location on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.5!2d85.3723907!3d27.6721208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1bbbb7b5565b%3A0x6fdaa12488088bb!2sFoods%20%26%20Fun%20Center%20(FFC)!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
          <div className="bg-paper-50 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-clay-500" />
              <div>
                <p className="text-ink-900 font-medium text-sm">Foods & Fun Center (FFC)</p>
                <p className="text-ink-500 text-xs">Bhaktapur, Nepal</p>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/place/Foods+%26+Fun+Center+(FFC)/@27.6721208,85.3723907,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-clay-500 hover:bg-clay-600 text-paper-50 px-4 py-2 rounded-full text-sm font-medium transition-colors"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 items-stretch">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-paper-50 border border-paper-200 rounded-3xl p-8 space-y-4 shadow-soft"
          >
            <h3 className="font-display text-3xl text-ink-900 mb-2">Send a Message</h3>
            <p className="text-ink-500 text-sm mb-4">
              We read every message and reply quickly.
            </p>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              aria-label="Your name"
              className="w-full bg-paper-100 border border-paper-200 focus:border-clay-400 rounded-xl px-4 py-3 text-ink-900 placeholder-ink-500/50 outline-none transition-colors"
            />
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email address"
              aria-label="Email address"
              className="w-full bg-paper-100 border border-paper-200 focus:border-clay-400 rounded-xl px-4 py-3 text-ink-900 placeholder-ink-500/50 outline-none transition-colors"
            />
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Your message..."
              aria-label="Your message"
              className="w-full bg-paper-100 border border-paper-200 focus:border-clay-400 rounded-xl px-4 py-3 text-ink-900 placeholder-ink-500/50 outline-none resize-none transition-colors"
            />
            <Button type="submit" size="lg" className="w-full" disabled={sending}>
              {sending ? "Sending..." : "Send Message"}
            </Button>
          </form>

          {/* Hours */}
          <div className="lg:col-span-2 bg-ink-900 text-paper-50 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-5">
                <Clock className="w-5 h-5 text-clay-400" />
                <h3 className="font-display text-2xl">Hours</h3>
              </div>
              <div className="space-y-3 text-sm">
                {[
                  { day: "Sunday – Thursday", hours: "7:00 AM – 9:00 PM" },
                  { day: "Friday", hours: "7:00 AM – 5:00 PM" },
                  { day: "Saturday", hours: "7:00 AM – 9:00 PM" },
                ].map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between border-b border-paper-100/15 pb-2 last:border-0"
                  >
                    <span className="text-paper-100/70">{h.day}</span>
                    <span className="font-medium">{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-paper-100/15 relative">
              <p className="text-clay-400 text-xs uppercase tracking-[0.25em] mb-2">
                Large groups
              </p>
              <p className="text-paper-100/80 text-sm">
                For groups of 6 or more, please call ahead. We'll save you the
                best spot.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Contact;
