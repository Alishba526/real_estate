import { motion } from "framer-motion";
import { Home, Search, Key, LineChart, Palette, Shield } from "lucide-react";
import Swal from "sweetalert2";

const services = [
  {
    icon: Search,
    title: "Property Search",
    desc: "Our AI-powered search engine matches you with properties tailored to your lifestyle, preferences, and investment goals.",
    color: "hsla(40,65%,52%,0.12)",
  },
  {
    icon: Home,
    title: "Luxury Sales",
    desc: "From penthouse listings to waterfront estates, we handle every detail of selling your luxury property at premium value.",
    color: "hsla(40,65%,52%,0.12)",
  },
  {
    icon: Key,
    title: "Property Management",
    desc: "Full-service management for your investment properties including maintenance, tenant relations, and financial reporting.",
    color: "hsla(40,65%,52%,0.12)",
  },
  {
    icon: LineChart,
    title: "Investment Advisory",
    desc: "Data-driven insights and market analysis to help you make informed real estate investment decisions worldwide.",
    color: "hsla(40,65%,52%,0.12)",
  },
  {
    icon: Palette,
    title: "Interior Design",
    desc: "Partner with world-class designers to transform your new property into a personalized luxury living space.",
    color: "hsla(40,65%,52%,0.12)",
  },
  {
    icon: Shield,
    title: "Legal & Finance",
    desc: "End-to-end legal support and mortgage advisory services to ensure a seamless property acquisition process.",
    color: "hsla(40,65%,52%,0.12)",
  },
];

const ServicesSection = () => {
  const handleServiceClick = (service: typeof services[0]) => {
    Swal.fire({
      title: service.title,
      html: `
        <p style="color:#666;font-size:15px;line-height:1.7;margin-bottom:20px;">${service.desc}</p>
        <div style="background:hsl(220,20%,97%);border-radius:12px;padding:16px;text-align:left;">
          <p style="font-size:13px;color:#999;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;">What's Included</p>
          <ul style="list-style:none;padding:0;margin:0;color:#555;font-size:14px;line-height:2;">
            <li>✓ Personalized consultation</li>
            <li>✓ Market analysis report</li>
            <li>✓ Dedicated account manager</li>
            <li>✓ 24/7 priority support</li>
          </ul>
        </div>
      `,
      confirmButtonText: "Get Started",
      showCancelButton: true,
      cancelButtonText: "Learn More",
      width: 480,
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          icon: "success",
          title: "Request Submitted! 🎉",
          text: "Our team will contact you within 24 hours to discuss your needs.",
          timer: 3000,
          timerProgressBar: true,
        });
      }
    });
  };

  return (
    <section className="py-28 md:py-36 bg-muted/30 relative overflow-hidden">
      <div className="absolute -right-40 top-20 w-80 h-80 rounded-full opacity-[0.03]" style={{ background: "radial-gradient(circle, hsl(40,65%,52%), transparent)" }} />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="font-body text-sm tracking-[0.4em] uppercase text-accent mb-4">What We Offer</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
            Our <span className="italic text-accent">Services</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Comprehensive luxury real estate services designed to exceed your expectations at every step
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => handleServiceClick(s)}
              className="group cursor-pointer bg-card rounded-2xl p-8 border border-border hover:border-accent/30 transition-all duration-500 hover:shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "radial-gradient(circle, hsla(40,65%,52%,0.08), transparent)" }} />

              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300"
                style={{ background: s.color }}
              >
                <s.icon className="w-6 h-6 text-accent" />
              </motion.div>

              <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                {s.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                {s.desc}
              </p>
              <span className="font-body text-xs tracking-[0.15em] uppercase text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn More →
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
