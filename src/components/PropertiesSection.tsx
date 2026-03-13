import { motion } from "framer-motion";
import { Bath, BedDouble, Maximize, MapPin, Heart, Eye } from "lucide-react";
import Swal from "sweetalert2";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";
import property7 from "@/assets/property-7.jpg";
import property8 from "@/assets/property-8.jpg";
import property9 from "@/assets/property-9.jpg";

const properties = [
  { image: property1, title: "Skyline Penthouse", location: "Manhattan, New York", price: "$4,500,000", beds: 4, baths: 3, sqft: "3,200", tag: "Featured" },
  { image: property2, title: "Mediterranean Villa", location: "French Riviera", price: "$8,200,000", beds: 6, baths: 5, sqft: "5,800", tag: "Exclusive" },
  { image: property3, title: "Urban Townhouse", location: "Georgetown, DC", price: "$2,100,000", beds: 3, baths: 2, sqft: "2,400", tag: "New" },
  { image: property4, title: "Ocean View Kitchen Suite", location: "Malibu, California", price: "$6,800,000", beds: 5, baths: 4, sqft: "4,500", tag: "Premium" },
  { image: property5, title: "Clifftop Glass Mansion", location: "Big Sur, California", price: "$12,500,000", beds: 7, baths: 6, sqft: "8,200", tag: "Luxury" },
  { image: property6, title: "Sky Lounge Residence", location: "Dubai Marina, UAE", price: "$9,300,000", beds: 4, baths: 4, sqft: "4,800", tag: "Iconic" },
  { image: property7, title: "Lakefront Mountain Estate", location: "Lake Como, Italy", price: "$15,800,000", beds: 8, baths: 7, sqft: "9,500", tag: "Ultra Luxury" },
  { image: property8, title: "Tropical Beach Villa", location: "Turks & Caicos", price: "$7,400,000", beds: 5, baths: 5, sqft: "5,200", tag: "Paradise" },
  { image: property9, title: "Glass Tower Penthouse", location: "Central Park, NYC", price: "$18,500,000", beds: 6, baths: 5, sqft: "7,800", tag: "Pinnacle" },
];

const handleViewProperty = (property: typeof properties[0]) => {
  Swal.fire({
    title: property.title,
    html: `
      <img src="${property.image}" style="width:100%;height:220px;object-fit:cover;border-radius:12px;margin-bottom:16px;" alt="${property.title}" />
      <div style="text-align:left;padding:0 8px;">
        <p style="color:hsl(40,65%,52%);font-size:13px;letter-spacing:2px;text-transform:uppercase;margin-bottom:4px;">📍 ${property.location}</p>
        <p style="font-size:28px;font-weight:bold;color:hsl(40,65%,52%);margin-bottom:12px;">${property.price}</p>
        <div style="display:flex;gap:20px;color:#666;font-size:14px;margin-bottom:16px;">
          <span>🛏️ ${property.beds} Beds</span>
          <span>🛁 ${property.baths} Baths</span>
          <span>📐 ${property.sqft} sqft</span>
        </div>
        <p style="color:#888;font-size:14px;line-height:1.6;">This stunning ${property.tag.toLowerCase()} property features premium finishes, breathtaking views, and world-class amenities. Contact us for a private viewing.</p>
      </div>
    `,
    confirmButtonText: "Schedule Viewing",
    showCancelButton: true,
    cancelButtonText: "Save to Favorites",
    width: 520,
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire({ icon: "success", title: "Viewing Scheduled!", text: "Our agent will contact you within 24 hours to arrange a private tour.", timer: 3000, timerProgressBar: true });
    } else if (result.dismiss === Swal.DismissReason.cancel) {
      Swal.fire({ icon: "success", title: "Saved!", text: `${property.title} has been added to your favorites.`, timer: 2000, timerProgressBar: true });
    }
  });
};

const handleFavorite = (e: React.MouseEvent, title: string) => {
  e.stopPropagation();
  Swal.fire({
    icon: "success",
    title: "Added to Favorites ❤️",
    text: `${title} has been saved to your wishlist.`,
    timer: 2000,
    timerProgressBar: true,
    showConfirmButton: false,
    toast: true,
    position: "top-end",
  });
};

const PropertiesSection = () => {
  return (
    <section id="properties" className="py-28 md:py-36 bg-background relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.03]" style={{ background: "radial-gradient(circle, hsl(40,65%,52%), transparent)" }} />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <p className="font-body text-sm tracking-[0.4em] uppercase text-accent mb-4">Our Collection</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
            Featured <span className="italic text-accent">Properties</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-lg mx-auto">
            Handpicked luxury properties from the world's most prestigious locations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              onClick={() => handleViewProperty(p)}
              className="group cursor-pointer bg-card rounded-xl overflow-hidden floating-shadow transition-shadow duration-500 hover:shadow-2xl"
            >
              <div className="relative overflow-hidden h-72 md:h-80">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.7 }}
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Tag */}
                <span className="absolute top-4 left-4 px-4 py-1.5 rounded-full text-xs font-body font-medium tracking-wider uppercase bg-accent text-accent-foreground">
                  {p.tag}
                </span>

                {/* Favorite & View Icons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <button
                    onClick={(e) => handleFavorite(e, p.title)}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: "hsla(0,0%,100%,0.9)" }}
                  >
                    <Heart className="w-4 h-4 text-foreground" />
                  </button>
                  <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "hsla(0,0%,100%,0.9)" }}>
                    <Eye className="w-4 h-4 text-foreground" />
                  </button>
                </div>

                {/* Quick View */}
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <button className="w-full py-3 rounded-lg font-body text-xs tracking-[0.15em] uppercase glass-card" style={{ color: "hsl(0,0%,100%)" }}>
                    Quick View
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-1.5 mb-2 text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  <span className="font-body text-sm">{p.location}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                  {p.title}
                </h3>

                <p className="font-display text-2xl font-bold text-accent mb-4">{p.price}</p>

                <div className="flex gap-5 text-muted-foreground font-body text-sm pt-4 border-t border-border">
                  <span className="flex items-center gap-1.5"><BedDouble className="w-4 h-4" /> {p.beds} Beds</span>
                  <span className="flex items-center gap-1.5"><Bath className="w-4 h-4" /> {p.baths} Baths</span>
                  <span className="flex items-center gap-1.5"><Maximize className="w-4 h-4" /> {p.sqft} sqft</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;
