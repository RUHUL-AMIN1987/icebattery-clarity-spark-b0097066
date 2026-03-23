import { motion } from "framer-motion";
import { Tag, ArrowRight } from "lucide-react";

const offers = [
  {
    title: "Airport Transfer Special",
    description: "Book a round-trip airport transfer and save 15%. Complimentary meet-and-greet and 60-min wait time included.",
    badge: "15% Off",
    cta: "Book Airport Transfer",
  },
  {
    title: "Corporate Monthly Package",
    description: "10+ rides per month? Get priority booking, dedicated account manager, and volume discounts up to 20%.",
    badge: "Best Value",
    cta: "Request Quote",
  },
  {
    title: "Wedding Package",
    description: "Red carpet service, champagne toast, 4-hour minimum with stretch limo. Complimentary décor consultation.",
    badge: "Popular",
    cta: "Plan Your Day",
  },
];

const OffersSection = () => (
  <section id="offers" className="py-20 md:py-28 gradient-dark">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-gold text-sm font-semibold tracking-[0.15em] uppercase mb-3">Special Offers</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground">
          Exclusive Packages & Deals
        </h2>
        <p className="mt-4 text-primary-foreground/60 leading-relaxed">
          Take advantage of our curated packages designed for every occasion.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {offers.map((offer, i) => (
          <motion.div
            key={offer.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-charcoal-light rounded-lg p-8 border border-gold/10 relative overflow-hidden"
          >
            <span className="absolute top-4 right-4 bg-gold/20 text-gold text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
              <Tag size={10} /> {offer.badge}
            </span>
            <h3 className="font-heading font-semibold text-xl text-primary-foreground mt-4 mb-3">{offer.title}</h3>
            <p className="text-primary-foreground/60 text-sm leading-relaxed mb-6">{offer.description}</p>
            <a
              href="#booking"
              className="inline-flex items-center gap-2 text-gold text-sm font-medium hover:text-gold-light transition-colors"
            >
              {offer.cta} <ArrowRight size={14} />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default OffersSection;
