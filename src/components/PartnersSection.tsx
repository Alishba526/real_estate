import { motion } from "framer-motion";

const partners = [
  "Christie's", "Sotheby's", "Knight Frank", "Savills", "Coldwell Banker", "Engel & Völkers",
];

const PartnersSection = () => {
  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="container mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-10"
        >
          Trusted by Leading Brands Worldwide
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {partners.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.1 }}
              className="font-display text-xl md:text-2xl font-semibold text-muted-foreground/30 hover:text-accent transition-colors duration-300 cursor-pointer"
            >
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
