import { motion } from "framer-motion";
import { MessageSquare, Search, FileCheck, Key } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Consultation",
    desc: "Tell us your dream home requirements and lifestyle preferences in a free consultation.",
  },
  {
    icon: Search,
    step: "02",
    title: "Property Matching",
    desc: "We curate a personalized selection of properties that match your exact criteria.",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Private Viewings",
    desc: "Experience exclusive private tours of handpicked properties with our expert agents.",
  },
  {
    icon: Key,
    step: "04",
    title: "Close & Celebrate",
    desc: "Seamless paperwork, legal support, and a smooth handover. Welcome to your new home!",
  },
];

const ProcessSection = () => {
  return (
    <section className="py-28 md:py-36 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="font-body text-sm tracking-[0.4em] uppercase text-accent mb-4">Simple Process</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
            How It <span className="italic text-accent">Works</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Four simple steps to finding your perfect luxury property
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-16 left-[12%] right-[12%] h-[1px]" style={{ background: "linear-gradient(90deg, transparent, hsl(40,65%,52%), hsl(40,65%,52%), transparent)" }} />

          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center relative"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center relative z-10 bg-card border border-accent/20"
              >
                <s.icon className="w-7 h-7 text-accent" />
              </motion.div>

              <span className="font-display text-5xl font-bold opacity-[0.06] absolute top-0 left-1/2 -translate-x-1/2 text-foreground">
                {s.step}
              </span>

              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-[220px] mx-auto">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
