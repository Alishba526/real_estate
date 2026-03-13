import { motion } from "framer-motion";

const MarqueeSection = () => {
  const items = [
    "Luxury Properties", "•", "Beverly Hills", "•", "Manhattan", "•",
    "Miami Beach", "•", "Dubai Marina", "•", "French Riviera", "•",
    "London", "•", "Monte Carlo", "•", "Hamptons", "•",
  ];
  const doubled = [...items, ...items];

  return (
    <div className="dark-section py-6 overflow-hidden border-y" style={{ borderColor: "hsla(40,65%,52%,0.1)" }}>
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`mx-4 font-body text-sm tracking-[0.3em] uppercase shrink-0 ${item === "•" ? "text-accent" : ""}`}
            style={{ color: item === "•" ? undefined : "hsla(0,0%,100%,0.35)" }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeSection;
