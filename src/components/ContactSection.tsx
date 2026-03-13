import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, Clock, CheckCircle } from "lucide-react";
import Swal from "sweetalert2";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", budget: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please fill in your name, email, and message.",
        confirmButtonText: "OK",
      });
      return;
    }
    Swal.fire({
      icon: "success",
      title: "Message Sent! ✉️",
      html: `<p>Thank you <strong>${form.name}</strong>!</p><p style="color:#666;margin-top:8px;">Our luxury property expert will get back to you within 24 hours.</p>`,
      confirmButtonText: "Perfect",
      timer: 4000,
      timerProgressBar: true,
    });
    setForm({ name: "", email: "", phone: "", budget: "", message: "" });
  };

  const inputStyle = "w-full px-5 py-3.5 rounded-xl border border-border bg-card text-foreground font-body text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all duration-300";

  return (
    <section id="contact" className="py-28 md:py-36 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: "linear-gradient(90deg, transparent, hsla(40,65%,52%,0.2), transparent)" }} />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="font-body text-sm tracking-[0.4em] uppercase text-accent mb-4">Get In Touch</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
            Contact <span className="italic text-accent">Us</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Ready to find your dream property? Reach out to our team today
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
            className="lg:col-span-3 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Your Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputStyle}
              />
              <input
                type="email"
                placeholder="Email Address *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputStyle}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputStyle}
              />
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className={inputStyle}
              >
                <option value="">Select Budget Range</option>
                <option value="1-3m">$1M - $3M</option>
                <option value="3-5m">$3M - $5M</option>
                <option value="5-10m">$5M - $10M</option>
                <option value="10m+">$10M+</option>
              </select>
            </div>
            <textarea
              placeholder="Tell us about your dream property... *"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className={`${inputStyle} resize-none`}
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-body tracking-[0.15em] uppercase text-sm bg-accent text-accent-foreground hover:shadow-xl transition-shadow w-full sm:w-auto"
            >
              <Send className="w-4 h-4" />
              Send Message
            </motion.button>
          </motion.form>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-4"
          >
            {[
              { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567", sub: "Mon-Sat, 9AM-8PM" },
              { icon: Mail, label: "Email Us", value: "hello@luxeestates.com", sub: "We reply within 24hrs" },
              { icon: MapPin, label: "Visit Us", value: "123 Luxury Lane", sub: "Beverly Hills, CA 90210" },
              { icon: Clock, label: "Working Hours", value: "Mon - Sat", sub: "9:00 AM - 8:00 PM" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-5 rounded-xl border border-border bg-card hover:border-accent/30 transition-all duration-300 cursor-pointer"
              >
                <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0" style={{ background: "hsla(40,65%,52%,0.1)" }}>
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground mb-0.5">{item.label}</p>
                  <p className="font-body text-sm font-semibold text-foreground">{item.value}</p>
                  <p className="font-body text-xs text-muted-foreground">{item.sub}</p>
                </div>
              </motion.div>
            ))}

            {/* Trust badges */}
            <div className="pt-4 flex flex-wrap gap-3">
              {["Verified Agency", "100% Secure", "Licensed Broker"].map((badge) => (
                <span key={badge} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-accent/20 font-body text-xs text-accent">
                  <CheckCircle className="w-3 h-3" />
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
