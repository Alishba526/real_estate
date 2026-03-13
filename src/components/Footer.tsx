import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin, ArrowUp, Sparkles, Youtube, Twitter } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="dark-section pt-20 pb-8 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, hsl(40,65%,52%), transparent)" }} />

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-accent" />
              <h3 className="font-display text-2xl font-bold">
                <span className="gold-text">LUXE</span>
                <span style={{ color: "hsl(0,0%,95%)" }}> ESTATES</span>
              </h3>
            </div>
            <p className="font-body text-sm max-w-xs leading-relaxed mb-6" style={{ color: "hsla(0,0%,100%,0.45)" }}>
              Premium luxury real estate brokerage dedicated to connecting extraordinary people with extraordinary properties worldwide.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Linkedin, Twitter, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.15, y: -3 }}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                  style={{ background: "hsla(40,65%,52%,0.1)", color: "hsl(40,65%,52%)" }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-semibold text-xs uppercase tracking-[0.2em] mb-5" style={{ color: "hsl(40,65%,65%)" }}>Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Home", href: "#hero" },
                { label: "Properties", href: "#properties" },
                { label: "Gallery", href: "#gallery" },
                { label: "About Us", href: "#about" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <a key={l.label} href={l.href} className="font-body text-sm transition-colors hover:text-accent group flex items-center gap-1" style={{ color: "hsla(0,0%,100%,0.5)" }}>
                  <span className="w-0 group-hover:w-2 h-[1px] bg-accent transition-all duration-300" />
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-body font-semibold text-xs uppercase tracking-[0.2em] mb-5" style={{ color: "hsl(40,65%,65%)" }}>Services</h4>
            <div className="flex flex-col gap-3">
              {["Property Search", "Luxury Sales", "Property Management", "Investment Advisory", "Interior Design", "Legal & Finance"].map((s) => (
                <span key={s} className="font-body text-sm transition-colors hover:text-accent cursor-pointer" style={{ color: "hsla(0,0%,100%,0.5)" }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-xs uppercase tracking-[0.2em] mb-5" style={{ color: "hsl(40,65%,65%)" }}>Contact</h4>
            <div className="flex flex-col gap-4 text-sm font-body" style={{ color: "hsla(0,0%,100%,0.5)" }}>
              <span className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-accent shrink-0" /> +1 (555) 123-4567</span>
              <span className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-accent shrink-0" /> hello@luxeestates.com</span>
              <span className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-accent shrink-0" /> Beverly Hills, CA 90210</span>
            </div>

            {/* Awards */}
            <div className="mt-6 pt-6" style={{ borderTop: "1px solid hsla(0,0%,100%,0.08)" }}>
              <p className="font-body text-[10px] tracking-[0.2em] uppercase mb-3" style={{ color: "hsla(0,0%,100%,0.3)" }}>Recognized By</p>
              <div className="flex gap-2 flex-wrap">
                {["🏆 Top 10 Agency", "⭐ 5-Star Rated", "🏅 Best of 2025"].map((award) => (
                  <span key={award} className="font-body text-[10px] px-2 py-1 rounded-md" style={{ background: "hsla(40,65%,52%,0.08)", color: "hsl(40,65%,65%)" }}>
                    {award}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8" style={{ borderTop: "1px solid hsla(0,0%,100%,0.08)" }}>
          <p className="font-body text-xs tracking-wider" style={{ color: "hsla(0,0%,100%,0.3)" }}>
            © 2026 Luxe Estates. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
              <a key={link} href="#" className="font-body text-xs transition-colors hover:text-accent" style={{ color: "hsla(0,0%,100%,0.3)" }}>
                {link}
              </a>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:bg-accent hover:border-accent"
            style={{ borderColor: "hsla(0,0%,100%,0.15)", color: "hsla(0,0%,100%,0.5)" }}
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
