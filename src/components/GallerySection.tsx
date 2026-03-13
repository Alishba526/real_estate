import { motion } from "framer-motion";
import property1 from "@/assets/property-1.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";
import heroImg from "@/assets/hero-property.jpg";
import heroImg2 from "@/assets/hero-property-2.jpg";

const images = [
  { src: heroImg, span: "md:col-span-2 md:row-span-2", label: "Sunset Estate" },
  { src: property1, span: "", label: "City Penthouse" },
  { src: property4, span: "", label: "Ocean Kitchen" },
  { src: property5, span: "md:col-span-2", label: "Clifftop Villa" },
  { src: property6, span: "", label: "Sky Lounge" },
  { src: heroImg2, span: "", label: "Beach Paradise" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-28 md:py-36 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.4em] uppercase text-accent mb-4">Visual Stories</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground">
            Property <span className="italic text-accent">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-xl overflow-hidden group cursor-pointer ${img.span}`}
            >
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.8 }}
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="font-display text-lg font-semibold" style={{ color: "hsl(0,0%,97%)" }}>{img.label}</p>
                <p className="font-body text-xs tracking-wider uppercase" style={{ color: "hsl(40,65%,65%)" }}>View Details →</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
