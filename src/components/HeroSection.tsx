import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, MapPin, Play, ChevronLeft, ChevronRight } from "lucide-react";
import Swal from "sweetalert2";
import heroImg1 from "@/assets/hero-property.jpg";
import heroImg2 from "@/assets/hero-property-2.jpg";

const slides = [
  {
    image: heroImg1,
    subtitle: "Luxury Real Estate",
    title: ["Find Your", "Dream Home"],
    desc: "Discover extraordinary properties crafted for those who demand nothing but the finest in luxury living.",
  },
  {
    image: heroImg2,
    subtitle: "Beachfront Paradise",
    title: ["Live The", "Ultimate Life"],
    desc: "Exclusive waterfront estates with breathtaking ocean views and world-class amenities.",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  const handleExplore = () => {
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleWatchTour = () => {
    Swal.fire({
      title: "Virtual Property Tour",
      html: `
        <div style="text-align:center;padding:20px 0;">
          <div style="width:80px;height:80px;margin:0 auto 16px;background:linear-gradient(135deg,hsl(40,65%,52%),hsl(35,80%,65%));border-radius:50%;display:flex;align-items:center;justify-content:center;">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
          </div>
          <p style="color:#666;font-size:15px;">Experience our luxury properties through immersive 360° virtual tours from the comfort of your home.</p>
        </div>
      `,
      confirmButtonText: "Start Virtual Tour",
      showCancelButton: true,
      cancelButtonText: "Browse Properties",
    }).then((result) => {
      if (!result.isConfirmed) {
        document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  };

  return (
    <section id="hero" className="relative h-screen min-h-[750px] overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={slide.image} alt="Luxury property" className="w-full h-full object-cover" />
        </motion.div>
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full opacity-5" style={{ background: "radial-gradient(circle, hsl(40,65%,52%), transparent)" }} />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full opacity-5" style={{ background: "radial-gradient(circle, hsl(40,65%,52%), transparent)" }} />

      {/* Content */}
      <div className="relative z-10 h-full container mx-auto px-6 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div key={current} className="max-w-4xl">
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100px", opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-[2px] mb-8"
              style={{ background: "hsl(40, 65%, 52%)" }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-body text-sm tracking-[0.4em] uppercase mb-5"
              style={{ color: "hsl(40, 65%, 65%)" }}
            >
              {slide.subtitle}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-4"
              style={{ color: "hsl(0, 0%, 97%)" }}
            >
              {slide.title[0]}
            </motion.h1>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-8"
            >
              <span className="gold-text italic">{slide.title[1].split(" ")[0]}</span>
              <span style={{ color: "hsl(0, 0%, 97%)" }}> {slide.title[1].split(" ").slice(1).join(" ")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="font-body text-lg md:text-xl max-w-xl mb-12 leading-relaxed"
              style={{ color: "hsla(0, 0%, 90%, 0.65)" }}
            >
              {slide.desc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={handleExplore}
                className="group flex items-center gap-3 px-8 py-4 rounded-lg font-body tracking-[0.15em] uppercase text-sm transition-all duration-500 hover:shadow-xl bg-accent text-accent-foreground hover:scale-105"
              >
                <MapPin className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                Explore Properties
              </button>
              <button
                onClick={handleWatchTour}
                className="group flex items-center gap-3 px-8 py-4 rounded-lg font-body tracking-[0.15em] uppercase text-sm transition-all duration-500 border hover:scale-105"
                style={{ borderColor: "hsla(0, 0%, 100%, 0.2)", color: "hsl(0, 0%, 90%)", background: "hsla(0,0%,100%,0.05)" }}
              >
                <Play className="w-4 h-4 transition-transform group-hover:scale-110" />
                Watch Tour
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Controls */}
        <div className="absolute bottom-28 right-6 md:right-12 flex items-center gap-4">
          <button onClick={() => setCurrent((p) => (p - 1 + slides.length) % slides.length)} className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:bg-accent hover:border-accent" style={{ borderColor: "hsla(0,0%,100%,0.3)", color: "hsla(0,0%,100%,0.7)" }}>
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-body text-xs tracking-widest" style={{ color: "hsla(0,0%,100%,0.5)" }}>
            {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <button onClick={() => setCurrent((p) => (p + 1) % slides.length)} className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:bg-accent hover:border-accent" style={{ borderColor: "hsla(0,0%,100%,0.3)", color: "hsla(0,0%,100%,0.7)" }}>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-body text-[10px] tracking-[0.4em] uppercase" style={{ color: "hsla(0, 0%, 100%, 0.35)" }}>
            Scroll Down
          </span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
            <ArrowDown className="w-4 h-4" style={{ color: "hsl(40, 65%, 52%)" }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
