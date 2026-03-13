import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import agent1 from "@/assets/agent-1.jpg";
import agent2 from "@/assets/agent-2.jpg";

const testimonials = [
  {
    name: "James & Sarah Mitchell",
    role: "Homeowner, Manhattan",
    image: agent1,
    text: "Luxe Estates made our dream of owning a penthouse in Manhattan a reality. Their team's attention to detail and dedication was beyond anything we'd experienced. Truly world-class service.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Investor, Miami",
    image: agent2,
    text: "I've worked with many real estate firms, but Luxe Estates stands out. Their market insights and personalized approach helped me secure a beachfront property that's already appreciated 30% in value.",
    rating: 5,
  },
  {
    name: "David & Priya Sharma",
    role: "Homeowner, Beverly Hills",
    image: agent1,
    text: "From the first consultation to handing us the keys, every step was seamless. Our Beverly Hills villa is everything we imagined and more. Thank you, Luxe Estates!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  return (
    <section id="testimonials" className="dark-section py-28 md:py-36 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-5" style={{ background: "radial-gradient(circle, hsl(40,65%,52%), transparent)" }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.4em] uppercase mb-4" style={{ color: "hsl(40, 65%, 65%)" }}>
            Client Stories
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4" style={{ color: "hsl(0, 0%, 95%)" }}>
            What Our <span className="gold-text italic">Clients</span> Say
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <Quote className="w-12 h-12 mx-auto mb-8 opacity-20" style={{ color: "hsl(40, 65%, 52%)" }} />

              <p className="font-elegant text-2xl md:text-3xl leading-relaxed mb-10 italic" style={{ color: "hsla(0,0%,100%,0.8)" }}>
                "{testimonials[current].text}"
              </p>

              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              <img
                src={testimonials[current].image}
                alt={testimonials[current].name}
                className="w-16 h-16 rounded-full mx-auto mb-4 object-cover border-2"
                style={{ borderColor: "hsl(40, 65%, 52%)" }}
              />
              <h4 className="font-display text-lg font-semibold" style={{ color: "hsl(0,0%,95%)" }}>
                {testimonials[current].name}
              </h4>
              <p className="font-body text-sm" style={{ color: "hsl(40, 65%, 65%)" }}>
                {testimonials[current].role}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-12">
            <button
              onClick={() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)}
              className="w-12 h-12 rounded-full flex items-center justify-center border transition-all hover:bg-accent hover:border-accent"
              style={{ borderColor: "hsla(0,0%,100%,0.2)", color: "hsla(0,0%,100%,0.6)" }}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-accent" : "w-2"}`}
                  style={i !== current ? { background: "hsla(0,0%,100%,0.2)" } : {}}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrent((p) => (p + 1) % testimonials.length)}
              className="w-12 h-12 rounded-full flex items-center justify-center border transition-all hover:bg-accent hover:border-accent"
              style={{ borderColor: "hsla(0,0%,100%,0.2)", color: "hsla(0,0%,100%,0.6)" }}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
