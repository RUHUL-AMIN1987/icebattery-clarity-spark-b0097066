import { motion } from "framer-motion";
import { Plane, Briefcase, PartyPopper, Clock } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Seamless pickups and drop-offs at all major airports. Flight tracking, meet-and-greet, and complimentary wait time included.",
  },
  {
    icon: Briefcase,
    title: "Corporate Chauffeur",
    description: "Impress clients and executives with professional door-to-door service. Monthly accounts and flexible billing available.",
  },
  {
    icon: PartyPopper,
    title: "Special Events",
    description: "Weddings, proms, galas, and celebrations. Red carpet arrivals with our premium stretch limousines and luxury SUVs.",
  },
  {
    icon: Clock,
    title: "Hourly Charter",
    description: "Book by the hour for city tours, multi-stop errands, or all-day availability. Your dedicated chauffeur, your schedule.",
  },
];

const ServicesSection = () => (
  <section id="services" className="py-20 md:py-28 bg-cream">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-gold text-sm font-semibold tracking-[0.15em] uppercase mb-3">What We Offer</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
          Premium Services Tailored to You
        </h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          From airport pickups to once-in-a-lifetime events, we deliver reliability and elegance on every ride.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-lg p-8 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-shadow group"
          >
            <div className="w-12 h-12 rounded-md gradient-gold flex items-center justify-center mb-5">
              <service.icon size={22} className="text-primary-foreground" />
            </div>
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{service.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            <a
              href="#booking"
              className="inline-block mt-4 text-sm font-medium text-gold hover:text-gold-dark transition-colors"
            >
              Book Now →
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
