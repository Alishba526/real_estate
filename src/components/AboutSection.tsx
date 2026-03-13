import { motion } from "framer-motion";
import { Shield, Award, Heart, Clock } from "lucide-react";
import agent1 from "@/assets/agent-1.jpg";
import agent2 from "@/assets/agent-2.jpg";

const features = [
  { icon: Shield, title: "Trusted Partner", desc: "Vetted properties with full legal transparency" },
  { icon: Award, title: "Award Winning", desc: "Recognized excellence in luxury real estate" },
  { icon: Heart, title: "Personal Touch", desc: "Dedicated agents for a seamless experience" },
  { icon: Clock, title: "24/7 Support", desc: "Always available for our valued clients" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-28 md:py-36 bg-background relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-[0.03]" style={{ background: "radial-gradient(circle, hsl(40,65%,52%), transparent)" }} />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-sm tracking-[0.4em] uppercase text-accent mb-4">Why Choose Us</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Luxury Living,<br />
              <span className="italic text-accent">Redefined</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-10 max-w-md text-lg">
              With over a decade of experience in the luxury real estate market, we connect discerning buyers with exceptional properties that exceed expectations.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  whileHover={{ scale: 1.03 }}
                  className="flex gap-3.5 p-3 rounded-lg transition-colors duration-300 hover:bg-muted/50"
                >
                  <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0" style={{ background: "hsla(40,65%,52%,0.1)" }}>
                    <f.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-sm text-foreground">{f.title}</h4>
                    <p className="font-body text-xs text-muted-foreground mt-0.5 leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Team Avatars */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                <img src={agent1} alt="Agent" className="w-12 h-12 rounded-full border-2 border-card object-cover" />
                <img src={agent2} alt="Agent" className="w-12 h-12 rounded-full border-2 border-card object-cover" />
                <div className="w-12 h-12 rounded-full border-2 border-card bg-accent flex items-center justify-center font-body text-xs font-bold text-accent-foreground">
                  20+
                </div>
              </div>
              <div>
                <p className="font-body text-sm font-semibold text-foreground">Expert Agents</p>
                <p className="font-body text-xs text-muted-foreground">Ready to help you</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              className="aspect-[4/5] rounded-2xl overflow-hidden floating-shadow"
            >
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
                alt="Luxury home exterior"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -left-8 glass-card rounded-2xl p-7 dark-section animate-float-slow"
            >
              <p className="font-display text-4xl font-bold gold-text">12+</p>
              <p className="font-body text-xs tracking-[0.2em] uppercase mt-1" style={{ color: "hsla(0,0%,100%,0.55)" }}>Years of Excellence</p>
            </motion.div>

            {/* Second Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="absolute -top-6 -right-6 glass-card rounded-2xl p-5 dark-section animate-float"
            >
              <p className="font-display text-2xl font-bold gold-text">500+</p>
              <p className="font-body text-[10px] tracking-[0.2em] uppercase" style={{ color: "hsla(0,0%,100%,0.55)" }}>Happy Families</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
