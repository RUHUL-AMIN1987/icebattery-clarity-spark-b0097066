import { motion } from "framer-motion";
import heroImage from "@/assets/hero-limo.jpg";

const HeroSection = () => (
  <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={heroImage}
        alt="Luxury black limousine at night"
        width={1920}
        height={1080}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-transparent" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <p className="text-gold text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          Premium Chauffeur Service
        </p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight text-balance">
          Luxury Transportation, Elevated Experience
        </h1>
        <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 leading-relaxed max-w-xl">
          Airport transfers, corporate events, and special occasions — delivered with punctuality, discretion, and world-class comfort.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#booking"
            className="gradient-gold text-primary-foreground px-8 py-3.5 rounded-md font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Book Your Ride
          </a>
          <a
            href="#fleet"
            className="border border-gold/40 text-primary-foreground px-8 py-3.5 rounded-md font-semibold text-sm hover:bg-primary-foreground/5 transition-colors"
          >
            View Our Fleet
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl"
      >
        {[
          { value: "24/7", label: "Availability" },
          { value: "500+", label: "Happy Clients" },
          { value: "15+", label: "Premium Vehicles" },
          { value: "99%", label: "On-Time Rate" },
        ].map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <div className="text-3xl md:text-4xl font-heading font-bold text-gold">{stat.value}</div>
            <div className="text-primary-foreground/60 text-xs mt-1 tracking-wide">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
