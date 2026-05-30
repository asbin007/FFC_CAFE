import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Coffee,
  ChefHat,
  Leaf,
  Star,
  MapPin,
  Clock,
  Flame,
} from "lucide-react";
import { motion } from "framer-motion";
import { useMenu } from "../hooks/useMenu";
import MenuCard from "../components/MenuCard";
import MenuCardSkeleton from "../components/MenuCardSkeleton";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Reveal from "../components/Reveal";
import MotionReveal from "../components/MotionReveal";
import SpecialsCarousel from "../components/SpecialsCarousel";
import TodaysVibe from "../components/TodaysVibe";
import ImageSlider from "../components/ImageSlider";
import StaggerGrid, { staggerItem } from "../components/StaggerGrid";

const features = [
  {
    icon: Coffee,
    title: "Specialty Chiya & Coffee",
    text: "From masala chiya to single-origin espresso — brewed fresh, served with care.",
  },
  {
    icon: ChefHat,
    title: "Fresh Kitchen",
    text: "Momos, sadeko, cakes, and more — made in-house daily with local ingredients.",
  },
  {
    icon: Leaf,
    title: "Cozy Hangout",
    text: "Wooden interiors, warm light, and good music. A place to guff for hours.",
  },
];

const testimonials = [
  {
    name: "Priya S.",
    role: "Local",
    rating: 5,
    quote:
      "Feels like a Bhaktapur tea house but cleaner and cooler. We stayed way longer than planned.",
  },
  {
    name: "Nischal R.",
    role: "Regular",
    rating: 5,
    quote:
      "Matka chiya hits different here. Staff are friendly — proper hangout spot.",
  },
  {
    name: "Anisha M.",
    role: "Foodie",
    rating: 4,
    quote:
      "Combo deal is insane value. Weekends get busy — worth arriving a bit early.",
  },
  {
    name: "Sameer K.",
    role: "Designer",
    rating: 5,
    quote:
      "Warm wooden vibe + good music volume so you can actually hear your friends. Love it.",
  },
];

const Home = () => {
  const { menu, loading } = useMenu();
  const navigate = useNavigate();
  const featured = menu.slice(0, 4);

  const topRated = useMemo(() => {
    return [...menu]
      .filter((m) => (m.reviewCount ?? 0) > 0)
      .sort((a, b) => (b.avgRating ?? 0) - (a.avgRating ?? 0))
      .slice(0, 3);
  }, [menu]);

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=2000&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-paper-50/95 via-paper-50/85 to-paper-50/40" />
        <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none" />

        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-clay-400/10 blur-3xl animate-float" />
        <div
          className="absolute bottom-32 right-16 w-40 h-40 rounded-full bg-gold-400/10 blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />

        <Container className="relative z-10 grid md:grid-cols-12 gap-8 lg:gap-10 items-center py-16 md:py-20">
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 mb-6 animate-fade-in">
              <span className="h-px w-12 bg-clay-500" />
              <p className="text-clay-500 uppercase tracking-[0.4em] text-xs font-medium">
                नमस्ते · Welcome to FFC
              </p>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-ink-900 leading-[0.95] mb-5 md:mb-6 animate-fade-up text-balance">
              Foods, <em className="text-clay-500 not-italic">Fun</em>
              <br />& <em className="text-clay-500 not-italic">Good Times.</em>
            </h1>
            <p
              className="text-ink-500 text-base md:text-lg lg:text-xl mb-8 md:mb-10 leading-relaxed max-w-xl animate-fade-up"
              style={{ animationDelay: "0.15s" }}
            >
              Thenduk, thukpa, sekuwa, choila, pizza — and a corner of Bhaktapur
              where friends, food, and fun come together. Pull up a chair.
            </p>
            <div
              className="flex gap-3 flex-wrap animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              <Link to="/menu">
                <Button size="lg">
                  Browse Menu
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/reservation">
                <Button size="lg" variant="outline">
                  Reserve a Table
                </Button>
              </Link>
            </div>

            <div
              className="flex flex-wrap gap-6 mt-12 animate-fade-up"
              style={{ animationDelay: "0.45s" }}
            >
              <div className="flex items-center gap-2 text-ink-500 text-sm">
                <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
                <span>
                  <strong className="text-ink-900">4.8</strong> on Google
                </span>
              </div>
              <div className="flex items-center gap-2 text-ink-500 text-sm">
                <MapPin className="w-4 h-4 text-clay-500" />
                <span>Bhaktapur, Nepal</span>
              </div>
              <div className="flex items-center gap-2 text-ink-500 text-sm">
                <Clock className="w-4 h-4 text-clay-500" />
                <span>Open till 9 PM</span>
              </div>
            </div>
          </div>

          {/* Hero image card */}
          <div
            className="md:col-span-5 hidden md:block animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl bg-clay-500" />
              <img
                src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAEoJKx27XRERuV3y3KB5gCf-8q2Z9m-rO3JRW9-JK-edX_krBDszi3n0MhwV_6xqS0c1_tn_r9dHrMpbl3uO8OW0q3qea7XylBjASM6NBGfUC5QIMjVNEoz4i0953J3UNWBrXWH6tYZPJMp=w1200"
                alt="Foods & Fun Center (FFC) Bhaktapur"
                className="relative w-full aspect-[4/5] object-cover rounded-3xl shadow-soft-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-paper-50 px-5 py-4 rounded-2xl shadow-soft-lg flex items-center gap-3 border border-paper-200">
                <div className="w-12 h-12 rounded-full bg-leaf-500 flex items-center justify-center text-paper-50">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-ink-500">
                    Now serving
                  </p>
                  <p className="font-display text-lg text-ink-900">
                    {featured.length > 0 ? featured[0].name : "Fresh Chiya"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="py-8 sm:py-12 -mt-10 sm:-mt-16 relative z-10">
        <Container>
          <div className="grid grid-cols-5 sm:grid-cols-5 md:grid-cols-10 gap-2 sm:gap-3">
            {[
              { emoji: "🍜", label: "Thenduk" },
              { emoji: "🥣", label: "Thukpa" },
              { emoji: "🥗", label: "Sadeko" },
              { emoji: "🌶️", label: "Chilly" },
              { emoji: "🔥", label: "Choila" },
              { emoji: "🍢", label: "Sekuwa" },
              { emoji: "🍗", label: "Wings" },
              { emoji: "🍕", label: "Pizza" },
              { emoji: "🥪", label: "Sandwich" },
              { emoji: "🥡", label: "Chopsuey" },
            ].map((cat) => (
              <button
                key={cat.label}
                onClick={() => navigate(`/menu?category=${cat.label}`)}
                className="bg-paper-50 border border-paper-200 rounded-2xl p-3 text-center hover:border-clay-200 hover:shadow-soft hover:-translate-y-0.5 transition-all group"
              >
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">
                  {cat.emoji}
                </div>
                <p className="text-ink-700 text-xs font-medium truncate">{cat.label}</p>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY US */}
      <section className="py-24 relative">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Why FFC"
              title="More Than Just Food"
              subtitle="A place to slow down, taste the craft, and feel right at home."
            />
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <Reveal key={f.title}>
                <div className="group bg-paper-50 border border-paper-200 rounded-3xl p-8 text-center hover:border-clay-200 hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="inline-flex w-14 h-14 rounded-2xl bg-clay-50 group-hover:bg-clay-500 transition-colors items-center justify-center mb-5">
                    <f.icon className="w-6 h-6 text-clay-500 group-hover:text-paper-50 transition-colors" />
                  </div>
                  <h3 className="font-display text-2xl text-ink-900 mb-3">{f.title}</h3>
                  <p className="text-ink-500 text-sm leading-relaxed">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Today's Vibe */}
          <div className="mt-12">
            <Reveal>
              <TodaysVibe />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* FEATURED */}
      <section className="py-24 bg-paper-100/60 relative">
        <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />
        <Container className="relative">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-clay-400" />
                  <p className="text-clay-500 uppercase tracking-[0.3em] text-xs font-medium">
                    Featured
                  </p>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-ink-900 leading-tight">
                  Popular picks
                </h2>
              </div>
              <Link to="/menu" className="hidden sm:block">
                <Button variant="ghost">
                  See full menu
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Reveal>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <MenuCardSkeleton key={i} />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <p className="text-center text-ink-500">Menu coming soon...</p>
          ) : (
            <StaggerGrid className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
              {featured.map((item) => (
                <motion.div key={item.id} variants={staggerItem}>
                  <MenuCard item={item} />
                </motion.div>
              ))}
            </StaggerGrid>
          )}

          <div className="text-center mt-10 sm:hidden">
            <Link to="/menu">
              <Button>
                See full menu <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* SPECIALS CAROUSEL */}
      <section className="py-20">
        <Container>
          <Reveal>
            <SpecialsCarousel />
          </Reveal>
        </Container>
      </section>

      {/* FUN ZONE */}
      <section className="py-24 bg-paper-100/60">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="The Fun Part"
              title="More than just food"
              subtitle="Board games, music nights, birthday celebrations — FFC is where good times happen."
            />
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                emoji: "🎲",
                title: "Board Games",
                text: "Ludo, chess, carrom, UNO — grab a game and settle in. No rush.",
              },
              {
                emoji: "🎂",
                title: "Birthday Parties",
                text: "Book the space for your crew. We'll handle the cake, decor, and vibes.",
              },
              {
                emoji: "🎵",
                title: "Music & Chill",
                text: "Curated playlists, open mic nights, and a volume that lets you talk.",
              },
            ].map((item) => (
              <Reveal key={item.title}>
                <div className="bg-paper-50 border border-paper-200 rounded-3xl p-8 text-center hover:border-clay-200 hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="text-5xl mb-4">{item.emoji}</div>
                  <h3 className="font-display text-2xl text-ink-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-ink-500 text-sm leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* TOP RATED — only renders if there are reviewed items */}
      {topRated.length > 0 && (
        <section className="py-24 relative overflow-hidden">
          <Container>
            <Reveal>
              <div className="flex items-center gap-3 mb-3 justify-center">
                <Flame className="w-5 h-5 text-clay-500" />
                <p className="text-clay-500 uppercase tracking-[0.3em] text-xs font-medium">
                  Top rated this week
                </p>
                <Flame className="w-5 h-5 text-clay-500" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl text-ink-900 text-center mb-12">
                Guests love these
              </h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {topRated.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ATMOSPHERE — Image Slider */}
      <section className="py-24">
        <Container>
          <MotionReveal>
            <SectionHeading
              eyebrow="The Vibe"
              title="A space to belong"
              subtitle="Warm wood, soft light, and a chair waiting for you."
            />
          </MotionReveal>
          <MotionReveal delay={0.2}>
            <ImageSlider
              images={[
                {
                  src: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEoJKx27XRERuV3y3KB5gCf-8q2Z9m-rO3JRW9-JK-edX_krBDszi3n0MhwV_6xqS0c1_tn_r9dHrMpbl3uO8OW0q3qea7XylBjASM6NBGfUC5QIMjVNEoz4i0953J3UNWBrXWH6tYZPJMp=w1200",
                  alt: "FFC interior — warm wooden decor",
                },
                {
                  src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1200&q=80",
                  alt: "Friends chatting over food",
                },
                {
                  src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&q=80",
                  alt: "Latte art in a ceramic cup",
                },
                {
                  src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&q=80",
                  alt: "Cafe counter with warm lighting",
                },
                {
                  src: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=1200&q=80",
                  alt: "Restaurant ambiance at night",
                },
              ]}
              className="max-w-5xl mx-auto"
            />
          </MotionReveal>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-paper-100/60">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Loved by Locals" title="What guests say" />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <Reveal key={t.name}>
                <div className="bg-paper-50 border border-paper-200 rounded-3xl p-7 hover:shadow-soft-lg transition-shadow h-full">
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <p className="text-ink-700 leading-relaxed mb-5 text-sm">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-clay-100 flex items-center justify-center text-clay-500 font-semibold">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-ink-900 text-sm">{t.name}</p>
                      <p className="text-ink-500 text-xs uppercase tracking-wider">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* LEAVE A REVIEW CTA */}
      <section className="py-16">
        <Container>
          <Reveal>
            <div className="bg-paper-50 border border-paper-200 rounded-3xl p-8 sm:p-12 text-center shadow-soft">
              <div className="inline-flex w-16 h-16 rounded-full bg-gold-400/20 items-center justify-center mb-5">
                <Star className="w-7 h-7 text-gold-500 fill-gold-400" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-ink-900 mb-3">
                Enjoyed your meal?
              </h2>
              <p className="text-ink-500 max-w-md mx-auto mb-6">
                Your review helps other food lovers discover FFC. Share what you loved — it takes 30 seconds.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Link to="/reviews">
                  <Button>
                    <Star className="w-4 h-4" />
                    See All Reviews
                  </Button>
                </Link>
                <Link to="/menu">
                  <Button variant="secondary">
                    Leave a Review
                  </Button>
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-ink-900/85" />
        <Container className="relative text-center text-paper-50">
          <p className="text-clay-400 uppercase tracking-[0.4em] text-xs font-medium mb-4">
            See you soon
          </p>
          <h2 className="font-display text-5xl md:text-6xl mb-5 text-balance leading-tight">
            Stop by. <em className="text-clay-400 not-italic">Stay a while.</em>
          </h2>
          <p className="text-paper-100/80 mb-10 max-w-xl mx-auto text-lg">
            Open every day from 7 AM to 9 PM. Your favorite seat is waiting.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link to="/reservation">
              <Button size="lg">
                Reserve a Table <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="ghost"
                className="!text-paper-50 hover:!bg-paper-50/10"
              >
                Find us
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
