import { Sprout, HeartHandshake, Home as HomeIcon } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/Reveal";
import AnimatedStat from "../components/AnimatedStat";

const values = [
  {
    icon: Sprout,
    title: "Fresh & Local",
    text: "Ingredients sourced daily from Bhaktapur's markets. Nothing frozen, nothing stale.",
  },
  {
    icon: HeartHandshake,
    title: "Made with Care",
    text: "Every dish, every pour — done by hand with attention. No shortcuts.",
  },
  {
    icon: HomeIcon,
    title: "Built for You",
    text: "We're not a chain. We're your neighborhood corner in Bhaktapur.",
  },
];

const stats = [
  { value: "5K+", label: "Cups Served" },
  { value: "3+", label: "Years Running" },
  { value: "4.8", label: "Google Rating" },
  { value: "100%", label: "Fresh Daily" },
];

const About = () => {
  return (
    <div className="py-16">
      <Container>
        <SectionHeading
          eyebrow="About Us"
          title="Our story"
          subtitle="A simple idea — where great food, good fun, and warm conversation could live together."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-28">
          <Reveal>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl bg-clay-500" />
              <img
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAEoJKx27XRERuV3y3KB5gCf-8q2Z9m-rO3JRW9-JK-edX_krBDszi3n0MhwV_6xqS0c1_tn_r9dHrMpbl3uO8OW0q3qea7XylBjASM6NBGfUC5QIMjVNEoz4i0953J3UNWBrXWH6tYZPJMp=w1200"
                alt="FFC interior with warm wooden decor and cozy seating"
                className="relative rounded-3xl shadow-soft-lg w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 hidden md:block bg-paper-50 px-6 py-5 rounded-2xl shadow-soft-lg border border-paper-200">
                <p className="font-display text-3xl font-bold text-ink-900">FFC</p>
                <p className="text-xs uppercase tracking-[0.25em] text-clay-500">
                  Foods & Fun Center
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="space-y-5 text-ink-700 leading-relaxed text-lg">
              <p>
                FFC — Foods & Fun Center — started with a simple idea: a place in
                Bhaktapur where you could get a proper cup of chiya, a plate of
                fresh food, and hours of good conversation without breaking the bank.
              </p>
              <p>
                Here, "chiya" is not rushed — it is poured, shared, and stretched
                into hours of guff. Wooden tones, soft light, and easy laughter
                recreate the feeling of Bhaktapur's cozy tea houses: familiar,
                safe, and wonderfully social.
              </p>
              <p>
                Whether you're debriefing a long day, planning your next adventure,
                or doing absolutely nothing with your favourite people — this is
                your corner. Pocket-friendly plates, honest flavours, and space to
                belong.
              </p>
              <p className="text-clay-500 font-display text-2xl italic">
                Pull up a chair. Stay a while. You're home.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <SectionHeading eyebrow="What We Believe" title="Our values" />
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {values.map((v) => (
            <Reveal key={v.title}>
              <div className="group bg-paper-50 border border-paper-200 rounded-3xl p-8 hover:border-clay-200 hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="inline-flex w-14 h-14 rounded-2xl bg-clay-50 group-hover:bg-clay-500 transition-colors items-center justify-center mb-5">
                  <v.icon className="w-6 h-6 text-clay-500 group-hover:text-paper-50 transition-colors" />
                </div>
                <h3 className="font-display text-2xl text-ink-900 mb-3">{v.title}</h3>
                <p className="text-ink-500 text-sm leading-relaxed">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="bg-ink-900 rounded-3xl p-10 lg:p-16 relative overflow-hidden">
            <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
              {stats.map((s) => (
                <AnimatedStat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </div>
  );
};

export default About;
