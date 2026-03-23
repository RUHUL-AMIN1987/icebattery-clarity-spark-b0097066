import { motion } from "framer-motion";
import { Users, Wifi, Snowflake } from "lucide-react";
import sedanImg from "@/assets/fleet-sedan.jpg";
import suvImg from "@/assets/fleet-suv.jpg";
import stretchImg from "@/assets/fleet-stretch.jpg";

const fleet = [
  {
    name: "Executive Sedan",
    image: sedanImg,
    passengers: "Up to 3",
    features: ["Leather interior", "Wi-Fi", "Climate control", "Phone charger"],
    price: "From $85/hr",
    description: "Perfect for airport transfers and corporate travel.",
  },
  {
    name: "Luxury SUV",
    image: suvImg,
    passengers: "Up to 6",
    features: ["Spacious cabin", "Wi-Fi", "Privacy partition", "Premium sound"],
    price: "From $120/hr",
    description: "Ideal for groups, families, and VIP occasions.",
  },
  {
    name: "Stretch Limousine",
    image: stretchImg,
    passengers: "Up to 10",
    features: ["Bar setup", "LED lighting", "Premium sound", "Privacy glass"],
    price: "From $200/hr",
    description: "The ultimate choice for weddings, galas, and celebrations.",
  },
];

const FleetSection = () => (
  <section id="fleet" className="py-20 md:py-28 gradient-dark">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-gold text-sm font-semibold tracking-[0.15em] uppercase mb-3">Our Fleet</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground">
          Choose Your Vehicle
        </h2>
        <p className="mt-4 text-primary-foreground/60 leading-relaxed">
          Every vehicle in our fleet is meticulously maintained and equipped with premium amenities.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {fleet.map((vehicle, i) => (
          <motion.div
            key={vehicle.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-charcoal-light rounded-lg overflow-hidden border border-gold/10 group"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={vehicle.image}
                alt={vehicle.name}
                width={800}
                height={600}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-semibold text-lg text-primary-foreground">{vehicle.name}</h3>
                <span className="text-gold text-sm font-semibold">{vehicle.price}</span>
              </div>
              <p className="text-primary-foreground/60 text-sm mb-4">{vehicle.description}</p>
              <div className="flex items-center gap-4 text-primary-foreground/50 text-xs mb-4">
                <span className="flex items-center gap-1"><Users size={12} /> {vehicle.passengers}</span>
                <span className="flex items-center gap-1"><Wifi size={12} /> Wi-Fi</span>
                <span className="flex items-center gap-1"><Snowflake size={12} /> A/C</span>
              </div>
              <a
                href="#booking"
                className="block text-center gradient-gold text-primary-foreground py-2.5 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Select & Book
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FleetSection;
