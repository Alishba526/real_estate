import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Sparkles } from "lucide-react";
import Swal from "sweetalert2";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Properties", href: "#properties" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScheduleCall = () => {
    Swal.fire({
      title: "Schedule a Call",
      html: `
        <p style="color:#666;margin-bottom:16px;">Our luxury property experts are ready to assist you.</p>
        <input id="swal-name" class="swal2-input" placeholder="Your Name" style="border-radius:8px;">
        <input id="swal-phone" class="swal2-input" placeholder="Phone Number" style="border-radius:8px;">
        <input id="swal-email" class="swal2-input" placeholder="Email Address" style="border-radius:8px;">
      `,
      confirmButtonText: "Request Callback",
      showCancelButton: true,
      cancelButtonText: "Maybe Later",
      background: "#fff",
      color: "#1a2332",
      focusConfirm: false,
      preConfirm: () => {
        const name = (document.getElementById("swal-name") as HTMLInputElement)?.value;
        const phone = (document.getElementById("swal-phone") as HTMLInputElement)?.value;
        if (!name || !phone) {
          Swal.showValidationMessage("Please enter your name and phone number");
          return false;
        }
        return { name, phone };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          icon: "success",
          title: "Request Received!",
          text: `Thank you ${result.value.name}! Our team will call you within 24 hours.`,
          confirmButtonText: "Perfect",
          timer: 4000,
          timerProgressBar: true,
        });
      }
    });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl py-2"
          : "py-4"
      }`}
      style={{
        background: scrolled
          ? "hsla(220, 60%, 6%, 0.92)"
          : "hsla(220, 60%, 6%, 0.5)",
        borderBottom: scrolled
          ? "1px solid hsla(40, 65%, 52%, 0.15)"
          : "1px solid transparent",
      }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="font-display text-2xl font-bold tracking-wider flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <span className="gold-text">LUXE</span>
          <span className="text-primary-foreground"> ESTATES</span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-body font-medium tracking-[0.2em] uppercase text-primary-foreground/60 hover:text-accent transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button
            onClick={handleScheduleCall}
            className="ml-2 flex items-center gap-2 px-5 py-2.5 rounded-lg border font-body text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-lg animate-pulse-glow"
            style={{
              borderColor: "hsl(40, 65%, 52%)",
              color: "hsl(40, 65%, 52%)",
              background: "hsla(40, 65%, 52%, 0.08)",
            }}
          >
            <Phone className="w-3.5 h-3.5" />
            Schedule Call
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-primary-foreground"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ background: "hsl(220, 60%, 6%)" }}
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-body font-medium tracking-[0.2em] uppercase text-primary-foreground/60 hover:text-accent transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <button
                onClick={() => { setIsOpen(false); handleScheduleCall(); }}
                className="mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-body text-xs tracking-wider uppercase bg-accent text-accent-foreground"
              >
                <Phone className="w-3.5 h-3.5" />
                Schedule Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
