import { Calendar, Music, Gamepad2, PartyPopper, Users } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Reveal from "../components/Reveal";
import { Link } from "react-router-dom";

interface Event {
  icon: typeof Music;
  title: string;
  date: string;
  time: string;
  description: string;
  tag: string;
  tagColor: string;
}

const upcomingEvents: Event[] = [
  {
    icon: Music,
    title: "Open Mic Night",
    date: "Every Saturday",
    time: "6:00 PM – 9:00 PM",
    description:
      "Bring your guitar, your poetry, or just your ears. The stage is yours.",
    tag: "Weekly",
    tagColor: "bg-clay-100 text-clay-600",
  },
  {
    icon: Gamepad2,
    title: "Board Game Sunday",
    date: "Every Sunday",
    time: "2:00 PM – 6:00 PM",
    description:
      "Ludo, chess, carrom, UNO — we've got the games, you bring the crew.",
    tag: "Weekly",
    tagColor: "bg-leaf-500/20 text-leaf-600",
  },
  {
    icon: PartyPopper,
    title: "Birthday Bash Package",
    date: "Any day (book ahead)",
    time: "Flexible",
    description:
      "Cake, decor, music, and a reserved corner for your squad. Starting Rs. 2000.",
    tag: "Bookable",
    tagColor: "bg-gold-400/20 text-gold-500",
  },
  {
    icon: Users,
    title: "Group Guff Night",
    date: "Fridays",
    time: "5:00 PM – 8:00 PM",
    description:
      "Groups of 6+ get 10% off food. Just show up and tell us you're here for guff.",
    tag: "Offer",
    tagColor: "bg-clay-50 text-clay-500",
  },
];

const Events = () => {
  return (
    <div className="py-16 min-h-screen">
      <Container>
        <SectionHeading
          eyebrow="Events & Happenings"
          title="What's on at FFC"
          subtitle="More than food — we host nights that bring people together."
        />

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {upcomingEvents.map((event) => (
            <Reveal key={event.title}>
              <div className="bg-paper-50 border border-paper-200 rounded-3xl p-7 hover:border-clay-200 hover:shadow-soft-lg transition-all h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-clay-50 flex items-center justify-center">
                    <event.icon className="w-6 h-6 text-clay-500" />
                  </div>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-medium ${event.tagColor}`}
                  >
                    {event.tag}
                  </span>
                </div>

                <h3 className="font-display text-2xl text-ink-900 mb-2">
                  {event.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-ink-500 mb-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {event.date}
                  </span>
                  <span>{event.time}</span>
                </div>

                <p className="text-ink-500 text-sm leading-relaxed flex-1">
                  {event.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal>
          <div className="bg-ink-900 rounded-3xl p-10 text-center text-paper-50 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
            <div className="relative">
              <h2 className="font-display text-3xl sm:text-4xl mb-3">
                Want to host an event at FFC?
              </h2>
              <p className="text-paper-100/80 max-w-md mx-auto mb-6">
                Birthday parties, team outings, small gatherings — we'll set it up.
                Just reach out.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Link to="/contact">
                  <Button>Contact Us</Button>
                </Link>
                <a
                  href="https://wa.me/9779800000000?text=Hi%20FFC!%20I%27d%20like%20to%20book%20an%20event."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="ghost" className="!text-paper-50 hover:!bg-paper-50/10">
                    WhatsApp Us
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
};

export default Events;
