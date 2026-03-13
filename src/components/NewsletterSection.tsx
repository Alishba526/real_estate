import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Sparkles } from "lucide-react";
import Swal from "sweetalert2";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      Swal.fire({ icon: "warning", title: "Enter Email", text: "Please enter your email address.", timer: 2000, showConfirmButton: false });
      return;
    }
    Swal.fire({
      icon: "success",
      title: "Welcome to the Club! 🎉",
      html: `<p style="color:#666;">You'll now receive exclusive luxury property listings and market insights at <strong>${email}</strong></p>`,
      confirmButtonText: "Excellent",
      timer: 4000,
      timerProgressBar: true,
    });
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden">
      <div className="dark-section py-20 relative">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, hsl(40,65%,52%) 0%, transparent 50%)" }} />
        <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, hsl(40,65%,52%), transparent)" }} />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-accent" />
                <p className="font-body text-sm tracking-[0.4em] uppercase" style={{ color: "hsl(40,65%,65%)" }}>
                  Stay Updated
                </p>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4" style={{ color: "hsl(0,0%,95%)" }}>
                Get <span className="gold-text italic">Exclusive</span> Listings
              </h2>
              <p className="font-body text-sm mb-10 max-w-md mx-auto" style={{ color: "hsla(0,0%,100%,0.45)" }}>
                Be the first to know about new luxury properties, market insights, and exclusive investment opportunities.
              </p>

              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "hsla(0,0%,100%,0.3)" }} />
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-5 py-4 rounded-xl font-body text-sm focus:outline-none transition-all duration-300"
                    style={{
                      background: "hsla(0,0%,100%,0.06)",
                      border: "1px solid hsla(40,65%,52%,0.2)",
                      color: "hsl(0,0%,90%)",
                    }}
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-body text-xs tracking-[0.15em] uppercase bg-accent text-accent-foreground hover:shadow-lg transition-shadow"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </form>

              <p className="font-body text-[11px] mt-4" style={{ color: "hsla(0,0%,100%,0.25)" }}>
                Join 5,000+ subscribers. No spam, unsubscribe anytime.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
