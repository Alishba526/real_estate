import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What types of luxury properties do you offer?",
    a: "We offer a comprehensive range of luxury properties including penthouses, waterfront estates, villas, townhouses, and private islands. Our portfolio spans across major cities like New York, Miami, London, Dubai, and the French Riviera.",
  },
  {
    q: "How does the property buying process work?",
    a: "Our process is simple: Start with a free consultation to discuss your requirements. We then curate a personalized selection of properties, arrange private viewings, and handle all negotiations, legal paperwork, and closing details for a seamless experience.",
  },
  {
    q: "Do you offer virtual property tours?",
    a: "Yes! We provide immersive 360° virtual tours for all our listed properties. This allows you to explore properties from anywhere in the world before scheduling in-person visits.",
  },
  {
    q: "What areas and countries do you operate in?",
    a: "We operate globally with offices in New York, London, Dubai, and Monaco. Our network covers luxury real estate markets across North America, Europe, the Middle East, and Asia-Pacific regions.",
  },
  {
    q: "Are there any fees for your consultation services?",
    a: "Initial consultations are completely free and without obligation. Our team will discuss your requirements, budget, and preferences to understand exactly what you're looking for. Our commission structure is transparent and competitive.",
  },
  {
    q: "Can you help with property investment and portfolio management?",
    a: "Absolutely. Our investment advisory team provides data-driven market analysis, ROI projections, and portfolio diversification strategies. We also offer full property management services for investment properties.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-28 md:py-36 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-sm tracking-[0.4em] uppercase text-accent mb-4">Got Questions?</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Frequently Asked<br />
              <span className="italic text-accent">Questions</span>
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
              Everything you need to know about our luxury real estate services. Can't find the answer? Reach out to our team.
            </p>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-3 px-6 py-4 rounded-xl border border-accent/20 bg-card"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "hsla(40,65%,52%,0.12)" }}>
                <span className="text-lg">💬</span>
              </div>
              <div>
                <p className="font-body text-sm font-semibold text-foreground">Still have questions?</p>
                <p className="font-body text-xs text-muted-foreground">Contact us at hello@luxeestates.com</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <AccordionItem
                    value={`faq-${i}`}
                    className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-accent/30 transition-colors duration-300"
                  >
                    <AccordionTrigger className="font-display text-base font-semibold text-foreground hover:text-accent transition-colors py-5 hover:no-underline">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="font-body text-sm text-muted-foreground leading-relaxed pb-5">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
