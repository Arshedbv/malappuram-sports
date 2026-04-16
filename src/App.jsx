import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import {
  Menu,
  Search,
  ShoppingBag,
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Instagram,
} from "lucide-react";

const navItems = ["Home", "Shop", "Product", "About"];

const heroSlides = [
  {
    title: "GEEKFIT",
    eyebrow: "Gear up like a pro",
    description:
      "Step onto the field with confidence using top-quality football gear designed for performance, comfort, and style whether you’re training hard or playing to win.",
    cta: "Shop Now",
    image: "https://i.pinimg.com/1200x/69/79/e1/6979e14d0d89ce46f84090fd90ac868f.jpg"
    },
  {
    title: "MOVE FAST",
    eyebrow: "Play like it’s the World Cup.",
    description:
      "Gear inspired by football’s biggest stage made for bold players.",
    cta: "Explore Drop",
    image:
      "https://i.pinimg.com/1200x/31/14/0d/31140d6b0982bef5c280fe0a9c58b993.jpg",
  },
  {
    title: "ULTIMATE",
    eyebrow: "Play like it’s the World Cup.",
    description:
      "Gear inspired by football’s biggest stage made for bold players.",
    cta: "Explore Drop",
    image:
      "https://i.pinimg.com/736x/a0/d9/b0/a0d9b0af069cbb556d2beafd3e815f5a.jpg",
  },
];

const categories = [
  {
    title: "Jerseys",
    description: "Official kits and fan jerseys from top clubs and national teams.",
    image: "https://images.pexels.com/photos/28555936/pexels-photo-28555936.jpeg?_gl=1*qsy4wr*_ga*NDU2Njg3MTA4LjE3Mjg4MzE4MzU.*_ga_8JE65Q40S6*czE3NzYzMjM5NDEkbzEwJGcxJHQxNzc2MzIzOTQ2JGo1NSRsMCRoMA..",
  },
  {
    title: "Boots",
    description: "High-performance football boots built for speed, control, and precision.",
    image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/39e95fbe-b0c1-4706-9a69-2fb83fab356c/PHANTOM+6+LOW+ACAD+AG.png",
  },
  {
    title: "Accessories",
    description: "Balls, shin guards, gloves, and everything you need for the game.",
    image: "https://images.pexels.com/photos/19845375/pexels-photo-19845375.png?_gl=1*1fhsera*_ga*NDU2Njg3MTA4LjE3Mjg4MzE4MzU.*_ga_8JE65Q40S6*czE3NzYzMjU3OTYkbzExJGcxJHQxNzc2MzI1ODU0JGoyJGwwJGgw",
  }
];

const stats = [
  { label: "Order via WhatsApp", value: "Instant" },
  { label: "Customers Served", value: "2K+" },
  { label: "Delivery Speed", value: "Fast" },
];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
}

function GlowOrb() {
  const mouseX = useMotionValue(typeof window !== "undefined" ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== "undefined" ? window.innerHeight / 2 : 0);
  const orbScale = useMotionValue(1);

  const x = useSpring(mouseX, { stiffness: 100, damping: 20, mass: 0.6 });
  const y = useSpring(mouseY, { stiffness: 100, damping: 20, mass: 0.6 });
  const scale = useSpring(orbScale, { stiffness: 180, damping: 18 });

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleOver = (e) => {
      const target = e.target;
      if (
        target.closest("button") ||
        target.closest("a") ||
        target.closest("[data-orb-trigger='true']")
      ) {
        orbScale.set(1.5);
      } else {
        orbScale.set(1);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
    };
  }, [mouseX, mouseY, orbScale]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block"
      style={{ x, y, scale, translateX: "-50%", translateY: "-50%" }}
    >
      <div className="relative h-28 w-28 rounded-full">
        <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.25),rgba(0,0,0,0))] blur-3xl" />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(255,215,0,0.95),rgba(184,134,11,0.85),rgba(0,0,0,0))] blur-xl" />
        <div className="absolute inset-[23%] rounded-full bg-[#f5d76e]/70 blur-sm" />
      </div>
    </motion.div>
  );
}

function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="absolute inset-x-0 top-0 z-40"
    >
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 pt-6 sm:px-8 lg:px-12">
        <a href="#" className="flex items-center gap-2" data-orb-trigger="true">
          <span className="text-[30px] font-black italic tracking-[-0.06em] text-[#1a1a1a]">
            Malappuram<span className="text-[#d4af37]">.Sports</span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              data-orb-trigger="true"
              className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#1a1a1a]/75 transition hover:text-[#1a1a1a]"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 text-[#1a1a1a]">
          <button className="rounded-full p-2.5 text-[#1a1a1a]/85 transition hover:bg-white/10 hover:text-[#1a1a1a]">
            <Search className="h-4.5 w-4.5" />
          </button>
          <button className="rounded-full p-2.5 text-[#1a1a1a]/85 transition hover:bg-white/10 hover:text-[#1a1a1a]">
            <ShoppingBag className="h-4.5 w-4.5" />
          </button>
          <button className="rounded-full p-2.5 text-[#1a1a1a]/85 transition hover:bg-white/10 hover:text-[#1a1a1a]">
            <Menu className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}

function InstagramCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="absolute left-4 top-20 z-30 hidden rounded-[22px] border border-[#e8dcc6] bg-white/90 p-3 shadow-[0_25px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl md:block xl:left-10"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d4af37] text-[#1a1a1a]">
          <Instagram className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Instagram</p>
          <p className="mt-1 text-sm font-medium text-slate-800">
            <a
              href="https://www.instagram.com/malappuram_football_store"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Malappuram Sports
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function CategoryCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 + index * 0.1, duration: 0.65 }}
      className="group relative flex min-h-[185px] items-center gap-4 overflow-hidden rounded-[30px] border border-[#e8dcc6] bg-white/92 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl"
      data-orb-trigger="true"
    >
      <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-[22px] bg-slate-200">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-[28px] font-semibold leading-[1.05] tracking-[-0.05em] text-slate-900">
          {item.title}
        </h3>
        <p className="mt-3 max-w-[220px] text-sm leading-6 text-slate-600">{item.description}</p>
      </div>

      <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#d4af37] text-[#1a1a1a] shadow-[0_16px_30px_rgba(38,79,215,0.35)] transition duration-500 group-hover:scale-110 group-hover:bg-lime-300 group-hover:text-slate-900">
        <ArrowRight className="h-5 w-5" />
      </div>
    </motion.div>
  );
}

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const isMobile = useIsMobile();

  const activeSlide = heroSlides[activeIndex];
  const rotateX = useSpring(tilt.x, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(tilt.y, { stiffness: 120, damping: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleMove = (e) => {
    if (isMobile) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (0.5 - py) * 8,
      y: (px - 0.5) * 10,
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#fdfcf9] px-3 pb-5 pt-3 text-[#1a1a1a] sm:px-5 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(212,175,55,0.18),transparent_25%),
    radial-gradient(circle_at_80%_20%,rgba(255,215,0,0.12),transparent_20%),
    linear-gradient(180deg,#fdfcf9_0%,#f3efe6_100%)]" />
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:70px_70px]" />

      <GlowOrb />
      <Navbar />

      <div className="relative z-10 mx-auto max-w-[1540px] pt-20 sm:pt-24">
        <motion.div
          ref={containerRef}
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative min-h-[92vh] overflow-hidden rounded-[34px] border border-[#e8dcc6] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)]"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeSlide.image}
              src={activeSlide.image}
              alt={activeSlide.title}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,9,20,0.75)_0%,rgba(5,9,20,0.38)_35%,rgba(5,9,20,0.22)_60%,rgba(5,9,20,0.82)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(64,110,255,0.08),transparent_28%)]" />

          <InstagramCard />

          <div className="relative z-20 flex min-h-[92vh] flex-col justify-between p-5 pt-16 sm:p-8 sm:pt-20 lg:p-10 xl:p-12">
            <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="max-w-[900px]">
                <motion.p
                  key={`eyebrow-${activeIndex}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="mb-5 text-[11px] font-medium uppercase tracking-[0.4em] text-white/75"
                >
                  {activeSlide.eyebrow}
                </motion.p>

                <div className="relative">
                  <div className="pointer-events-none absolute -top-2 left-0 select-none text-[18vw] font-black uppercase leading-none tracking-[-0.08em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.24)] sm:text-[170px] lg:text-[180px]">
                    MALAPPURAM SPORTS
                  </div>

                  <motion.h1
                    key={`title-${activeIndex}`}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.65, delay: 0.05 }}
                    className="relative z-10 max-w-[70px] pt-16 text-[52px] font-black uppercase italic leading-[0.88] tracking-[-0.08em] text-white sm:pt-24 sm:text-[82px] lg:pt-28 lg:text-[118px] -bottom-5"
                  >
                    Complete
                    <br />
                    Sports Shop<span className="text-[#d4af37]">.</span>
                  </motion.h1>
                </div>
              </div>

              <div className="flex flex-col items-start justify-start pt-8 lg:items-end lg:pt-24">
                <motion.div
                  key={`desc-${activeIndex}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.6, delay: 0.12 }}
                  className="max-w-[390px] rounded-[28px] border border-[#e8dcc6] bg-white/8 p-6 backdrop-blur-2xl"
                >
                  <p className="text-lg leading-8 text-white/86">{activeSlide.description}</p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-900 transition duration-300 hover:scale-[1.02] hover:shadow-[0_18px_60px_rgba(255,255,255,0.2)]">
                      {activeSlide.cta}
                      <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
                    </button>

                    <button className="inline-flex items-center gap-2 rounded-full border border-[#e6d8b5] bg-[#d4af37]/70 px-5 py-4 text-sm font-medium uppercase tracking-[0.14em] text-[#1a1a1a] transition duration-300 hover:bg-[#c9a227]">
                      <Play className="h-4 w-4 fill-current" />
                      Campaign
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-[0.22fr_0.78fr] lg:items-end">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="flex flex-col gap-4 pb-2"
              >
                <div className="text-[62px] font-semibold tracking-[-0.08em] text-white sm:text-[78px]">12k</div>
                <div className="flex items-center gap-3 text-white/90">
                  <span className="h-4 w-4 rounded-full border border-white/40 bg-white/95" />
                  <span className="text-sm uppercase tracking-[0.18em] text-white/88">New Collection</span>
                </div>
              </motion.div>

              <div className="grid gap-4 xl:grid-cols-3">
                {categories.map((item, index) => (
                  <CategoryCard key={item.title} item={item} index={index} />
                ))}
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 right-6 z-30 flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e6d8b5] bg-black/20 text-[#1a1a1a] backdrop-blur-xl transition hover:bg-white/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextSlide}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#e6d8b5] bg-black/20 text-[#1a1a1a] backdrop-blur-xl transition hover:bg-white/10"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCards() {
  const panels = useMemo(
    () => [
      {
        title: "Match-Ready Gear",
        text: "Top-quality jerseys, boots, and equipment built for real performance on the pitch.",
      },
      {
        title: "For Every Player",
        text: "From beginners to pros, find the right gear for training, matches, and everyday play.",
      },
      {
        title: "Trusted by Football Lovers",
        text: "A go-to destination for fans and players who live and breathe the game.",
      },
    ],
    []
  );

  return (
    <section className="bg-[#fdfcf9] px-4 pb-24 pt-4 text-[#1a1a1a] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1540px] gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="overflow-hidden rounded-[34px] border border-[#e8dcc6] bg-white p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-10"
        >
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#1a1a1a]/70">Brand Mood</p>
          <h2 className="mt-6 max-w-[700px] text-4xl font-semibold leading-tight tracking-[-0.06em] sm:text-5xl lg:text-6xl">
            Your Complete Football Store.
          </h2>
          <p className="mt-6 max-w-[650px] text-base leading-8 text-[#1a1a1a]/80">
            Discover premium football gear designed for performance, comfort, and style—everything you need to play your best game.
          </p>
        </motion.div>

        <div className="grid gap-5">
          {panels.map((panel, index) => (
            <motion.div
              key={panel.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.08, duration: 0.65 }}
              className="rounded-[28px] border border-[#e8dcc6] bg-white/80 p-6 backdrop-blur-xl"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[#1a1a1a]">{panel.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#1a1a1a]/72">{panel.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  return (
    <section className="bg-[#fdfcf9] px-4 pb-24 text-[#1a1a1a] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-[1540px] gap-4 md:grid-cols-3">
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="rounded-[28px] border border-[#e8dcc6] bg-white/80 p-7 backdrop-blur-xl"
          >
            <div className="text-4xl font-black tracking-[-0.06em] text-[#1a1a1a]">{item.value}</div>
            <div className="mt-3 text-sm uppercase tracking-[0.24em] text-[#1a1a1a]/60">{item.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProductSection() {
  const worldCup = [
    { name: "Portugal Jersey", price: "₹ 399", image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUSExMWFhIXGBkaGBgYGBgbHhobFx0ZGBsaHRsbHyggGhwlGxoaITIhJSkrLjAuISAzODMtNygtMCsBCgoKDg0OGxAQGi0lICUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tKy0tLS0tLS0tLS0tLS0tLS0tNS0tLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAAABwEBAAAAAAAAAAAAAAAAAgMEBQYHAQj/xABVEAABAgQDBAUHBgkIBwkBAAABAhEDEiExAARBEyJRYQUGMkJxBxQjUoGRoTNTYnKxwRUkQ3OSstHS4TRUY4KTorPwFjV0lMPT8RdEg4SjtMLi42T/xAAYAQEBAQEBAAAAAAAAAAAAAAAAAgEDBP/EACkRAQEAAgICAQMCBwEAAAAAAAABAhEhMRJBAyJRYRMyQnGRwdHw8QT/2gAMAwEAAhEDEQA/AJ4sCJPkT227s1QAfpO6jo70mmBtkkkwikHLtKwsWcbH6oA0oWlpKQeS7NWyT8kq5vIVG3NUQks9iTd0pJxCFcuXEIAAEEuAGIhhQqFgMXuzEF3UnAZCJyUrqkEFCg2+UkEL4bim5FTKZiBgDf31kAoLouEmh3y/5IiaUVAqXKgJe7PaPCXQIIqBQkWSAGBTdK02uiz4MQYu8e0hRAD9tQZ0v6jsoKuSEqZksoK/087JjEEETAJNwKUI9fhyLDtKJzDpNQMSIOZ+IVjUenokyUx3oxpxA77aFNQAOdyUy5f0oXjrpQqpTjN/n24rEOOro/H4AAc7ZDWqTLxprjeUQRBAhACdamTwSs9zlDIeU6AEXABwTq4ps9AcONqilajdpT2imPQMOiVGLWIoMkG6kOBJSu1BldqvKxNMMg3GXTCCYCQCpZMpIspnVDVwQEjd4JASKyTd81SiWAkBRVNKVC7B1oX4Co+iydHLhIlSdq64qhpdaH3ZWb0iVM5BG8xoCiUNKkhe9GUzytvtVC4ZYVSamzF1UDHEhqrLJ3cskTEpUyld5A7YWfXS4pR6N3ynqsoktlkh1SvNqqGD2z/SpWf0qsASEuFCVJSqsdRBUU6mskRBIokVcEHvu+9MWMqRErjzh5lEaLYtFT/REONaTAuqYKBtHy6F+gFFJSCpaWBKHZMRP9I4I5KBdw0yHSGZaEsQkJVEgpClJTQKb5Moc0KmIZ6bwJLCZv0hmpUFiExQ6lE91TB1lrw1Bh4SiimahdK9Zoqi0IyIDswBUZmmKi1iwMtBQUoGnPKReGFy6aVChyo85iASlKdqgVCbME8SS03EyjQupGgJhTZhSXSoidKasp2SlPIE7yrTOoygKaqdD9YokEIMQzpD8KE0KhwUxIBLgORTFuyWYQAmKktlSPR67JNQQWspTEDgN2horMM5ejPC49k4+URD9MUhQUoBSRaerBLikMVckUZSyBvHAXlEwvShIXMouLAr1V9GEnjoz1ckuYfolFS92CQyRfZJUzQqd9dLckCoSVmhjZEqX8mpgAK7NJ7MANQlVC4vRPdSVWg3XATCZaQFTkmourvRVDRA14U4vg0SEILKhh5yTvDvHtxlCjJc1FACR2QSy8MGESV1QphSsvqwBob3sXIpRxDGxJKw6FEDdrXuQATcB6EsC5dtQbxYKYTKQAqcqO9x78ZbMyXNbAEjszFqt19yKEjKsTLEjKJB7SmhxCqIeZLOGYFmauLihOxJUveQogbtd6oTBBN0p0JYGrtWaqddMspCsq7KSqOqt2lgxfRp1KE2B1dRYHtI1nUCFBYslezTDdQLTNsgoNVnlb2vi3dQsqk5xSU7qVQoyS/eaMyk00JBblzbELCK3JMFIWIRMkhAUdiDKU3IcyNwDaYtPU/LKiZtaZZHgxgUh0mUZiigD31ABQVxM1qGqxcwgRPRKB2SQw0nCbw3HeRSuoap32AO0dUQkBDKSqgmltGGjpNCLG7SlLnk2gMN2RDAmULqA7KgNCO97RVwxyNpvFkiGqjWnGrfNnhd+DEmWkEqJ9MoSxEEyirAqo7XkiDSpD+s4HASkbaQmKoSbKjtcwbtODUF20eXews8wEchgHCUHX1kqPxSfbYgAqlyjzhTmZNE6y6Ef0oLPyZNw+DCPnJ+fHvi/uYGHu0zHzkL+0R+7gYwVREMQ/xe6VglKi1OJVzoZfBmAQThRMOnm8xBAmESjgP263iE3cNUkjeCSVCZfQKMy1uUKL70rVNXEm61a7tSScHS59C/phvTkcXG1I5sRL4gbqXGgxQVjZgyKhs5DhgQ8vFlp1uBV5wCOqTtKgMEbqksBME02IFnSfZ3RRamFVgJh7q0dpzYHeU5N1qeZKjqQs03VdibzFFEJ+UZ3lFGGoicR2glx2iggIPrCuZotCjXgSGZY+iGYvch6SCbLOkP5QsC208KOqvtcY1brBvAEAbJ2IFpqUGkh7zUdvp4yjpFI85Ux748GctisQp1aU2dy6nZoqDxbs1bVqlseh0+keOpklBBDWSWIEWvaQoOBWqSav2fO/VwA53L2+VRQ27l+Vvjj0UVbVRWGSmGSCFVE9ykteG7F+dO8AyATUbdTJUDQaQyRcuzpUk30SXoSW4ig26t1bkJBf0ZN0KFzMGJpTdatT1LxDtRRCDKEq1UkvIv6IJMquJBDjtILzIU0cVSKISpt6V91fAhzKeNahnlpVO6NuRLFqEg9xyJoJA9YhNQ9QhnAS8bmorARA+1LiU6AkPAI4u28NW7rDHduqL6YOUkbqSwmAdO8TRMSrAltXvu0DrZ1sjQc4uEkBIhKlWblRAvyIBZxUjg5GDDnrdnQAIYrEIE9WYCqUHkkk14k+GKTHziEB1KDD4+Gpwwz3TSoq6K7R3ls4A1Ya4s/VnpDozKDalUSLmH7S4YcCjKhh2QQa3sSHNDjj+ncruu/wCpMJqHXR3SUGMj0aweWo8RfFp6ndIJQrzaJ8lEU6UmidpRnPqlgad4JxnvWfpPJZg7aEiJCzVTtESJCuAUkKq9yq+lb4Q6J6eWophRElajYpSS/ikfaPhjL8WWHOKp8mOc1lw3qCiY7Je9DcmGTTaW9IpvVJozVlULplNAS52S96HUwyaTDWKpmqCWDasqkwCMz8nXWSPHWcnGVPCCFLSo9tMhCUomNCjfsRWxJSSDpaVbYmEu4Y/XJFFB/wAmA9O8ZkmypvRp5nYAc7NdUVMMqo6dYp4Kqws1DSZk9gJc7NfYYlBVTd+cPBfCzXpMwCRtiYSjVJobzqDifnDAcAd4zA2LiGNv6NRYguDeY/O/ShtQCyt7hTGuQgCdnEO4EkoKt1keueC21oUiu7M2Kt1wK9pkkGYNGibN91k7CIQVcF8RSUNQTYtUIbfcJYpMwJq5H5Yk9pJskWIc8k1brbmDEiZJKt0JixqVJV6CKdo50IqkcKm8qUFTg5aLNKYySvZKCVzuEkQUiYq033U/N9cWfqrk4hzCklTr2UUzgzFIOYMpD6pSyZfFJo+K9ChQZlAKXstiuYkBwNjDFOO6x8Ti19W4PpTsiXljEKIqkmOsrVS4Cpg3eFNcVRZyJ2QhkydupYE8FXKV6m/eooY6oCIXSPRo3Sigci8I6MNNNLEjAKCQEQ91Se2p6AqvVqpiMNKULOkjHVICuwloaRKpNpgKmFwcVIL6kAspxLHAoKO2JJhh2GqpaTfWQ2t791JHAoJfMLO6zp+i7tFA+lYjQcCpT9oo7T8gGJ0mloFtxRQHUgD1WPQpiYqyyHdP0VH8o3qr4CxdWpKQT2S/5qj3Qf3sDHdiP5iP7JOBgKyhJYw1l457Kh3pbMWolDmamppvsVEuRKG85B1dlGjk67Jm/ujtDCaQVAldMwlmbR+yEh7KYzV0NdwFKlSJwn8YcJUl2dq7N9EpDmbxVZRBBRyQDDB2l1uxJANVK0mBeUWNQGS5HVqZlQ6Q7xFP2Qa7R9VK1ew3z2WVwlmWjeWo79CxlYFRTcJQGBF2ZJdTYOd0gQ7KJKiWLKUaxDoylUAtMzCWZghOsUMShATLB7LcCfyXtvydu8GyjPp/G1C7REh/azey2NY6wQwECElxCahraple8+oN2cmwmyjPpIzZHCIkcLEfc2KgL1cTNm4A4xED9XXT+GPRWZiJcJhghIDKDsWcvCJ9cF2JNC9RNXzl1fURmILXnQ2vq6Cp8Meg8vlJt0K3FByq8z2UOCuJszcGxmQJmMwYqpYY9CAAQKTpFkN6yQTzlpdik8fo4kkrpD7w9eWgccWo+oABewewgiGGh2qxftE6/AnmSThtmekCxAEytQDztwcEctMMZbeE5XUHUgqCim7kgyigIYjVyWZy98ZF5T+j9hnhFSlkxUIWA7iZG4of3UlvpY2DKRlb6iQkCVnL340LXYDEH1/6ETncvKkjziFvo4qJFUcnHxA4Yq29JmuzXo3q5kM5BRFVl4S5kgzAFCj4lBBJFq4CvJt0TrAr+ejn/wCeKN5PeuHmcQ5eO4gKJYkH0a9QRdiRUaH24v8Amuu2WBJRFhqTRnTEc6kncPh4kGwOIvFdZLegy/k96LFU5QK+tEjEfFeDdO5bL5DJxokGFDhbhaRIBKlbqQVXVUi+CwOvGV3QrMUDTEQ11ZNe7R1ltaAmj0oXX7rX59ERl8u5gpVTQxFmgobAOwfiSdGS7LLOz3yNdGKXGjRQ4CUBIVzKgthxaRLjmOONWRCcicKDu7NoweZJo3gDiL6i9BjJZZENQG0qpZHeUpnHsAAHEDjidi5hJYFxVxQ8wPtxvnd6iLJ2RzWUUoMhqCndMoDbMNZJoH0Y0dsIrVtgyQy00UDRz8y2iGFTUAN2nODZ6IUsYZtVv0aV0Y14UOEYGbMV1BDLALKBIcmjDikAXPLhjZhdeTPOb0Vip21EjfSSFPSdWsMj1Bqaiw3hMDWuuMYKj5FUrlMTMTPRSlDLxXH1QaeLgWrNwoy0qCGaJLUocApDCVOu0OherKJsnEL1vAOY6PMLtTR+y0oPm0SRPiA3sZ9MZpcu1cy8SaITsEhoS/Rh2V6KEWtwMttMWzq6VTzJQELaIAzgJaMoFR+iWmP1qVbEDloeY84Yq9LsokhcUMkIeA3pjXFq6IVETELmaKdoBZikxTKk6dhq6EC9QVUk5LJhgz1ndnr2kq0JPd04bpOApAO6h9kwnIdyAx8doNT2m5hOD2AShyVDeobC7pdwpJsBXS4cdUANxKjJRS13Z7LB4nXQXoHfEk2BOggA1YCWawUB6hsoCj+K8cSx3lgCCHkBaV7kF+4bpenuRhSVzJaEktymP5N/UV8LXICeABXafZAGV7qCasS90XGpbkSQbzo+bzXvzOBhT8Ij+cxP0U/8rAwFYBKhtSJIyHATWgU1OKjEp4boZwZjzN6cA7TsqQLs77MD1wXJNixegSUkSqdo4BStDiQ8NZvpEHd4A8FqGFAth5yHqGKGqBa2sV2BF7JDy7wHKtn6RLHaNMAWFqMdEAXPiqhJBPJJ6MMoRHdxR7KBT6gcAJfgh6jHEnZHaXEQgMkjdKqhKTwV2lK4uo07PQgQ/R0VtKC4FATJxCEByG0+lVQQ/WBDI2KVFu1OS5Irvv8AOOODFn0IxkvSSWzahY7RNvEV9t8a308khGxCnV29oRU6bTh9GW1hRNsi6XLZpThjOnV/V1+PtxWIHVeEpWby6UuVGJDAHN0/Yz49ERIgQVAai7HQXdmNC5xkXkc6Lnza8wrs5dG6f6SLup9yJ34OMa5mCEpc1LoqTwpTjQ4yptBK2UAwNQLsAnUjwf4vXCAkU4KASDT6Qe443dxzw/yyplEhuTcONvhhRUPXhy0JxkzkrPHgzKyiM6iwIoQXBDC4Z6V8aexwIcJ3CXmerE1t7ixOFFJB5bpYh6PfVr/fjiIIJaZbiigTc8Q1wwvityxOqovXnqJDzk0bLkQ46QAaEJU1BNShagUPAgsGzL8G9IZVUpy6lB/mkxhTgQC3wx6AXBUiIlIJKSlQqbG5PMYSg5ZDqQtMqxwNwbEGk2Ns445bM7LphsHoXpDOKA2CYKbOpAhAaVAExJ8PcMaT1J6iw8m0VatrGYspqJBHcD0NampIezkYvWVyYS2ur0rjueZmNUl38BfxxzmXOlXetkIJdTlRbwNyzC+hBI5ln4rKhg1YvQFtGeoe1a4Ty601TUM2jODYjk2v7MKpRKsyquHvTxY/bhe2ekPmMwlxCZWzB3lKTVRHuAFAacsHhZ9IUUQaEFQkqzl24hruHxJGAST6RchpwZQDj2F6cw2CpybKmMVRRQEFizhrgO9L88ei/JhZq/7f6OXjlvg2SZ4hXYsCkO9UKudHo3/XFf64oQI+RMxlX50SC5IHm8R1nmakji7avOdGIEymO6JmNG4i1B7MVvraqWPkwQCmbNFrP+LLd20Ipyxx98O2NROVgwdsQIp2RhRZ1SGm5BFB3qMcXToCIkOYZnBMUASkTFUVSlJs4ILtxb2ikQsygRyRC3BDiuhyZqQBe40ti7dWsymUqCAA8QBIv2ySQTzExHPlhVplRkoFTKWAVKrYWiUqAl2PJi736Usdkks5qpuyVU4My7AHVxWwMxRRwYimL8CTQg+oXPte74LI3oUs5oSW4VSRrQbvIAaE4xgsoJ2Q+TDjg47RhP61yDdq/SxyUL3VH0aRcBiuWgUAzOksCBqwa6SdSZvRJJCRVShdgQX/ADgJqfbwGClO03N1KEM5FiapDC8hFCPEVckBz8Kq+fge7/8ATAwb8Ij5uF/ap/dwMNipJXO2YRYAuktvS3Jq26Xl0udUqCiYgT+Mv6Mh2PdBHyraEgs15WsSoEs7nbJrD76WO+RSZvoMx1LfRSFKJVKrauNiqo4BRrtT9AvTgd6szpA6RsyVKG4vdCWBKJmEjWJWdLPuuQE46ESDZr3ivskE6byUBV3RcrNSBPd2KgBHb+TV8mCDughiCBWc90XbdDF5jAFO7EfaHsENMA9Anuzu0x7JN9xgAienwoQ9kSDFBBnajsRMBohqS6WeoUce6aJ86XftJuXLsl/vP3C2Ni6fdMNiAY4Z2drEy1rstf8A74x/pGEqJnClLzLWhIcVcyCw58MbiNb8lnR+yyKCGC4xXFL8CyE04So43fFoiQpkRHG8AbOztflhh0bB2cMJSlhDlSlVe49Bxc7Qf1hiY6PiOgkBwX9vvPhWuL+SePThjfLsOi6w5pnBD2HMXHPCmxJN2Yu3EcDhp0REeDJQMWNdASH4t+3BOmOkxl4S4oExQgqCa1CWdvfjlzvh0mtJSASoky1sDwAeoGOKCkukXenIMS/A604tim9AeUOFFhISiHGj5qUGIiEhgFEOXUSEIQ7sSq18WSDmI6qxSiEXcQkGcgAPvLUwII9UCtlHCS76LrR5HigrRrRZduCSLm3hfCHR0OIoK2wIUCyRyo7G9Tq9fs7kYxnKSSQongySRa26ptMOo+YlUAZi4uxZuP7fHHS7x+mRE1eacpVxZj9//TDWNCqCCZgC1b208QcLw8x9Atx0xC53MrMVCEBQoX3Xe4/+P2Y54YW1eWUkI9NZpeXSmIEBSEkzKCwGJIErSKo5Orh2x3ojpzbKJ2JCeyapYn1Qd0klwPbzGKpCkiR1oiRlIRNFVu0YqWFAVcCZSndhUvxJLmk7M7ODmFKQtCQoOGCohCFJdAYkMz05WxNzy7s46euf+fHx1LPLv3/houxnNRKG9jDRjQvxHDB1L3K2mAtoxFuFcIRM4ygkC5avOW3GhPhhLpyOpKYIALrjITUCj/Zi7LdR49ybNoEOaNEABDLJFSB7W8cNOseSBEMoDKhTqhkAUKoS4fgBvjlTDqC648RVgFAkWNrffh1nEBZJq5TKxFGq/gNMbvrZGcwFx/Og59LsoslU0HoPZxvxxd+rGYUEqVE7YUsPRxUSkaWYf5OM3zuWEHOKhFRSNnFMxFgTAI13qUfF96hLQmEtt4JWsJU2qj6url0v+3G10WgJKN0gGIqjaB+5XuEH4GlAMcKSBsxVZuavSrmrzJIpXhWpIDFIql4iqBL21kfRhWblwGBUCUb0RVSrw7/KWxH72JHFpcbNJZt5S7t9Mcy7EWvpcqkz7iQEpRQ1LOe5NeVVC55UdmMU/k00UKqXwejvYhbM2jfRoRSZtyGCAmiqsT3jDm1VdQU+rvvOQPtof83X/wCn+9gYRfK/Nn/d/wD88DDYrDh50tsD2wLHTd+iAGXpposYVQwLljl1GgNpvs2b2e55SOlRJ3W83PbbuuzBPJT7xFnHrFSVUww8ig8A0A0JH5L6obS5EtAllAeHSkT5MuYZJINA8xNwoVKdWZVVTS9S4pEpEHYLWBoFNqpThJTp2bF1cRWkQ7g3oanaZq7Rzok2eh7bEFLdS5Dr3Yiew4NHpMU33xQJqRVIZT4CH6yLKYLqT6d2lBcanZvqO9PrcikoqPUPowR+lIsZXYgJne2+pKUoDfpe724sPWXMlnKTtAGKXBPHZvYq1mtastcSfUDo4JhRYpG9GiBZ03UpCEgPUiYKNcbPuy9LHk4hSnZqSFpq5Tve9PaNndvsfCkGOHCUALEzKY9iju2ug92HETcckagDj7H40wglZSslVmCnNCKkMePHC6st05zjgToWu2FSExDcDUBQblvAj24ViZgiUkVHalBPEU41PDET0NmZcxm0JmkkgqS9arnQSORCE4mNmFREJJ3EpMwoxdr8r4i3WWqr0ZZ6FKgsEISm6AAAQqjiwSokGugL4c9F5xKigA1DlZJT6rGgUTwodBhTLBPpAozAqIL1DGya6crVw8KwEgPW44sxu1ePwxeWfHjpkx58hioTM4c18W5YIYQIYuA73sq5IP3YbZzNNUEMlQBU53VON1TaGj+Ioz4cZRQSgAqEzOx5XxFxsx23ct04uOId2bxHG9b4Z5UzLJLyy0ZuKsPF7qQZr1qePEcMR+TWqYrlJAClUN308Dd8XJE1CdYIQy64K4at6RUMIBYyKdyCHIv261lPHB+isumKjziKQVRVplYVSUOAkFnDgEHUi96S0bo6HHdSoaNpSYKbeLN2jW1jhXovomHCUZAQaG6pSoOHlJIBYtTS9hiZNXdd78k8PGd/f8dl0xCluFC5DFrVbW9jiD6fW0SCVLESGYoDONZkgiZhSYUHAG74lukGICVhTEpJTK7sXlbVyNcU3r9kgpOQiBAQRnsu6QGoSwcUq51+GLx1Jt57zdLJ0Ypoq0uUpcO/wbjoLvTXEgld0jdNgPdTjhhlydtFUkAuaiZgRQkWLkFjTR+OHTEGcIseDAcSLvbRhjcsdzZLqqf14yKZkZmWYJhrQsOahaoZBKhYgj44f+TqNDKIqpWSFboqoOqYEF6kqYt7tQ85n4boU6XSoMeBFmB0LWxXvJ2kJOZTGUFFCgKEBJYxNRZQTYaMdUuJn7XSX0upoJlgmIqiA7ln7IOi0kAk8rliR0umlDGUXfQcFAtSGxIPt1NU5rriPPQooHayVAChWSwUKcGAO91ymtDHJZnoH7v5sis3GrOJRigKW3ED0tZn0cVCuRYS+zQFiqAO7CmlA9IR2mdzz2wLnjd6lLgkgAQ3VFUDN4C4IehSeyHrxqVYKtQG7DVuMFRF3YH8p9YihFgKsyZVAGyfr5f+7+3HcOPwbC9RH9ov9uBgKiEhB2Y+RNz6hVWV7ut34h776Bg6ECsBQ9CzJ5t+SBGqWDngwDkLKSJQEeg/JKBYnugu4PM70unapugKUSl3gKJCEgMoXahAB0iWJPAg3XugojfMsTul0KpvkWUNJQSQRqeCZZuJVOJ1MFoeUGx4km8pFU+8urdSAnaOhTCQsGFFGwAGsO6VJe4KH3SSBE2g2poUOwJoqWpc2lFFJVTRdmwFb6wRBKqMsEKsUkVlDuPzgOltPpYrfV3ymRII2WZgiNBfdUGC0DuhjurAo3ZPM4uXTqEqhGOpwSBukMWqmaW4id0puBu3pjHusAkzERIAA3SALB0oNGpc/bisTT0X1b6w5bOongxEqKRvJZlJNqpNU+PZOhOFo0JV1BgoipIsHNfaRjzLlcwUqC0LUiIOypJKVB+CgxHsxdMh5Ss5DgLgxQIqikiHFJ3kk6kANEIejtVnJxnimxovQ2chxs/nEI3hARl0qrwMdSk8CzgeLjFgyoTESpSm3lEEc2+0CtMZR5F4c8XOgqJKkwr6uVuS71rfnzxrWdh7NCAkKZJ7I1m+NC5o2oGI9/kvQiElKyQXQwADPvFw5oSz3c4kAgg0Iqk6ux0PhXEN0YVuVRSRSoNtLPX7OV6SeezKUB5qy0uaKNeLCg8WwsvlpMs1saFDIo6iz1JNfHTCMKKlSiROJStJBBYsSCoHUXHKnLHIUVSld5tQUmjE356fswqmECl3spbHhvKBv4l8VeOzvopHLC5bkBiORl6ApUQoPvAkUNwWI4u2HUVbJ1HEcPZoNcMIaok6QN1DHgxcqZ7P/HGYS8mWknCgOxdyG19/+TjqYrKU5cG3Aca6e3HIQBSz2UHId6V0vgQ1GpY1rWnue1MR65V7N46AkzJ7ZEo51N9DfFT8pGaCIUExBKmHmcuTxKUqK1NrQJ53GJzpjNRewhNeDWFd4mzNpigeVKKRC2bqUBFh1VWuziE+F/hjvj8d15Vz855ajRegYSTPEQyipUySTwoG5EEhxhXrP1myuSRPHWEkgsgB1rbgm5D6mnMYxXobyhR8vlBloSAqMCQmKoDcTcJANVEVFaClDip51caOtUSKtUSIp3WskvKJiJjwDUFgRS2Jyx8ruumE1Fr60eUjM5t4cB8vAtQ76hzV3aaJ9pOLf5FoaRl485IShSSLCzmYc0lyAaa6UyrLwkJILTUU/iCgOOF8az5IEpVCjkmVKVpW2u7NvubhJuOY8DtmopoM5+VXRYYoDWmoFS6z1BFw7Bi5PCopE7PGUSnZvbXZcGbeC/b2aY5tCfTK3VI7CWNJhdrtEsGcjxcDk5SNsUkxFOgQ7lheEG76SCpxShDsArEgKUUB0EriRKrLGyaTy3Bh2lubdrAVuHZw1UJmXEoZCv8AKPb0luANWZ8cUvZbwUFLispStA1ooItDSCx0qDQkuNnIfN0ntkzKIBlKqEGjELZkg0BBFkpGA5/o3lf5sP7RX7cDCf8Ao3B//q/3qN+/gYwQKUy+gJJCnIUeVyo8Q27xlDUQohRKX9ASQU7wXqxffB1WSS/iSaKSFQUPrZkpTDVmoanZl71ToTRxI3tYVcnBx1syZTJ53DCgflGJrqtmq4pLYWsAcaJyXablEmHQ3ao+TGpQoM50YDtAymfaekbs0KSwKpT2eDoNRoTqElzBq62ZJQSBmYaCl+8qoeqZmd1Gs9x2r0x2L1tyJZXnMNKQA6bTDRLAMCnUWI3aglmg66YUDDMcncLHXUMIo1tRuFb0xjfWpxmogAYbtLtuop/DSwoMav0n03l4iTEEUFD6BTTeu7MxOnHebXGRdY4iV5lZhqBRuysdAlAb4N8MViGmS+UhhqTI+3GmdbfJ2ylHL7sR6Qid1XBCVd1YFamXmGc5t0cl4sLhPD/Wx6O6R7RRFeayOLXCQR+VdiS/MGhIUZl5I4USFms1DWkoUECYKMpSUqAF/E41KJmwoNOgk6hQN3qz1xROgQuJ0znIayD6JCVNZkiDT43DVegti+GCAgpYBPJrOKfx1xN8faLvZHK5hK1M8y2dklThqguK3b364MhERcMIKUh6zERWO6ZRVAYAFhVxzJwMkEqilSRZJQTShDU4i2JmKt0lNzyanPk+K/UmN4iPHfZIxVkhwElVCRMdCaOgB6a8MFyxUkqdSShyQA9HJNfh7Xwhn1KIUAFFIopklwSxCk+sAa61wrCQAmUgTFyxuSHLt+zE6nir2QzUau6oEu1Ao0tWnPCEOG65gRVATLvaKUfHhhz5uBvBIBuGd+Ovt9/NsM4CwVAkhLh0guGJUp6lqNcHUDhiprnSf5pDLQVISZWAI1fRgGvQVDcGwXORVSLVDUkKtUkAGjlzybk+FY4BSwLEgykEivs+33Ww0hpZgQDcOQKijjkP2DE48/VW3jiGGVnhw1GIUuT2lK7T1qXPNmGKF5R4JGWhKaiozgg0O4ugoHatW1xpqooKkgJCylR4MDKRU8ptK2xnvlggSQIIDVjElgzmRVRyrjtfk3OZzU44fVPwq3UrqPEzJTHjJUjKFRE1lRS5aHD1E1ROWArV8WTymdGpy0PJohpSgemkSnRhD3a1JBuo1U7mr4t/k9AHR2WXFYp2ZCA1CCpTop3zodfYSav5X4aiMsqIS52wBd2SyAxtvjU60ronn7d2aRVLnHrMpqizoxqXkghFcLMFagJYkNWhqywknihnBGvEVfKIgqN7RVfajGqeRzLlUGOXEqYiDXvFlbqvoHXwHDG3oaEIs3pyGCHCUGtxUGned0eIPeYFMWT8YUHKwwTqALNwiJbe5JuZK8EYK/GCPRhwEm5Ad3bvJJMmhc+skju12fp11EQCUBnS7SqBtMaTmwZJslRMA1YRl3VRIxd9EqOv5p1MfpK1MShBCl/FEneNZzdmqCfW3dzkkU9GcCXZ+iUEqiRaJHdF3RX8kAT8QwJSDwwy3mwJ23aMSjtTfL98EAC47J7MwAd/A/8ATZj3/wAcDCf4OV63/uP+ZjuNHmVMRHqH9P8A+uFAtHqH9P8Ahi1K6iBJlMcz6AIFfAzaa8L2Yko6ld0Rt/hLT6zu8nNuV6YrYrcGJD1hTfWWpv7sp+OHAz6xVARD5w0JSf02n/vYsmW6iFR3YiiR2kygEDUO5AUdNDe1cWHo/qXl0spp0Ab5U5YXBHD6VAQmzFsNwZquHFimbfWfWUSfepVvacMc1BKFlKgxp8Wb7sbR0r0QgosEwgWAowUaFP1HtzpQUOTdZYcuYUBUMlibswbGS7DXoxttB+vD/WFcejukN5ZTEJCkh0lmLP2m1iEtpqKByD5x6LfbQdPSQq8N4Y9IZ0zKU5Zad4G3/iF9NAn7XwozzqnHP4azpUyVbNQNgBKqCj2Y0NUeih2gz00rQcat8DjKeo0SfpjNKUHJGYIqRUR4dTrS/wD0xqGbgnYqaRiPpVaoq+JuvabsrlZVEEMpSZiA4v8AFgWP26YlSzirqlOldKjTED0Vl5DtFqCixVazvYk0Ff8ANcPc/wBIpCSQCXAs1HPxtpoxtjbhbZIjykm6dpggbrAAObB68/8AP7FiALAPX7yftPxtiPhw1mJUENeoNrf9ficSBSCHvV2/h/m+Iy4vaseYZZ/OphqTMopc6sBTUvUUxHQlAphJUJSRMmgBBJUSG4EXYcOTSGfWQgkSzgO+j2ccbN44ikQCYqJ17wRVgHrMWpRhX3e7t8UmnP5LdpuKkMBKxSzK0Fv4YIY7Fgl315OBY2rggjFaRZSQQbB+I5A/Zg8NTICikA6AVLmtOFXxOtTlu9iR4QAYhpm32tKHBcVBpfnjOvLRGVLACmJmUxHZLJDnxqKYvsZKgoqUHDakAXDaOkUuTjO/LXHSoZQoqHjOqYmo2QKa1Dffjeo3Htd/J6h+jsqqL2EwnSA4cAnfH9IOVeFzir+WRSinLLW/5VhYFLQ94tSY68NAzFVh8lizF6My4UWRD2nsKYsQBddAGDW1N6QPlniqKMsQwSFRWSBckI3g9ZSbDSt9JnbqyjaJcUoyn96Pvxq3kfgTQY5AEgiJfgsMfRn6KrudW0JxkOaikciyh+rjSfInmUCFHhlaQTEClJKgDEQEgSgPx7x4EOJiRVGq7YE+cH5AaetLScj1kMw1ID1KUYAXJ6SIHC/k0hnSV2YWJiEh9AS1lE4Z/hnLmISY0PZgjdnAJUGaIz0KaBjWj90OSF0vl94riwyllbNMyTKCKiV+/wADYOmgLGA+kKRslgKjxOxUsAKyzXCUCs1yzjeGOSKI2KT+NAzqiMPDaEWc1SEeI7NcMR0tCkVNGhKjkiVQipYV3RMbBNyo3uxJkHYnSsKVMkeEMxMZllaADQTGpIIIYBNWp6swB15ufm4n+9R/3cdwy/CuU9aL/vaf+bgYaFYg5VR7YaMOy1WezV73eDtcOwCsO4WULPKPOLEPSlSiZqIAqFNwUzmUroBNV0iJ7IrQKo7XM7M1x2RvJJKqAWnCfTdkocfW2b2cdqex7XZLYAJh2KKqNV0qQN0qKfWT2QnVpdHSuEgNJSHdagbFVZgr6buSLPPR3PAZRMiqlVWWOlCuW4CAySi9g81SciXcT2FdtTgsVHjYzl20B5EJwEf0vBBhmGlIEACVIajp/JNolIFAKUl7pGMZ61k+cqrolj6wYb38db642bpiE6DCA9EAJectkPxSwLm4a5CyMZ64KfMqJvKmvH6Xt/6OGONgZdEvt4P5yHfjMPvbHo/MqnWVhtoD7y7vX8nSntq7Y829GNtoOp2kKn9YY9HZ9c08UAOlwU8SKyU7oar34UbG5DI/JlHCuk4yzWaHGPvWhWNX6QDNDmOhIv44xryTuc+DUvCW/tKHxsaKqKgzJtrq9hiamlMrmUw1BJLAIUtzUCHoCwd+XK+mEzDibJ1qEhWCSCCp1GhsHd08d1uGOQwxK1sGQUIcOCKkFQb+GF1oJMpWA8qlEkmchQMoBFADYvqaVx3mo4Xk5K1mUKbeu1C2rsS1aONSMPoWtXYsaaEm2mo92GSZGecEmhUHFrM1mFvbxODnNohlMKjqfjRuLcyA1L48+U8uJHacc1zNBO8sVY01qGH3Ya5cGcEHelvTuvVubnl78OYxdmN6m5d6tT7cM1RFJM7OluIdySK1HvxXx/ZGf3O4MUgtSl9AzTA8lVI92F0ocXS2vD2ftwwQolRJDTM1JWIBahvuni9+WH0J5HUGDvpSgv8AsxvyTTMLsWJCuWChUM+hp9mMs8sMGUZVEqkpHnDOXd9iX+5zy4Y1UKmfRiRUcOAxmflpV/IxwMdjyOxxkyvVdJJ2sPkcJidGohuAlEWLVnqpTgH6Bf2n4xnltjzQcuAAEJVEDu7FkFgRdNmOo+L7yNuvIGGBaPFBJdiClB2ftv8Acasx8uMUbDLpCTRaw5vZLpPMVq/hrh7WxmIlzfj92HWT6IjrTtYSFKENpik7yS5IIA3j/VduVMN4ag7tRj92NN8l+RTGhRSAqURBMQ/ZlB3f6QEuw0c13Xqiv9HdNrWkJjpEcCjrosNoIg3v0nw7OShL+Riyq+bjMPdEG6fa2L5mOp+ViqJaRFtohg6rPZlIsDdlWNVNS+nOqmYgidKdpDLspIq2hKL7wqGej8DhjqhtF6v5lJAKQ5tvpr8atr/EYQV0DmHlCUuL76KDQmtAf82LMsp0rGhplRFWEvZ6BuANBhX8O5n55Xw/ZjbLKFfwBmfmle9P7cDCH4dzHzyvh+zAxnI1eHEmE6hKtDygvY60qyxbUcJnSFExSBtZTtSJZKTM7yXbaA1d5ecrKCaCVekNFIeUE0OpJLPKRVJbgqvZCiCW2zKKyGkbeZ2ZvnQaEf1fpYgK7WTeSQVLqu7Bh2xqEJDPbjRRMxmCfRJeVTzE1aahB03i4SLPugSgJCYUUb4YqWxLGgeoIOkOrqVx3mq2OLAhjZDsrdyRQUYpI0oGSOUtkvjGw06aU8NUIPswxmcuWqA5rPYk6gvdRlxvrdEJzBLd1I8Weo5fYQ2NL639MpgwTCBJAbeep1cm85LvxqaO2Mj6SzRixCo0oAByFhisSjdFH00Gn5SH8FDUY9A9Y4zQMxGTuhMKJMLMAkkJp3vC1GvXz/0X8tBrTaQ/1hjcuusRslm1Q6pVAiODwUCmc/SLkD2vam1jMPJSojPU+ZWP7yMbTBQUJKrcm4mvsGMS8mE3n4kLHZrrqBu25416J0g8wUk0SfAAMGPFRvxb2YzW0W6OoueDhISokBVg9WNA44hh/DElDiFkTJlMoMz24g6a4icskSlUNFZFUJNyC6fHC8KGVQgymUwS+sr0HiBR7OCKtirjjpzluxlrBJcEUJmu1aKrQixwirMGHtUrStRMRZSZZgQbAHQVNPFq4Ui5ckVW9AzAVI9ugdh41w+SxndTKckWpUhw4/bjZljJ9y42mWQUuUBfbCUu4AY8KGvH4eCW1JWkCu77CS9CfAfHCy4jEAmrUJ+w8rYPlglKpgkBQoFXa5v7/jjJebdFnEiThpDVrVw7UoBX3Yb7ORFt0E+5zX4Y5CUVpLkO5b3M+lCX8KXbDSLMl3LQ2LrNhUhq1JtTWnN4xxu7NqtKKzKIqZiqQp7dqNx+7j9mceWuIT5oZCkPGZ7kHZM40saGuLrlMvXbL7AdSU1cVcKUCK3vYXtiheWbMzebs7Ca5djUEUobCox1ywkup/xnx5W9rD5E1k5OMhIM/nCnb1dnBt9IGo4cQ4dDy3qQMvlkpqQtTkWO6li3rNppR6NgeRHMS5TMSkFW3dm7A2cP0ngKgjXkxx3y4wQnLZcTb20UVA1qR2geCq/Hnjn7dmMLWfgfuxcPJ31yGTSvLxA0OKsKn1SQAk17tBcuOIxTCH14/di29Wup3nmViKhqbMQ4hFTuyShW96oKiQ/tO6lRFUbZko0KOkJQ3m1HBFApX5M17Cr1o+65mAC4IXvrJCIYJhqJvLWd9SmkpNxvbz0w/oHpePk1qgRQpIS6Fw1O44pIeqTwfmDrjXOhem4ebQFKWlJhgKDG5TULqwdHA6u4ApiLNA+c6Fy8WaPGy8NWYJAkKA6rhII1KquS7MQ+5NhtF6r5NKUqTloS4inmRLRNpiwNAgN9alXW+JjbEjzlQaImiYdqKYCl3iUvagNUqBC4phkRkiaJFopPBn9whuXOtQxKkgBCf6G9GfOD+5+5gYnNij+eJ/8ARwMNiFTE2npDSRwxLTS7xcmjDtJUad6xBPduAPOC7MN2UuB2QqW+07pT2m3e0GOeRvKaFKSrzchriYVaqXp3TUfxOEonlHJXPsWp2Xo9ip+JTTAaHFzuy3wyjELM4ZJVoNJDcq9ZzUEBNa6a6bEBCklUxOuv1QOKdC9AzlwSarF67FUwCCkKoLbqSA6QeBVU+6wADHovIRs9mEw0kOalR7KEC5b7rk+/GyAiYUfPRpRpU+qhOqjxPxJ+DLrDk0QowhpB3UJBerqczF9XpbwoxA1z8Fw8tAOWggBaWUpdySp0iIfryqS1gygHCa5d1xUPOaCyEgjgXJb3EHmGONlEV0a22g/nIfh2h8MbX5QTs8hmQC6VpLkaqmSCofRqB+j/AFsV6NPpoNH9JC/WGNj8pCjC6PzKS2/sw/q+kSdmDqAHPvPeYKM78lyx5+HAJ2cRhzpjboISsEgJB9lxT7sYd5LkPnkuW9HEqwNgNDjaFoaqTQ/Z4fDE5sPISWemj+3W1RhKLBl7MgoJQU1VoQTydyGwbKwyAw3gSSXvWt8HzYYuUhmemhA05/d7sMctVFmzDNQ1IE7IISxYAuHPa1dv24eCOFRFBRI1CWFRWrEV+7CWZjgw2VQqMrONSB7xqMJKzG1jKhMBsiSFGlDoCDrwNwNGx2m8sefz/ZF1LweINXIF70q1q/HB40pLEOA2go9ASNPHCSVNR6Mz/e3jhZOXSXAYE0J4prjzy/Vt0s4KpXMglNFB3SWNjq2ngcMukoaFpBKVsDMqQsA9HPGmCQpkkiYqBsbMGEvtalTfC64jMxchIMhfVwJjXdNbjTHWfTdxz/dNUyHRiwAyIxCbSxEAszsW5/fjP/K3Bkg5dJSoGdfaKTQJAZxfTXhjVctmSlExtYNbkArvDg7fAPmfloWSjKg3min4Ipjcvlyv01WHxycw+8heaky+YoCrbJCatVSAGP0S17ggULgYP5bMrLlcueMVXJt1ihuA04W4YjvIPmUJ88Cw9IW6zzA7QFI0mpQah+DiQ8tSFjLZdanJVFobgpkLB7zA3epoeITHt1Y4hvYx+7GueR+OoZaMlLCaOanubiAVHikmjcW0JKckS/CrH7sat5Js0U5aMlhMuOUj9BHaHq1FeJAuoPuXQsXWbqpCzbQ0AIjIBkikeKtisjtl3UDcBz9fLkZiPkoxQQykneSTQsSHBHMFlDhyIxsz/kAVMRMVvvM73+cBFDwD904i+nuhYWdRslgJMIMmIkVBIYSjVFN5PEMC6Xwxv3EPkvKLCdESK6lpDDtC/acBJBU1JhavrKmXy/lHyyVriSkldCN9gB2QNynPj4JSBS/9Cc3IVhKCkPULFWLAgGrKDEcQUnXCWY6l51ISow0spgPSI19tGDknQAk2OM4Fu/7QIXzg/s4n7cDFY/7POkfmU/2kP97AxuoIrL9RM2tJUkwiASGnU7pooNLcFweYIwujyf5mQRdpl9mWM06zumyqI7JDF+BBs7aigA7yB6MUWALswYJvugMoagS1KSnCyFB9oSNiaioZyXn4FBdwbPvVBBGDMx5N8yJCuJCDkBgVkv6rSgTX1ahci+ND6D6Fh5SH5uisVZm2mqimgW5sEOxFq235cPoYlfaDcVSGKuBTd47R7GhZhdKio1QJFsYxqlXvAIPAAmamqqMpIwDHpdbIMNLbZNSfrUf6q5WT9X+jLZF1wIOYppDAI1BmUSDzr7XfXGu9MRCIZSG247XA2d/omkv9Xgpsh64kbeg7gfi7qd+dK4QRnRo9LB4bSG9H7wemvhjWfKSop6OjoiDeeHI7GVJiILE+uWryFHlKjkOTiyrREbsKSr9FU3sxcetPXhOdyxgKglCyUmYrcAhQJLBLklmejMABfGiO8mplzqTT5OJfwH342SHFlBdJIcaPypyavvxkHk8ghWdQAofJrYV4DiOeNkh5NctS/gzBgBLoePvOJutspbowxGUVhmbRmdqDwL4Pm8wCKVpuvqVUBGvu44QzEy4ZLqSZQoMmZpWJBcsXB+D8MNujmMiSlSS9zKwSkEgJ3nZtdammKuH8TnMtcDwMwDFBU0iiGDE1Sbu7u4Gn24f53MpQQCUg2HO7eOmFjBSFMwnPIOwNNXfCEfLvQlXEFqpJd25X9+JuUumyWG6MzVgkmlTp79cN8shcSMVSKCQE2LaAnhV/sws+zcMWqLG/s0wtlkqUlQcBQa4Z6J568OD4r4747sTlzqDZmMkKFSA1aveVud5S9cRnWjIRo2WiiAJlFSJBMkLdK0lTKKglIYEgffiTVBSAJxVw4TRnq9D2aluVMHUpASUgaaXBrofAHxOG56GT5fofpBSkIliFDpDGMkgCjlitqDh4csO/LakoOVMxLqjkAtQNBYU9t64vkTIrAnSFKJNZgVGgFHBpQAfHTFO8tGRRscstyllrDF1ETJBI/uDGe9+nSXfBn5DJDHzYXRGyQt3aWVRZfANNfTwfEv5Z4y1ZeDPT0xlSxAIkV6QD6RuLpNNXVnnUbpyHko6oqgqK8MpASyCkzIUFOoGxTZsTvXzr6npCBDgiCYIhrC+0FB5SkgBgya88b7Uo6Rz0NfdjUfJQtsvGTKFKiRikc9xJlVSiWN+NLlIOZ7MAtcMfuxqXkmWBl4wkdS4xSmrOQhKiCbpA7Uw56gOvQuGxPyAUZzvmJR2tPVxOGAALgsLgKA7sZ/RhgIbTXZT1l1JSoDed/aQ4WkPyQUTF7ZiMHbs7RrBQ7EutuyTjkkwkQwEOkStC7KKZrssEKK7hwSHJaQi4X6euzS+6dZXdXOUvLoamoKFDh9H6ZblK2CEiss1m5qoVGwYEsApRcmIlR23/AHdNxoSihU1twggcSD6qMCYJO0iD0aqQ06pK2ApqqISOYcessgGv4Hi+pA+P/LwMLeYxvm0f2yv3cDARaVi6GEEduvJwQeY7XIhVyThVBDuQNg7AFmmdpWtI9h61KAJBRSkDsUhdpZBsVVmf6ZJJIs89HcqJhJ7EvoBugaOKbJvVGjUpJoxNKJiXMR5Lwrktxs+0GlzLW5WAFLIG/SP3GZq2A0Y94aMaslKsJbUVVEJkFYanDkCu0+sD7CN6rsllFjqYqWAIo7IGk1gx0WwetGZ3RMRw503mmQQADmD2uYFSDyS+7a999T5P1qSDmN2xQkk6kuoEnnQD4aY0TPJMpWzxiwUnwrI/0XcHV/p4pWZy6Y2ZIRVIaZXrEfxp7MbGVBqgSomOth4/5fFh6J6upWgKUDZ3dn4+DfxtiI6YzAVFCE9lBAB0ern4NjYOhsmFQ0JUGSlKSCKOUsJg/qlgoVDs9CUkKX0b1fEImIkLTEZkkEuxo4BNyaNoWFMSUeHmlpAMWNtHDJEVYAIrdLEpbvX9u7i4iEC8VQCSjsgB+0GCwm5SuolvcPNbphFI2oSNurd2bhhrIT6oG9P4EODKcFH8xjv6ONmp6GIRHigtarK7Rq2lDpjpyUckKTHzWxTRR85je8b1hrw9isXdcAIYwiSV1jKlqnQxG0WCCkJrYhlS0MMuhKghIHmhO+bgKVUJfVC3dR4keuopClwsvmUnaKzGZ2R7BMaIWNnu+93ePioDCwy2bCSlcfNTKJkAjKetkuD2k6moatnxdEZdDyxP5PXZE2JSHLm7JAJQdQCe6lWFEwb7UHaj5KgdjQECgKyaLFALFklyFAHRuYCQgRswczqTGWRdyoOSQjQavS4OHS15umzj5ghPygK3IAozEF10sNH4pe5bFTTBI87dlI0LVKXLejAIKVUqRYqUCSJDSgBUKqVVjLI3kjsmKQ1IjpKSGoAaejCSOFWXnM4pT+cRjBO68yWKjQAGWqa3GtOLJ5aJmQVKOYjBCplAkpZT1KqpbSnEV0xbImSRN5tKPNVODqHNTBf1VO7nmnUS9GX2hlXRMLeQqgnKT2q6JLciWNqFtuoq/nObKCpeZjhQZg6RrQkBL71mqzNcHDLpvJKzENBzK40QJJIRuOCRKU7qRMoNxIopqVxcjv8A4wUhMjypIZwR2jqAsM2qaPWZIYlg8dQIBDS6pFrfOAhlDk1Zatt1GexOqcJLMlZKrMqlbF27NQH8OOK/090YILBlV+LN7sa1GgbNysTGIZZRZJVaGn6JqXOs2hAGf9cYZSEhRdRKq8RSnst8bk4QqARlqBjowPDGj+S1QTAjA1iKjFCA7AkIQsgG4UAAp+CHHZOM96GigvDOrkey/wC3F+6iZ1MMxIKgZ1F0EXKgEhhoCQlJBNGFbYr0leQFAbMK9Md4xJacNo3Bt2T2W3scZxJD3QikSvHeKJtSuaae4mek+G4KgGBT5wak1lHNr7JqS8dZjNjr0CYb0pEqJmqSlxSckkpNqkggEPIcGIlRET/uyTUWcoo7cIZDNcy8UAK4VgGeL8kaQknQr3baqWSEgaO3fKQgpaSzMMslpmoCUin9VLCYch6qwebQPNE+Srsg2pcVHMFkjmR3kAA5kzHqH+3X+/gYbbeP6kb+0R+9gYBHorsRPzsX9Y4aH/V//hJ+wY7gYBXpzswf9oR9pwyj/LZfwi/qpwMDAI5/tr+oP1lYonVqyvZ9hwMDGwVjK2R7Mb2n+Swfqn/Ai4GBhRIZv5aB4Rfth4EH+Vf+XH+IrAwMAXobtZn66P8AAhYZ5P8A1ZF+pnP8SPgYGMD7pr+Swfz+R/8AcZfD3P8Ay+V+tF/wlYGBjKE0fy2J/s8D/EzOOdCdvN/7Sr/BgYGBg2o7Kf6sR9T7zhx0n8jB+qn/AAomBgY2kF6X7Z+sj/FVhoPlEfn/APg4GBhGo/MdlH5g/wDBxRuvnyo9n2nAwMIVVcr8sjx/Zi39D/yuD9eF+ucDAxUS0mD/ACk/mf8AiYL0feP9ZP8AhowMDEBvC/kKvqxf14mD9KfJQPrwPtRgYGDUzgYGBimP/9k=" },
    { name: "Argentina Jersey", price: "₹ 130.00", image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMTEhUTEhIWFRUXFx0bGBgXFxobGhgeHRsbGx0fHhsYHighGh4lIR8bIjIhJSorLi4uGh8zODctNygtLisBCgoKDg0OGxAQGy0lICUtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSstLS0vLS0tLS0tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAAABwEBAAAAAAAAAAAAAAAAAQIEBQYHAwj/xABVEAACAgAEAwQFBgcMCAUDBQABAgMRAAQSIRMxQQUiMlEGFEJhcQcjM1KBkSRDU2KhscEVNGNyc4KSk7LR0vAWNVR0orTC4VWUs8PTg+LxF0R1o8T/xAAYAQADAQEAAAAAAAAAAAAAAAAAAQIDBP/EACoRAQEAAgIBAgUDBQEAAAAAAAABAhEhMUEDEjJRYYHwBCKRE3Gh0eGx/9oADAMBAAIRAxEAPwDRJAqUEdmhkp53B3Gr2wRy4nI14VBYaeeAI0VtLgeqi1jHsKw2Kkfk13CdNVjpHgFeF3Ee45u/LIPYLmi4rkJD3V37vi3ANGsShhA4Ayq7R70upPxZP1YgCVPUitjGC2ZjVGFxygtLJXBJPeobhSw8Lp42O98xdUC4JceqlqmTvtKBVg2OIAOr7povujUOQSzUE2JdRlI+YPJytiiPKS6L7UBVitsJEbMvBDhc0p1vIooCxp4gB/FsBoVbNaeZMZOAKn8pMolyjOVCcBuGVXqSGBC/wY07Hq3kUIxkckuliyjkjGj56lxrnyjni5X5pOHwSI3HQNpYiM2e9poNqI9ta5tjK3gbWQTvobex9Za/RisRXHsXMy5mQRgxpZIshjVC/Pliz5X0e1RGQ50Aj2BAT8Nyfa9nY2Cp60IH0P7LaTMRom5OoV0bnsfcRtjVIfR8uBOrLSXa8idPjLXtam6vrZGzA4Mqcipv6Nx8JXGZmeQ7cMRone6rdncb2eWx+OO2Y9GsqNBSXNyA7t3kUhfaYALdjkFO9/A4t/7iBQM0G1AjdFXvBSaUAE7ybC157VvpGOz9hrFUokDCXxMB3Qa+kHnEoO/K9jsSbjdPUU2b0fyWsFY5ZIhRe52sCrFFAOd2fJaIq7PWLsbJLIW9UVoRtbSSGm5WTq3jHL+NZOw2uMnYccLBAzcOTvM1jVHZPeND8YdgdqOo7gbL/cKJHGXZSYiaG/dDEbQn3db+C9QMG6NRUMvk8rHqdslAYm2QvHqK2et8yx8N3Ww2JrHRZIoEYSZfLgP4BwksAcoya9/j3uzZ2FzPb4iy6MrJxBusBJanPJi2/KPkD1+NHFGZWZtTMWY9TuT/ANvdiMs9N/S9H38rFD2vdwoyMzsWUhQLJ2tjQNqAAN9wFrezhw+amIGWaViaviXTabsta1Uurex17w5UK62WBG48sWX0X7T1D1eTaW7gmNWGrfWT4iFG31gNPXeMPW3dVp6v6b24+7FyYvL+DszFVABIJ7yrWkKByI2sDYbdG2UIZJ2KPrOjvWLtyDs48gp/4vdV20JrUQi48wlEsCQVBvvA8y0h1c+pe7A3XJDxxwVUJJEQJK5Dbuoo6xleYO2m1O7WNnJtUIsi8ttIrDQNSkAjb8qL5E+W9XXtb9I+ypWDGWMiUUABQIs0uiz4iefOjsbABNt0+snujQ8Lbnncg9rfnGK2vmwrYpgoyMwONYi4ANe7Y3Ibq0dfCNrSydz3QbVMdjSlSHUcZjtTAWRdMnkq0b8qPO+8zzPo/IVMfd4zAtuTbAc5BtsAaWuYJUcqOLwG4oM7jhSR7BALaO6AABrWZDW3XupzUnDWRtY40lLmbHzandW9kR34kG5LEU1vdAUoTz88BWQqeYI/Xvg4boV/nfDrPoeMxatWrehtzB5HesNE5jet/wDq/wAj7caJbz2HRyeW9VephGpZqI4YIGpSOff353+UF6RcpMolVUy9xyJ4zyMXK47G5DjmRfdpwbKHEP6Oq0GTy08J1yyRoNF3rAUKQfLQNgdqIC76t5eRTGqy5Ztc0lk37YBptYNbqdlBrS1Jsuqs1DnUZgCKEcNoiOJt9G1D5qh7DLWquaFdO7BlVOBmu4g0GFvnLptMlXpIFaoypGqqDKwA9qkTLpCPlGLSsCWO1lbIbWGAGrVq0hq0uG5KHGCzAFIcm3zld4nYhLOpX1e2W1Vq3VwzH2lYB96xmv8AZ4v/ADB/+LAxH8GD/Z8x/VS/48DANO5Qw/NagVzBstQqMv3SaO2lr0Rg3RobjkFy4sZRr4K1oazZKAMsevncWz6ubUu5IfBCMxDhMFPrFhDzVAR3lo+woNIORLUauyXqpasixPdAYyWCz0QygkjdwSGkJ52DXzlKyKWTXbSEiRBcJA3YE0JFFi2kJClTyBrYNuldbDbSucs6t7QbC963gArSa3bSSA2rCjJxSZGYI8FlCAaYm1Mlc2WTdFA5d6rNUgO5HHRazJ7hiJ2Fb8I71UYOvXdEkkGnAwBUvlG0HKExhlVTpls2wJEh0tfikss13sGHMOMZYCutj3iuhieX10xqHylgeqXBbaiGe/aan0s42qRiGBFclo1pAxmEaNxCABehun560fu3xU6FTPoSWOcjKBjs2wNMw3sDyYjYHb7OeNjQgnjxi4hQdQKD6OumvxVbjmxBHsAHIfQ+Vkzsex5Nq01qre9Ne1XL+/GvDSDrj3y5riKvh5WunzUCjJ57eTAzkcdC6ofWbPAYavPTq24wHm/KuikHYlgT08AksoKynSFvaNjZEd/UPNmHtajuCAoEgRuIT+Dkkg9EY7GSq+jO4XoCdW4YFSiTh6uIhMJQ6VP4peZjYnZdVA2TQoLewtASJwPmTTCW9DkbLezalPsgbRr8F9+I7tbtGHKx+rTkkMDpo6pCnMptykJIBckbG7vfEUvaeYzSPHkSpQE8TPzgiGMLyWPXvMY9wHoL1Nk3ii9hQyzZUpEVaWCdwSTqGmYAh79r5yNxd13wcP23Ssdb5P8AtPtF5nVpTZoJGo6AcgoA3PmQPuHLrl+wZ3Vi8cyb0qohJI+sXAIAu9l32BuiL59k+jXbGVkMka5Sdz1kLE/AXpoDyusWFfST0iHd/c/Kn36wB/zGFPSnlrl+ovWPERGT7CzpUsMvKu+yGNtNdCC2635WQOVGrLfP5WSJgJY2he7F7b9NLDYn4b+7FhPbPpE//wC3yMfxLE/okbEf2j2H2zmkK5rPZdIyN1jiDfpZQf04WXoY0en+pzx+sP8AJelJSF5pmCSRuiic7gmUsPnFAsiko10A8NWLRrEkaHLErNVsb3CtvRI8Rk5hvi48IGMh9JcouXEHZpnZwkglzMpUsVLAKo0rZqOMsxXfeSumNN7H7QzGUhU2O0smuy5iGvWIV6K8Vd8KOoN+a4uenZGWecuW5NJRwswC5caWj7sqnYcgeCQPZ00T+aVIvVjo34QweEUYmpg3tOpBZXr2VNbi+9RGy95llsyrwjM5CTiowp3TxlSSTqQixJZJDEbEkmhYPVnR1VsoQyFQJQpoOo/Fe5gLu91Fg1rsTZpLsrDMEZmKkEVgBvh3y56A+yR0OsWGGODtxfwtRw+HYCMD3BtauBvb7E1yGiuZ1dpqkYPl+8i/SCqEpU3pIPLQfP2u6dg4w3zDCR1mgsxqdwduIQTZa+RVrC6uTajyo4AwztggzyEqQS5Oki63HUeX7MRu1i+dnr+eP21iU7YlDZiVk3UuSCbG17foxHpqB2G1tf8AT/uvGkS270SDZbKw5p11o0SKUA3HdAUoOrH2geY39gapzfLXmaEnGrUim727vDNbhVu9t1DNz2aC9DCY8tBJPYy4TuWSRExFFj+a3Lbw35M2mdgPAYzTAiA3oBu4LI6D67VYHhahuLIzUN9WVHHSpmnouq7hyQAGWrNKoHK7Ue01ahKDlgJoSJmnouBuJNgOIAD7K6eXiUKgs6MFC3qzNNMtRPyXmYNR2AHKnbxVyY34d1UD6mWmmW0kNFRvwix2Vemlie8dqYlzSltIDf1qL/xKP74f8OBiR0Zn8hH/AFr/AODAwwagFAUlFmbuwAk0oALBCwN/Ni2DDdqJG4GAYWYDKMx4w75l21EXQYV7TkkOBQA1jYFLC7ArOGJIrLgnvUDarq9mRCAzNvsoO+g4ASQrwi1ZsHWZACBR24gHk47gQ+Gq30XhApiZTrGmNstdgkaSw8VmvohVKfrLZFx1hAlNetohLsNHBOzFRZEZFEiQG3bntY3ADBTDiENEukwd2RL2YrR4Zs1pTZgx2LFd6L2kZgAHOrbRsANAFMVOwejylY0CDRCADYrRAqPyloq5M6ZbWYmSRgDzMbjiivCCO6F6hBXI3mEaqWfvbaG3r+EXav0Y035TYCmUIXS4mcyMo6sqNYShvGdQA99ncscZrDGQzUvsnYg7/OgX/wBWLxKpb0Ln0Z2MqdgGOqvCLNtXXSOmNijXQwRATC5GsCyVLbhR/KbFj0u/bsY96HZsJnUZgq6UZiW8Kc7Zh9Uc/eaHXF8zqZkwsZJv3L7OSyZdStmpwx9nTYiDE7Ku/IAEbB3HYlWGTNRrI+VR45nVC65UNTWK7jGiFRbBC0SLGwCjFa7QZmZYc9+ETko8HZmVY9zSDvmJb7y2wJL7dwEXuMd/RaN1VTkMsvZ+SDqZMzmhc+aXVuFDHUNRoAk+13a5Yp3pH6ZxwPJkuy4jAGlK5jMMbnlYMQwDHdVu97vyC9axx51CtWD0nlysZvtjOCbR9H2dk9oo63UOFO5FDdio51saxTp/SBcvnUzeXyywwTR7wKaRkDFCAapWOgPYGzUd7N0vMSF5XIBNsTt5Xth3Nm34KwNpKpIzrt3k1ABlu9lNAkeajlitdlt6G7Fz8c0SywvrRuTdfeGHsuORH7CMSbbju1fkTQP92PPHoj6Vy5GW178TmpI7oNXUfVcdG+w7Y2F/TDLmBZ43Yw9WC3oY+zJvcbD37G9icRVz5J3LuzKOJp1+ag0dut87Nn9GIb0t9IlycBmNFz3YUPtP5kfVXmfsHXDSP0rgETTuzpANgxVQHb6sYu3f4Ch1IxjvpN2/L2hmdVc+7FEpsIos18eZZj1snbk5yVmj/sf0qzGRl9ZQxSvmL4glXXqVjqNkEFWJ3O/lY22uno92plM5KHyEg7K7QP4u7y2Z9xWgpJ+AYbmm54zCPLRNIIw1gbcTlbGrYfmDer6C+uOGYy+gEMakDlSvlpHP7/1HFZY+UytqiiabNaXVuye1qJEke+XzYXnY8Mg60dx5mqDyTtySByvaUbZCZthncuNeWmJoW6kEA8vENQA5rjPvRr5R2CDLdooc3lrGlifn4SOTI9gkjajYYdG6YvYzeZZZJ+zZYu1Mi/0uTlA4kdjvBQRYvc6CNvZU4ng0nLmZcugfQGy7gcSfLEyRsleMBbeNjyJ7w02deoLjrnXCkCEh4HAMujdWGkFQunY92iQOaaR1GKr6PpDI7N2Jm2yGaBJk7PzN8JiOYCNZX4rZArZcTeUz0ikxZjKnIzSnTQpsvKxNloHFqkjb/NtVkg7mw0XE9sn9ISpzM2lgV1tRBFEauf8AnzxFsN+dbt/b/wA/fiS9IYwmanQL4XYVz5MfPc/txGzkAmxdauvvH/bDhNt9BcwZsvl4JvoQO4SPG2/dYcjp30k+L4qC07k31yCKVry4JEDHk58mJ8QA2QnZhd2dJNb9DZ1zGTjyZAAUMXa/EocmgRybkW6gaSPECtjDesfgcmkootnsDijYgDT1GxeqG61sSFzUPJMNYEzXlxfq7ty5b6ifdYRj7IIO57ysiwDj1ixBRGXL7BRRvXfIkeEn2RpNG9SReZb1SUgqh3blxtO4AIqih0ltPNgKqioUg9ab1acgrHuG5GYqRvtQBjNXp9qiNNVgBt6tlPyU39TLg8O/V5v9vb74P/jwMGjclbWDxy1oPwcgAOwsBWAO3EJ0hgdq02FDMMDXIQDsM6De3hAoWRY3iIoKK5lb72qgJRKpaRwpgFwsBeu+6sgX2uJegr5MR7eAZnIE4AGbvSY7sAAAsp5Wighlba2YHbiacBFugajCppRpnTq9G+GerOptmPXURvr2L1lVPrYa8sRYI35iuOP4/gAHTve02CYgU0VsjD8J8yD57XxeevqFvkQmF61Ry9j1Wyb9kPyMlV9GdwOmqzuCDgCo/KHlnjyrC1XiMSpvaHSklRg34E1XY2BLchpGM2jsNITIPCe9ewHFG1/DbGifKFCyZVhJGShPze+8Ueh/mieStvqJ+A34YJyXtXOgFlj2vUG6mxIT9lkX8CMXiVX/ANCn0oWycK53Ns1KDYjj078SVmqkWwFX2mDkE0pD/tTthMgzZrP5pc92iUKpApIggBINFR01BTvudIIG2oZb2b2/mYI5EimkRJQBIEbTdbiiPCdzuOYJBxHZODUSC6puGXiGg3XnW/MH33i5OSaJku2cxm8wmYz8paLLEZmQckj03wo0Uba3agBuxF7msUc6nYzSbF3Y/Fmtmr3AE4nM5GxhBSWLMRx27xwuRoPIySIVDydAZNwBt3RtiHLgjiSPvVKi9B+pRtjfHXu2zu9ORUBiF7gPmRqI956fD9BwvTFXeLH+KKH3tufuGFx5qEMpbLBh5GSQf2Sp/Th12kMpImqAPA45xsxdGHmjnvKw+qxN9CDsZtk61fz7HI4qkB89/NiP+msP+wc2uVm4qGTiBDw0LmNXbatbR/SR8yUBGo0CavHH0kySRvG0a6RLBHKU/Js1hlHkLXWB0V192IviUKO48v2jyOD+pOrIPbe5XbtrP5nMS682zFuQBFKo+qoHdVfcuDn7czLoYzM5TTpq/Z2GnbmOlYk+wVDRskjFbUspCnWFF6nTcrMFAJaMgNpDFTYwUPZMsLcWfhiIJIY2RkKzuUZYuGI9375U7gaQCTXLE3XjZ8+ULkI9TkdCGv4aTiX9Iowwy2aItcxF85/KRnhS/aaV/wCfjplPRvMJDPMyaCgVdDkLJUnIhDvvsB8fccSOZ7LkTIZrLTLU2Tnimo9EnTQwHusIftw+pIXmqVPCUfSeh5+fkftFYsHojkM8S+ZyDkSQqS4japNNX4K+cU77bglDtdXz4cckULMBq70Vk6RqSmUFugKMo1dCpvayHcssECQGISQyGK+PG7CRZA7LIhIYChQGmhzU3ubVxng5Vt7L9Jsp2sVi7TyYacA6MzlmVXOkWLAa78gNQJ5AYZekPpG2Wj4WT7VbOwzh0aHMRB2iFVZLgEG6pSoHM0axn3acgZhK8jOzksSECljZBJI2u+Z5nmeeGkT+JhfXnzwssdHLtMEyFeKx8bEKXJLOQLJ82qxqY9W6m6VKzW2nnv5c62/ThPasw4zKnghThJ79J0s3xZ2d/wCdjiJAym2o0bNfm8/24mhtXoYUkyEUURK5jUzBgN4xrepBexHNR0J1A2A+LAIw0a5WL5udKJZecYFgSKTz1EMBd769V0wNc9CItGSSWIj1gO6gXzOonhtW4TTTEdPEBdYsnsLLEbzesijz17a1cD8VWnle2gizpvG9tHVhxkXLRgxzR0XZSbjG+l1J3JfcD3awd9iJE9YVctGvCkhrWU24Wx06Dz74v4LqBonCWHcV4GvNljs/PVtrEgX8XWjltXD0+zg2FojZYn1q2B1872MnF0+zyO2x+bK7UQAj9zpP9jyn9F/8OBjlxpPq57+th/xYGAtnLfPDUWVDlbIO+lybBfzaOQAqBv1O5CkGcwxAzapUxPD4B50LPDNbXHu+re+9RoqcG7cYa1CocrYYX3GZd2BP1NgVPRqahpopkzQFZ8KdLUnCIolemx8LrWp/JVo/Rg4KCy4jIaNyUlGuZhzQMfpAfZL0QQPCFsVoNgRqrcCl9VvSBQ0Bx+L/AJJenTV3dqAJm4W0hgfWLZmr6NmoFwCKCt4VU+0F521IEKgnJEXBW1k8gNXALfminLXekgbmzgCl/KTnjHlgHZqLVlmO9qVfvOOr+E96zoAPMuMYrPqLHVu17/HF+9OO32zLqTJxsi1xI4TvLIpb5wi7EtaWrYPGaAG+mlZ+Jk0q5BYciPq7VdgH4XuPdyxrhj+3abeTaVKBo3WJHsjtMQpplFq6eJCrFNyRqRwUk6nSaIs0QSRhgW2J8zhuAgIL6tJ8QWgTseROw+NH4HFS6GlkMyBeLGVgzUMoUmOwkisrESKoB07CmUDSQ425g8IPUV2kGZk96GOID4A6yftI+AxFQOZHuguohVG9AABQLO+wA3w9lgg0almcsDujRadQ80cO33Mq+fuwc9l9D/tDseNohPlHeSPUqOjqBNEzeEMFJDBqOll5kEbHbEZmcu0bskilHQlWVhRBGxBxo3oF2xlXjjy6ZZUnjeNtZK6p9EgkUMQqhjYoDxbCr3GHHpnn8svrkscWXlzOYXQ7cSN+AOGIyVpyEalvbck+QwWb6PpReyezmzUcqx286kOqXbSrRVwt7s47hrmQGresR+eyEkYqWN42PhV1Ksd9zpYA17/M4bxuRuCQR1Bo/oxJ9l5OSSVO60k0jARId2kboTfJRzJO218hisZ7k26TGTy76DHHtKpEuVI3JkiCrIgHUOLGn2mVR1xw7BGRmzccfq80bSNpeMT6I1NE0pCcUAsK0k92+bVjl6WaFm9XifWuVhEbSDk8vF4krg/yjMB/EGOnornpZ81CMzJxouJpPrFyrbI4Ud+zZ8h5YeXN3BOJqtEz/ZmTEmqfIJxSNjLmWkYgDossqlqA6DphHa+Rj0yBY4kabJyACK6MYUzRsQJHXxIaIom254npocyypKmrSwjdND0yFYjRIO+lmchgATpA2N7I7WieIBXJIWEIdLDTWnNJHq1d6yr9OqHc1g44OsOyXey86k+BopAPcWMT/fxE/o4jcy50XfuI/O5X8SAN+un3DD+CgM4P4Bv+HMQkfqwykrvg8t/1/wCT9mJ+hGoI0sC4oLstWSa5ixQ9+9+7BZXwnHMx25s6a3YmzV0OQ+OJbLQ5aOJrZpZCe7paowPMjTZP84D3HC1ae9GhkJLE8zZ+27/vx3yMWtq2qjZPICt8PH7HLoJoZIWBALoZUjeN67wKystrdkFSdiMKgypGSmkXf56NGI6KQ5/SyqL/ADq64eM+ZW/JrvoDGY8mueB1FSy6frJrJ0j84sbXrqIHInFp1FVOfAtmFcMV3lsgRAEj53Ve5rvkgkCwMy+TP0jji9Wy8h1IOMzpvs2osrjox0Fxp51Ga3IDacO7Ic2FJyw3r4imnUfChXMrZG5o4ZTVaQokxr68tPI9Axr7a2aiW676nVuaptV6QTRuTEozqVJJLQaNfxg30xrdUyd4gkD29VWxBA6HOc0/g250n2RXenA6WAO7z0i9mJUmvzLtnStZc2Sp5xqd2mA6attS89IB8VhkHD/SR/r5f+rzH+HAxJ/u3l/ycv8AVNgYPsDF6cK8KaUhFTJsNWg7pttcRsjoSNPIGjE6qwze5y7kKqjoWoK4B6yHSCOgK3VyYTJpoNCDwAB6wPPT7judG2u+YABumGFkqr63BOVYkRrV0zijt/C3SjpqI24lBgSx8K4mCn1gHh3uqUN18zGgNrVXv4SQTxmyiuj5CTUbQ/OA1Jpa6Nj8cWNt0o2dmAx2SMrqilGp5B8ydXILyUvzHCJst7R3Fk0ElGYHL66zK9/i1vTWBKBfOSimn2aYDZBaDCvSHsWbITNCxVlY2sgvRJoYi+6eaNzU3pP2E16bKOCt94vprTZJ1KjChzJIddvfWNv9OZoJcsIZkWMRyaJHJ+gcKSuj6ygUzHbUrAcydOOZuabLy6W2lhLKPzTQW1O10B3W8tJHTG0ytnKdSUntjsqSElZdKtqNKHViAPMKTpI2Gk0fdiOVo+8GLhgtoUAI1eTA9COo5e/ByZgsbO5/zy8hhxl+zdQ1ndetfs+H+eWC2bElI7Py9RtI10mlR75HvSL8gqu380DrgmGJDMyD1GAKeeYlL/FYsuq/oLH7Tjn2bkJJ5FiiXU7chyHmST0AG5PTBewmPR3uZPOSp9IsRArmBJJDE7DqKR3F/nHDRAFyavQPzuijyBpmsjqdIFA+Z8sKyWejysjpr48LqY5SoIVlYU2gncjfZiBuAQNhZZOodcciHMZWWjqjOlgVvRImx0OoZgVIKkMw32ONpbrePy1/ZnZN8pTsfsTJyQGSXPtl5kkOpFy7SllIXQyiMg1z35A3ywmbt+DLK6dnCQySKVkzk1CUqeaxKv0IP1r1H7AcR0ghqosxmWHII2WQMB5FhOdvgPsw0XIhRqmOlei+232dB7/1Yn2XL4f89H7tdm0MZEZNbyMFUDyXc/ZdDFq7H7F7RyhQpkZJC2iUFkPDQrelte3DYb7llNHyO9dy3aLiUSKK0ilogaBtRBOwN4X2hn2nIE2YnlsizLIWA35940K+AxV1qe3+xTflfc36diBQH0zZggh0y+YmGXjBPe72tlaQ8u4NKVsbxCdvduPx4ItIXQEkcLZLPNHrFuxLOI0l0Asfr1QIAiY4cvFDIokWTMS91a8ECXqILNQMj0FJGygnfc0WdzEbTcXWGKrGK3tjFDHGK/NJUkk1iMcbvlVy4Q00lNmPzlYf/wBit+zB5+EFTvTBkFeauNV/YSfvxzSItxP4oBPvZlAwvtHMo+q0Ia9IIO2wIXb7rxc17bb+dpu96JzWUky0pAEbsRYKlJVAYWO6Lph76IPTDJZXLsWG5PeAAH6AABh/6M5N3dwu5FWOZPOyBzNc/wDvWH3pH2M+XejvrAbUKIYEWrAjoR+lT0q8t7WiZY6dgOjGvh0P3b4s/o32NmJYJCXWDJmuLPN3YtmUgC95G1KKVd7AG147eiEWS0vms+dYi0Rx5dBvOwBrVytVGkHkKrUejI9JPSKbOOrS0ka/RQpskQK8gBVmjV18ABthbNefQnL5VGU5eJjESUlzUygO9gUqqbEMTXufF4Q3XTenIWTgkn1MONR6I/5O/wAkDV+R7vh1BaX8l3aGvKnKBaaWQ05ogLoTUN/brwjrufZIxdk+a09nCtLDuOeYj3tWvnIaIUnxAMdypvK9qgbLJwyT6mr8+iyA+An8kp/ovtsooBKWUIxJyavS+QkB8JP5JW5eT7bAClLaFezjQQilf+C37h/hDRAPVQxvUu5iwR2cxGgrQfzjo1F/KEAi+ZQE8xeEDr9xMj9SD7kweGX+guW83/pHAwaBDKqkCI3l308ejY1Nuu/MhrBfzsE+NiFKqatMn7173BPS6Orlv58Oumoi+6cBohGfVxvDL9IeekvZKFv4Tck9LYbakwpEDMYJHqKO2jkutRTmxJ2uIit7BO55VhghENMs98fbg8rr2AK2BH4ytr1X3NOCIcrSkDOAk6jyuhqc7bxkaQo39jqDSkcyKXk7k0QHDWjyOy0p3PG2sHlsviQnALNXrCqDmr0tH56QToO9aIwSwOwJLEfSbgUr5SFiOVBVXJW1kT6pAc6Xbm0hOtr35k+0Lz58pHnLDOsEyAKHkNRygNoQOwHzbjZQxsFQoNVZ0b5RIU9XRoXPFfUxB5s2lhrfalcmxRrZaqk2ziEOGk373d8vDxeX9Hb/AL4rHoqjk7ImyuY4ckW7oy70ylHQqzRuhKtSk7qTvtz2xNrkgO6v0YA4hHIbWK9xFWfIg+Zw39H5JuOkTSMUrUyX3A1EGTTdbAnlVgfaLzN2DwAaY8IgszV3kBvc+9zdeRv4YWVOMhgVmXQAaNEbGtQFfqJH3YsHYebC5bOEfSnLhAfNWljV/t4ZcH3Ya9p+kUsi6IgMvDyEcWxI6a38Uh+J0+QGG0Et77Bqo3sHB52eh9/Lrsee8s8M7sznG3+f88rwUM7JurFfgef9+JOTswvHxIbLxD56Ku+oH41RzaM7avqHn3SDiN4epbXccyOo/vHv+/3zNzpVPf3VmIriH9A/UMNdDuTQZj1O5+845LiQ7OzxjBCuY2u1kUWVNUa6qa5MNxvXPFTK5391TqTqCyirHInGV9FqXQp4wDZAvkSLF1YvEp6YZzLnTHlsguUXZjqZnmaxsCX+jXrp5nunCY/SHPAEJn52U7WZZGI5ctdkHfbT+zDAZFmJaRid+8d2YknqeZYnpuxJ6XeH7LlxIPdJzTLLR3ZOyjmf2D3n9HPBM1teH/abAfNgAaeYBvSeq2Ni31jyvYcrLA88RlqcRU35dEbTDM38LCPu4rH+yMNM7H3pB77HvB3B+6sOMw1RFfOUH40rD+/D5cvljHKwmYvpXhxlaZTZLBjyYVQBHO7pa3rXEifO0r8k2ajjzTPKO7oFnmRvpuuosqPcWHvIsfp56MySaZAyoGY+Nqji1G62BoFq3A8RY8m7tL+T+ZY8/DrA0lirXyplNfprG0SIrMElaoCD6uX5bDvBr5beEn2bXYkg4XirjGc/l1iZYFYPw7ZpACNbuFsANvpAVALAJIY0LrHBx4a32Wz57bnEl6TZPh5lrUhSVKA86Nab226c+XXEatHT0ACV8N6H24qCtR+TKWH1KWN11TPIuhVsMzaI60t00N3iRuux8rusQ0xvl8wDJmnIIPh4x20upUdwJQut0oc7W6X8k+SiOUmlaXTJCwKvdlO4O9p6660ke0BWLtA4lV58wTDmIwKFEmAHw6R7YkPOvF4N9NYi9nCkGmNsrKvEzTmw3LjHapQR4QlC68GlQOaWFGmM5SQF8yxsMduKdvn7WtOigSBWkhQOaWcREiSTZgmLMx1sNzD9QIPbD9avUSV9mgIyHSSbMExZqMrsNzF0RUHtq9kfnklelADl/o/2j/4rJ/UQ/wCHAx0/dPtX/YYf67/tgYPuRPA4f4HdiUag+2pVPMbbCQkd07UFsXwzhSwmU+q2AYSCGA2cgUgA+oBYZRW503VkpMLBTlWYmZu+stbgbDiUfaFBApvoD3ScAwmUCBVAlhJD7nexfDvmVcEMzG+YJGo7MDSXjjj2EMANAnmK77FvJxujD2abk9YHFoHPBSTQUw9dINCMDpID4vM902EWjeUS1OgpYvGDsX0E6iRy+bYHSN7IauSnCWnVSc6b4Bruj2bGlXA563sA+QKcrkJQUz5TsqFywbiAiZmlbSdywWmZV+puB7qvcuTjM4NNyGzzTeuvGv8AtVjT/lGybx5fWVVlkcnQN9FBqjXzQW2+25ahVAZnCSDISl7x2K6cQ7/Z4r92KhVJegUyJm4CF1AClvrYAW9thdb/ALdsab6SN6tksyo74kgmMZ5AHhnUa+qBsg8gB0JxmfoGyeuRcVKBBBUDna1oA+O3Tn8caZ6SLoyWaimOoyRsEYb2R4RZ6RXz2s97m1YVm7o/DApBtjoh5fDBScjg15DFh1izTxsrxyFWQ2psqVP5rA7feMOM7mZJe+0QD3ZkSMKW954elCfztN+ZOGBj1GgQPiQP14cS9nTRHS0bqxAIrfUDyKslhgfMEjFT6kJHJ5oGP8Ug/wDARf247DLtzMIUebllH/EwwWT40h0JxWblpXUT9wx3zHZjRtU9q31BTSE+RAvSfcd/djSc/kRSoKphqFc20DSgH5zbM3wHPzxIdsZj1cBPDmK2UUPVlI61sJ2B5D6NT9c2riQ+pKCwAzI3SMURlSeTvfjzNbhTtGDqPe0qK12ll2RwHPeZVcjexxFDi73sqwJvz88Gfqce2DHHndcEG2OzQ1pHtNuB7jsPtP6q88OlyeqfhAdQv2AC/wBv2nHVjWZlfpGWrysHQn6aP2YU9P5/PX8dj3/L8+Rx2f2UJzNGCPm45NJPVkVDe/mdX9LERm50eUFLrhxjcVuqhTXuNX8SccZ5mUUrEaiwPvBVQQfiMc4PH9mDPKXo8Zo67NAGYjBFhpEBHnbAH/Pux6CysZzQGUlIKIL1DYy1WwrkUNaq60dtxjAMnAXmiAJHzid4c1tgAR7wSMegsunFhTJxjhTIAxdbHCG4EinrrGoAdO8DdU2GS4yr5Qy/rhDaWKhV1jYPp2JrkGHI1sSDVchWJL2sdF2HxNYuPynCs1HGUEbJEqsB4dror+aR9o5dMVADcdTt+s4c6KtJ+Sbsx5Ud0oGIq6Bh3XJHhc+VKCBWxIbcqMaDCTndOaiAXhbRq1d9ttYkIvu9FI/ji+7jOPkvjneOYIHMYKcdFNa4wW7q9dZ+4rqX2gV0bOgStryoLxaV9YVdhKld1FH5QDmNu73D4gVm9mVFecK5uKkMViNWrvH2+JV0vRa/ji7GDhvOac5HSGKxErVufb4hF0DyWuQ7++oAFn1Ez8TLDXFQ9YVdhMoApFv8YBz5WvcPO1Gf+ebiZYa4qHrCjYTDogB9sDc3VjuHnagN/wDT+L8jJ/Sj/wAeBiY/0kyn5Q/1cn+HAwBFhX06CR63qDBt9IoVrrnwtPdC+ZrxAsA66gohDCRARNvTaSSShI5ysdTWPziCA6khpGKiUC81qrRd7CiyEmu4g7wbayQ34yiUkmjS8THU4ud+oU7cU34XJBAFUAOVQ0AFOVLCSKuAK4teFitAEDloQUG6bLeyMCFZFcyttlSSVvcKSCGY+59wo95/KKoN0CPwox8w1CQdA53EXnTXbe81uZe6SIrMYXN5ayUJ2DUN7PlHR08roN+L1ECj/KQkq5dA2pV1nhEk0ifUYjbWNrJ9wBOljjN4yben37hu/wCEYkfdYxo3ykZpuAiSFtCseGDQLoaqQj6xsbdPJdVYzaNl79g6SY6368RqPwv9GKhVM/J/GhzcfEfbT3mG/sjdTz1E8q3usaJ6aOR2fmRPQkRFEdnkNQCqtHYn2q6gruqgnPPk7ywfNxAMEFEgtR0UoNnffGn+kES5jJTmQFGjhcKD7IK73e5ZzpazRChDsScLyfhgmd8b/wAZv1nErFlnMcehYiukE62iXezqJMpHLz5csQjyaiT5kn798THZvCeIJJrpNbFUYKx5bhmVgPKq646MOblpnl1NlzdlFtjnclfRDKwA9wbh8Jfsavfh1F2PnzBwmhMkQbVG4kjZYyebJIrldLDmLomm5i8IyceWllSFMnL3iKufvNXMySGLTHGostoQGrOrYYXlI4AzerQxUgJ9an1HYGjLpJKRR3soCs5NAEnEat7XuR2izWfpIPXJppH2SCGdnv8AlJEbToG+wZhQNlQCcd4FTKRmZHWSbdROtaEat48rtTuL72YrSgoICSCeOTlEkq5WElVnPzsj0JJVALM8teCJVUsIFO4HeJwiP8MzIatGWTUqLy4MaRSSpY82COxPVg/SsFmuCnKG7UFMUPMDc+87nn7zz5ncnc4HpDnhPO0w21rGSPqsI0Rh7xamj5Ee8YLtb6Vj0amHvBF/5+GI8YPU+OjH4YtHojmmfOZdSF70iBmC95gCNifsGGnZeX1ZPNSt4gYh9rSL+zViNyc7RuroaZSCD5EYm+ze0llGZgk4cPrADB9wglRw41dEVhqXYUpYdMV77ZzU+3V4ivzpcTmt1kj+5llB/Sq/ow3h8Y9+334elxE7xzC0kTS3DdHK0wZWBVipII5XuCw2sHB9nxxjMLUhKLbFmTTyFjuhm611xOM91kVbqbWDsrsxhpqgFkW3JriTGjHGo5uFNM4HJbNg0DsmVAWBGiP4bqIGrnqoag4HOKtPurRVHTWMr22oeGOKLWFlUmRwGmf5zWQl7RAn2Vq/aJxtWS7kI7RNNIVClBVtGCQsS3+MDE1dd8sDVmp9a7y468DCanLMPlPCiePxF+HcobxcTUdV19lVtWmtqxTB7tv+x3/bi9/KmpaaCc0XliB25KAzAJvv3et73q5csUWc8tXKv0bYmdHWhfJR2lLCJwm4bRrYqTwl79y7bEJyK9dQPJTjSswPVKTLNaSAtJ7XCs97Me+yTa+0x1dHvOfkd7WWBp10ljJw0TkAZC0mlSemqzvy7p916RlUOQGl/nOMwCEbVI11CL8MXPR0UAg9LVAs1+CELlj3JAWk9vhA7tmPfZ5r7TEt0ezzP4LS5Y2kg1Sc34QPPMdbvqD4j3uj2qC8j3XAcTMAhG3zp5Rb+GPnp6KAQelnAPUdnGsTMAhG3zjcogD4Y+ejou4PmQy/UMr/ALU//mm/xYGOf7hzfksl/VN/fgYZG8kpWs3WqVqQx+4XSgAX82Qxc7k1Jt3UAPUYWBRgxnJZmrwMaBkrlpbZVF8yvMM7AzMEPrZHcfSugezq06K9793X0Hzd7RsSSrwSQyq/rGoKp3UEA6kN78NBqI/+oKBZQUYLCqfgi/RMu56qDbGPV0kO7Xz0WeagkvVxLeTY9xCKcADWVoLW1UhoMBsWpdgxXB8IqDlC7F2GsS+2FLfS/wArqpR79JqrAKSAyL6qNKyREBiLrlYQb+CRbLbkhSw8VNhBRflO7Rd4IhQ7jsOXjsAmQEnwN7PmL3OM0ilbvmhfcse7U2NM+VbNLLFD3dJRnRm9rWCmpNtiFPdsGrO22MwhUUw1dVo+e7e/FQqsHoBlXfORgKNR3q6BIANHyH+dxYN9+UfM8Ts6WeNyNIVD/ChpBGzN8CWVR75OYKkUL0CRvWowuoijemyWWhen3+fUi63o4vvylZtkybSwmMrrjEtgMsjWK0DlpAAB8+5RBQgryPDETvvhzksyyAlTRO19QOtfoxIdpNHLEk6RiJtRSRFJK6qDBlskgML2JJBVtyKwz7NjXSzsCQhB0+dmtz5csb4433ftv3RbxzDjiS96NppStAyJxGCb8lIumJ5eQ571gcUsAicrBUAXue6raRuzHwxr0X3sSeGa503vkl95O4X7iB8WOOeXikZQ4Na5SoIsEMqqTVcgA6/fjTLi6/Pz/qZymc1pg4wQgvFkCjEEH52WcJJ3hsxVZmQkdVPTEtmZxlnzxiAYQtlFVTuHjWOSBr8w6vRP8JioTAjilR82CsJ92+tPvMRP2HEh2XQy+YdjT6UCGwQyDUskTC9gQYyvIgxqRVYy9tuWo03NbqOz5UHSurukjvEGvcK579evlhtEMOIMrLO5EUTysTZEaMxF77hQaHvOJZPRWdR86+WgPlNmoEb+jrv9GJy5onEQuAvPE8nolmGB4JgzNcxl8xFKw/mK2o/YMQs0LI2l1ZWB3DAgj7DvhaPZjmvEMPOyljMy8YtwgCX00GIUatKk7AtWkHpqvDPOeIYe9ilBmYTKoZBIpZTyYKdWk+41R9xwQqtSZx9eXZ8pl8rA0iOmmJeKVDCiGcmZ1838J+4Y2Ls9PDm9P4Mu+n7KOYr4bV9QaufdODR52SWZcxM5aSSZQ5vmDRYfxapQvIDbpjeMm1lYNR9UsBz0WQ8ob6Ixr4MQntaQs50crPvlaGqeKZRoSQWn525+crpq515UTuTWfSmqPPY/s2xovywALLEibwoSB5I12yKeqjy9knSOVLnMtbaedH77/wDxhQNG+Rp8vxM0J9FGGu91Wzrr7KNDfb3Y0vI+169yMbcLifkeof8AhtNF/MAVybGW/I72as88ySMwCoHXTWzKw0N8VJsDldXeNSyzHOkxynTwGsFNuI6khZku6QEGgbGoMDYUFgDydWwzvIxtwuJy4XNtf8LVFvcBXJ8DIiyy529JRuDxORirva7/AB1eK/ZArcPg4rzpMUp08BgdSbcRwTolS7pAQdjduGG4S3JLzpaGUhRAwJZNuI4J0SJd0ikHbfvqymwp1ANNUP5XtH7p/wDDg8S3Az3+0Qf1Df8Ay4GAI0MqtxXH4O1hFIvSWvUCPOSzpG57xXYyVhKDSGEwJLgcHvd6gQUUN9eM0Wbe9mJIU0pAjNpc/g4BMRO1gXqa/OP2Dt3RqFlQQmMlgzTEq8YHC7u4DbIdHUynusu31OtlGBDhCmpfW7tWI7t1WsrzMJWl0/zb1U2CeyqrDqE63xBY1hb7wJ5GVmsq2wvveGwTLvp42m8zq0CLVsSN+Dq6BR3w/wDP5EjCZJSirNG2uR93Ok8hsZinMGPw6OdUnOqAofytSw8PL6B7m02FB+b0CjuGAqxzqg3TGZRyLRNbHTW/LxY0z5WcuqLlxE27a3ZbBosY9T6uvEFsfrEEjmcZqmum+ta3y9/7axUKrH6AZopm4yraQBzoHQCBZ/zYHM7A4t/ytDh5NYkXutKmoX9CQHbQb8RY23mDqJ2ZcVT5PMyyZyIhVLd4C+VkDxe7nt12HMjFg+VyMRZbLwgkhpOIpNXpCOO/XJrbb80V7BwvJsrLGqva7I94uv1n78TmWyYGXjMhYB2XhryDBdTzSH6wA0ICOpb6pxE5bLFrshVHiY8h5fE+7E76Ljj52BWYuiBUF+zGG3UeQpmPxY46PTlnN6v/AIyysvBv2lkvptW2gEyHn37ChNv4Z9P8WE+WE+jjLLG2VNh+IZYSouzw9MiHe+8qqQVsgpsDvjv6QTn1SGxT5p2nk+C2EB/nyZg/YMQeXUppcNoexJE3I912XY8gwZLHwwsr+/8APzs58Ka7KzgcT5aZwyyr3JAASrIdSN3fEAeYG+lnrpiBjTuk1uHVfOzTbbc+Q+/Eh6QzpJIJ414ZlGtkGwV9tRXyUtZGHeYgePLRTO7F5Q7KSfAilUFfnOxO/QRnz2u6y+LtPXRtmIMwYNU0hSEHSEJoM1XpWJe7dEE7CrFncWXZ/YjPGZdUcMIbTxJm0qWq9KhQzu1b0qmutYdelaaY8gq+D1MEeWsyy8Y/HUN/gMOs8AUyElCTLwRIJY7GzcVpJAVJ/Ghk368vZxlZ8ouU0l9HZ2VZIIMzNHzEoy0gQ+RTYkj8418BjtF265+ZzqGdV2t/p4/g7bsB9R79xXniPz3abTSNJP8APMxJLOW69AoalHko2HLAhngsaoSP4rEg/EWDXwOHhPMyk/n/AEWV+hr29lEXS8T60J+0e4g7j4H9IIOGNjazQvc+Q6/oxO9sZLKvHxMs7hx44X3odGRqBq6GlgT3h3jiAcbYM5zsY9LJluyiYpFJp4J1Vx7nbhah50+j7GvG49mTFII8gAC0ynhu240e2XvnIN6+td709YeuZLrBMnOXRDMLr5yFo9JvoXRYmvzD+WNq7JdUyxScF8y+nSV2Mp/FmI+wEPMexRJsGzlneYvGKf8AK9CYVysB3EerQ92WXbxfng3ZPi589QGaTNfu5/rP+fsxonysRuscIn3zGpzK/syCl0FPJQLGnmpBu71Nmrt+39uCdCrv8leUllzMiQvofhE69RFKGTUpA3Osd3zXVqHeUY2DMuMyqRZYcGWIaX9ngLQDQnT9cAAaeQqQckvF/kvz0secYwLrkMTBUrZ+8pIJ20gC2uxuoHWsbCXESJLliZZpb1A7Gf65cbaCm/OtNaNrAxNvJw5zjccJHlhwpYxT+zwVqjEdP16AFcgBIOS2WbfjKiZUcGeMUenAXkyNX1qpQPIOL0jHGaTgok2WJmll2IOxn8y31DHvzrSBo2sUiaYRKs8BM0shpl8JzB8qPgKUavwhSpxOxpz9Vj/8Lf8ArV/x4GEfu7J/tMf/AJPM/wCLB4N0aPFXikwlgFiYMHAFO4JCvXLSpGllGxfbYDdCScYcYgKIQ2lSduXftjvTrRQ89OljzoG0Zl+YVVDQmmG4Umr4Qr8U60xu6BUbkGhxBMRMgOiPZh7cmhjqJA2LQtdDe2DV7JNATT7euMDWkLoCjWEvugDrKG8a7cyvsiz4hhPHOlmmcCge6Hru0fyNblvPv13iABMur1q6g2IqyF1Daav4Qd01ZCkHYs+CjXhlnljJje1SLY6bO8HlbHvfVu1vSq2BnPyr5HhJlhr7rtI4J2bUWhtSvsqCAFF91SF9nfOI1GmtdcqPnsff9v2Y0L5WoWQZbi98sXIeyQy6oQgBO54fLfxbMd3IGchl07jY1Qvl3WP6rxUKrh8njIM2gZC+zChzY0Ko9K530q+mJb5XndVyyOdTM0jl62koIFYe6iRX5pPt2Yn5PVj9aQu5UAMbG5U7aaAG9mtut11rDz5XZ2aXL8TuuqSXGDYj7y0oo1Rq9XW69kALyPCrQZUPDJoItU4j3d9yzVVQGmzqs8qrfaW9DY9OeRaAqECqrcwhjfv1E4j2mEGTVVHzuaVmkY+xCJCiqByt2RiSfZoDxHHT0PnZc9C7kku6WT1DyKGP3asb+7d+2v8ADPWv5Rna03EeFPycax/8byX/AMf6MPezINWvJSgMRC80DjZkfgDMaQesbqKKnqQwo3fHNdnMicZz7fBbyUiFbP3k/wBHHOHtx0ERUaZolCa/NVJKgjkSLIv6u24rBljLlb9aMbxDCeiobqAoP/HX6FA+zEvnO0ONloYwN4o2Q/Y4kH3/ADn3DriOdxIJCERDQakBC7GjQJNbNyFDblhplpNLA38feOow5lrvz/2CzaV/dFJIRFNfcNoRzUkANRogq2lSVNd5bB3IMbPLqa6rkAPIAUB92HPZ2VLLK5Fxxqpk+DOqCveCb+w4JsskcuiUOV80YKSDyNsje/asK7uO/wCTmpdOUMZZgo5kgYtGYy+SyYCyxNmsxQLR6zHHFqAIDle8z0QdK1V0Te2GWY7KQIcxlXZ1i0mSKQASIpIAcFCVliJ2LLRFiwLvHLtOeGdjMZHSRgNalNQLAAagwIq6sijuSdgaCnGP1F5rnnO3Y2KqcrloELDvwo+sVuLZ3bUt1Y8uW4GIXOxaGZfImvh0/RiUVcuirxUeZmouF2WKMiyQRu8oXvdFXrZsBXa5gWXS6Mdq1xvvsStgMKI26+eCfDfoPKN7LzLIwAIouhNixatanzsWRY3pmHXHoLsBRNlzmXk4UsAOgNygFAnWPa4gq/dprcA486MQGbQSQD3SRR91gcjj0B6OxtmokzEShkio6b/fFGwPKkNlb9vyAs45riq/KrO08EM8g0OHdeEecIpDRv2m2YnlWmrqzmLH9f7Mar8r2ZXMQx5mMVHqKBuRkIq7HRUNgXuTq6UTlF/r/Zgx6Krf8mPaq5fOmVwdCxPqrmASm4HXehX/AOMbAhOWL5uU7S7ygb8IGguiufQPXiY6hVUcd+S2VB2jEZKqmAJ5BiAB8DZoe8jGtdmn5xSf3qW/BfIEirb8078LpR96ATl2vE4Z/Vi+amoK4+cA34I6aa53trrmaI2WscS5gZs1NSqw7458Bdt9tt6GsjqFPJd+eWYGRQb9Wv8AB/Iv7/NOfD6c/wCDw3gIMiqf3sG+Z8mcHkfzAfB0J/ix3Ckh+7Z/2bMf0B/iwMN/3Ly35KL7lwMIaqUYWFWENqUESgHv6LJZLHObVqYMPzmB7wsS6SQIyvApRKRWgmgEIA/F6aV+mnQOQeg7cKnje2l70r14RsOOb2DDwFT0AHhjwbx8NvV0Hccd834C1kxazueLuwbmDqPN0B2QUtNJpoer6iVDVRfnID00eJkvYsHPIJfKHS2oTE8FVJiJvVwxyk8+KpofWClD4nICuAHJylXEoG42LhapR74Tpv4INyWAC6swSpYLwX1B67rOLqavyZ3Wr8XEo90MUGafKvPKxy/E2kHEBTYAJqipgLq3GotXJgy76LOfIXo7WbGrr7JPn51jQflbznF9VauGq8RVXmy0YiQTtsdiv5pVvaoZ2F7uz1vz5X3D7/t+zFxNXD5PcuWzURDAEayL2G3QnpYvfpd9MI+VTtPjZyOhSJCqqp8SjU5p/Jtxt5V1Jwr0AyxbMx9zUveLCrLAeQ5muenrVdcP/lB9F81PmpczBGZoSE+cUqbARULEE2RqB7wsczywvJqLmJSyre/DXSP4upmH3aiPhWJTtCdONCsBvhQohccmfR32FgHSJC1Gh+rDd+xcyisXgmVQo7zROF3Zapq0mwbG++GyL3XXk6r4eRrWpJ+z+841w1vaMk12v2gpOajvuTScaJvqO2qWPb6rxzNGfgD7NYiM3kF9XjnW1JdopUPR0VW1L+aysDXQgjlWOeiSc6URn2A7ilqo929I2qwt+RGJ/L+g2ekjPEjMfDAriSAeM0o0KSe8RpBA3IA6bO2WFq7VfLPpYE8uRHmCKP6MFJlQj05JXzXqDyPvxest8mGY0FpHhUg6dNuWLbUBSgd6wQeVG/PDr/8ATSTgW0qXySM6tYk6oDVe/fau9enfBjljZqnZd7ipS9oKYTBEsUMLMGk0GR5ZSt6QxkJIAs0ooAm98O+0MveShzDbMZpVUfWUqp29y7b+84ssXoDPFEHCZGc8kSRZg7tv3aRlUsCCCG5aTfLDft30Iz8qpK7wOAoSKOJ3FLuQscXDAAAskc9jdkVg/qzVmi9nO1a7Am0kavCdcTDzSaN1YfYab44hL2xc5vQrOQxiTh6rB4fDdHu1svsbIC7jbqOpxAZn0ezUfjy0w2JB4LkUNybAogDcnpgzs1PmMd7qPyU+iWNjuOIuq+qlgGH2qSPgTg8yo1cPYhUILEb7KWBvpXP7cPYPRbNSukZgljDmtckUiKoBGpiWUClsX5WMaB2v8mi5eIqk4eXNaYwxj2jXUpbYNYQ90F+YOlQDr2nHOQ7NshRcbb6GZl/Vk4ZYRNGhzRXmilV3Q9GPJq5L3tjV512z6C57KOFkgLhvA0XzivyFiu8Nyo3A3YDqMaj6ERS5HK5dXSnzCkKkilTG2rcyA0dFEGz1IW7ZcZZNIh/lijjWJVg+jtSyqO4hIGnT5My81HQAmr72Rk8vj+zGu/Kr2f6rk0gB1RmTUpNatW2uwPZN2K2Gy7d28gJwY9FVj+T7KrLnY4pN0cMrD6y6bK/A1v7rxsbSGZmyUh1Io77/AJVaBEYrk4BGs7bEEUW7mJehkbNnYEjbS7EhW+odDU3v01qrrVdcbS30QyyDTmFPdO50nc8c3uymyTZ7xYoTZOJy7PEeYcylsm5sBe+42LJtSivDJuNRHIEMKLLXGZi59UPRe842+b5Cq5Schty8W1gYVMw0LCorMBrXqdW5MpPVDZJPWynM1jk9CMIAfWA1jfvNIQfnL+oRdnlpBWttOIWX+4EH1F/or/hwMcODn/y0P9E/3YGDn5haBcDatmkzDn4LIetdISDy56iObyHCVj4Y9VGotIpZW21BLGotXKRGoJ/NA2RiBCAmrjKSJAViQHkB+IBGwZTbhh799MYOAhZVIdrzJIZH6MaOiQVXzarasNtg23f72rMbxFl9WU6ZEILSD2QQdDAgg6pAWDcj9Ib8JYpV4tJGgBjJWROhIotl+gKUFa9hXDHJiAZLKg4X75tgwNXe3EDXQN2rJ0sxjZSRhM7qirwSdLqDKReoR2e/v3hKDqBPiPfbcoBgNnHywZiN3yzItrpYaySC5DLzHmptSTzIYezjOO7p3Bq9qPLuH9l40f5XolSWBIiNkJZVrQpOnda2AYAHT05+1ZzssQD3dRvfa/Yv9e324qdJq4fJ8zDMRAMwB1AsDWgE876XyJ6WT0xrrRaW9WQARnZtqVWIswjyRx3vcNubrWTfJ7OwzESgLZDquoWpu71Dr1oddh1xqoj0J6qNRdksNduE1WST+WRzserENvTUqcddGtjlaJiA57gyAEXHY3Ji2sjc91bNPRGH1hjE1FYjfEAFyGyBINqpSKYciwNjSKYpFtfVlOmVdLNIvsLuEkWiDbjUD5VITe2pU6mQLDEoSSM09bKljeIEexIoG/srpOzacICgi9YoKFjELd2h3DJVa66xMCa33tjzCkJi/CdMqqFWIMI1Y7Ho6s1bKR4G+rT7hgAvM/O6VhU0oIlU0C4G7QEctQO/Oh4eTsQM0wlb5rU0QX54qN5QOVCrZk9oDn4NyCoDIU8es3R0Ih0q3dLoCdRboJF3q+W4Na3o9eu8820aqDVUTGBfGrnrA3I56Rpq8KzLB5NSMPV1IMxG6s42V1PVBXf6WAfYYMbnXLaisusg1eXGvn/Jlq3+uQ3mcIEF9JbtCSljAsg/i1ofO+8kAah9ULW6d5UZ4TNnZF0ISe4d+Ddb0OrmtWn2ip3AJwcXemBA/BQ/c8jLe6/yerwXtrsDbh4LKBXlFjVlASIQR3XIG4Pmqi9HQgNzpCQChPq7HOSjTHJsF5mDU2yUL70jeX4whdwRpPKfgpOYmFRyikXxcEE2sQrmWPKubHQNhGMFklWSQLJ3sr3uBq5SiqLEnxaRYW/Etv3qJB5ECZys5LQAEwEkjiDkZSeeoXQI8w48Y0shZRfVS0mYUaJVpB4uGu9QAe0fKvFuPZWyyijLa/WxayrSA9+l3rLj67b15uSTvRpXZ447FcwTw1FwHw6x+X22DdBXh57B1AGQHrJK5gkBBcBG2ob1OL2BNHSDYA1XYbCBGUHq4cZwFuKtJ7R03SwjqXBNebM2ocyFTlVEKyJnu80ijSbslAaWJa3LqxA7vNmBFagB0yK+uWJ2oxbwEbXsQJxq5hhYUb93WCTbUWSBzoJlbQ0JuGrq6IE4vxKwJC/mFt7YhVo1F+UmCRckVzG8+pSrbfRAGlFbWpI1VzY3sCoxjrcsbT8o2abNdntKx0iKQBUHtnS1y31QjwVsVOr2gFxdht9368XiVSnohOY87A6gEq+w3Oo6WAXbqxOke8j4Y21RUZzZaprp13869Xr3HYVvrOqu8QcX9DJgmeyzkE6ZASAN6og150N/sxt6R8ST15F1QbaVAvWoBHrFDm1GgOZQXudIE5w8XCiEObJ+c31DoFBrg15g9eZffkdOErH3PWyQHANhtgiA7xHyYEWTz1jqorHcprkGbUXADYUfjKFesV7WkbKOq97ekwXD1yeshScurAkD8YV2E4HtBOn1gNQvQl5rMP8ASQ/+H57+o/8AuwMWf17L/l4v6a/34GF9ht07a+myn8sf+XbBZz9+xf7rP/68GBgY2Q6Rfv6f4Zb/AN7CPR36ef8A3uX+wmBgYCZH6dfRZP8AiP8ArXFNi9r4/wDSMHgYuFVp+T798p/KJ/6i42WX9+j/AHhf+WlweBiKcc+zf39J8Jv7GTwXYv0+b/ip/blwMDCDp6NeLNf7436xgvQn6Jv96zP/AK8uBgYYF6IfvOL+Tb+1hl6P/wCpU/8A45P+XwMDAHbO/wCqJv8Adv8A2xhXb3+qpP5v/qLgYGAB6U/6sH8T/pbBenH7xT+I/wDys+DwMAdPTz6D/wClL/6Rwj06+jP+65j/ANrB4GAEenPhb/c5/wD28L9K+cv+5v8A2ZMDAwgq3yr/AEL/AMhF/wD6MYfJy+0fswMDF4infYP08fxP9k49A9gf6sP8m/62wMDE5niT6Mf6ui/kf78J9B/9V5b/AHZP7ODwMZZKeWcDAwMbIf/Z" },
    { name: "England Jersey", price: "₹ 140.00", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg6jSGQDQcAc8MTH3ps4fAhuttYQMaILpvQd5eo3oajPOZU1922oKEpHk8pGiYJ1yaMj22bPWD7Tx7_b9q9y_xjTJRrdrttMJmdEUvHxvmicOp25gSx88fg5zp_ku1aP7aGML63umpoOum8i6aF3mZFbe6Awr9kNoclSlPQMCdKbFwK-AVOI4Wg22C76_GK/s870/england%202026%20kits%20%285%29.jpg" },
    { name: "Saudi Jersey", price: "₹ 399", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiRY62r9CzDCsxCoI_WMx2wdasFojd5E1yJh0gtzklCkElpT4MAdkBJMTBg68vrqCkCfKeFNyrmtjKTuTAA0lQad6pIS1QeBEzx8yJcsNz2W9yLlcpk_YMfpHjNGBJOxbdo8zojUwRZoQTIOVTjp8a6hWM1DXHlUSfsc2RpfOGTs9TwrWa3880TQzfpALex/s870/adidas-2026-home-kit%20%2813%29.jpg" },
    { name: "Spain Jersey", price: "₹ 399", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrHYnJOK_jGKj8x-Qe7786ZyIVHITq7CTP5ayoeAeM3_uUjsvJUhIvaVpA8qayee-pkjwOnJOqFX1-n9DQ6auadsnHedQnnztHmdiG-yP5AhKprCcVCw5vs2bbATfnYCuKF35FES761GNRrfTLQjEX7XQ71ijoemvkAfEG5uZAWBYjEogvdAdC-a0mfMs/s870/adidas%202026%20world%20cup%20away%20kit%20%2814%29.jpg" },
  ];

  const boots = [
    {
      name: "Nike Mercurial Superfly",
      price: "₹ 999",
      image: "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/06ba2849-9b7d-4039-859f-13395ed88f82/ZM+SUPERFLY+10+ACADEMY+AG.png",
    },
    {
      name: "Adidas Predator Edge",
      price: "₹ 999",
      image: "https://assets.adidas.com/images/w_450,f_auto,q_auto/b4bb4a5ee9d04e6f89ad433fa243a37a_9366/JS0380_HM1.jpg",
    },
    {
      name: "Puma Future Z",
      price: "₹ 999",
      image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_1000,h_1000/global/106785/01/sv01/fnd/AUS/fmt/png/FUTURE-Z-1.3-Teaser-FG/AG-Men's-Football-Boots",
    },
    {
      name: "Nike Phantom GX",
      price: "₹ 999",
      image: "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/460c6f02-0f5b-4083-897b-ba98f5999c6d/PHANTOM+6+LOW+ACAD+AG.png",
    },
  ];


  const clubs = [
    { name: "Barcelona Jersey", price: "₹ 399", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjoSgTMLxdFBqHWUI6dyo7_m52PsL1V_KXBadW-tUAkC3Z90d1scCOVsr21o1aRav3xCF31e8c6ZAsqfYKUdnDERxQk2uTgNgAfvkyAoL9EwRu4tvXlP0aS4OpkuOHumVp4gqdrb9uZoC1DpiWD9tUNwI0b_FuqpynfpDd64yHppAkl2VbHWDxfMalBoaRo/s1000/barcelona%2026%2027%20third%20kit%20%282%29.jpg" },
    { name: "Real Madrid Jersey", price: "₹ 399", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjdM6UYwnQwuhx6EHRhK0jqrHgr39pTVjeU5kXSX7xr0BUQICrPt_9xsT-_KLSy2VE0ZMiQzy-A5e8LrmP61sYHpFw7xkcHIxlcgwfWl59PHV0mPXCL7vMKwAhfD7Wja1V9Q-FSXPLN7oRJKQUb_qhyphenhyphenGilv6xyT8wJ113zkgixIZ7lcpnpEySvJQG6yV-u9/s1000/%20Real%20Madrid%2026-27%20Home%20Kit%20Leaked%20%283%29.jpg" },
    { name: "PSG Jersey", price: "₹ 399", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2coKspsRaGYD1nMgIMxZRu4YMDQXwvADJ_2fMtCVQ7Bdqv13hpcEhwa2AaOxdzwTabPy6kyZ3KpTFK7zQRrmiFEKrRRMzDQoEUlUDNbcIZnIiBwXIQQ2w3hS-9o__TMOriv1vZjmXEhqtRYNWUcVTN0EVzCRkr5ABgCGvLx2EFkXmLuKCZSXJd2WVgmVL/s1000/psg%2026%2027%20kits%20%286%29.jpg" },
    { name: "Arsenal Jersey", price: "₹ 399", image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjkzsh7czLm1Ug7a1eLYiv_9M34Qz7GSN3oCYMObZhKtWe3jwUR51tZBUQyRLygY6QPGqOjTXK44kla8Lf3i8400NhuWLNkOkV2xP9F2z56ru5CuvAki8ELyAPI2wiWMhOPI-BpSke-ZRY0IQHoT5vLIB0XhoZRbqcAR2rInjVCJWgTMzfx40AJhATzDVb4/s600/arsenal%2026%2027%20kit%20%283%29.jpg" },
  ];


  const Card = ({ item }) => (
    <div className="group relative rounded-2xl border border-[#e8dcc6] bg-white p-4 shadow-sm hover:shadow-lg transition">
      <div className="relative h-55 w-full overflow-hidden rounded-xl bg-gray-100">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
      </div>

      <div className="mt-4">
        <h3 className="text-sm font-medium text-[#1a1a1a]">{item.name}</h3>
        <p className="mt-1 text-sm font-semibold text-[#1a1a1a]">{item.price}</p>
      </div>

      <button className="absolute right-3 top-3 rounded-full bg-white p-2 shadow">
        ❤️
      </button>
    </div>
  );

  return (
    <section className="bg-[#fdfcf9] px-4 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1540px]">

        {/* World Cup */}
        <h2 className="mb-6 text-2xl font-semibold text-[#1a1a1a]">
          World Cup jersey
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {worldCup.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </div>

        {/* World Cup */}
        <h2 className="mb-6 text-2xl font-semibold text-[#1a1a1a]">
          Boots
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {boots.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </div>

        {/* Club Jerseys */}
        <h2 className="mt-14 mb-6 text-2xl font-semibold text-[#1a1a1a]">
          Club Jerseys
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {clubs.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-[#fdfcf9] font-sans">
      <HeroSection />
      <ProductSection />
      <FeatureCards />
      <StatsStrip />
    </main>
  );
}
