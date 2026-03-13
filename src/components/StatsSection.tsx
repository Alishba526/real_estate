import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TrendingUp, Users, Home, Award } from "lucide-react";

const stats = [
  { value: 500, suffix: "+", label: "Properties Sold", icon: Home },
  { value: 12, suffix: "+", label: "Years Experience", icon: Award },
  { value: 98, suffix: "%", label: "Client Satisfaction", icon: Users },
  { value: 2.5, suffix: "B+", label: "Total Sales Value", icon: TrendingUp },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2500;
    const steps = 80;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-display text-5xl md:text-7xl font-bold gold-text">
      {Number.isInteger(target) ? Math.floor(count) : count.toFixed(1)}{suffix}
    </span>
  );
};

const StatsSection = () => {
  return (
    <section className="dark-section py-28 md:py-36 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, hsl(40,65%,52%) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(40,65%,52%) 0%, transparent 50%)" }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-body text-sm tracking-[0.4em] uppercase mb-16"
          style={{ color: "hsl(40, 65%, 65%)" }}
        >
          Our Track Record
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-14 h-14 rounded-xl mx-auto mb-5 flex items-center justify-center transition-colors duration-300"
                style={{ background: "hsla(40, 65%, 52%, 0.1)" }}
              >
                <stat.icon className="w-6 h-6 text-accent" />
              </motion.div>
              <Counter target={stat.value} suffix={stat.suffix} />
              <p className="font-body text-sm tracking-[0.2em] uppercase mt-4" style={{ color: "hsla(0, 0%, 100%, 0.45)" }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
