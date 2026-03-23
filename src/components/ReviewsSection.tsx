import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah Mitchell",
    role: "Executive, TechCorp",
    text: "Exceptional service from booking to drop-off. The sedan was immaculate, and our chauffeur was punctual and professional. This is now our go-to for all corporate travel.",
    rating: 5,
  },
  {
    name: "James & Emily R.",
    role: "Wedding Clients",
    text: "Our wedding day was made even more special with the stretch limousine. The team coordinated perfectly with our planner. Truly a five-star experience.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Frequent Traveler",
    text: "I've used Elite Limo for airport transfers over 30 times now. They track my flights, arrive early, and the vehicles are always spotless. Highly recommend.",
    rating: 5,
  },
  {
    name: "Maria Santos",
    role: "Event Planner",
    text: "We regularly book Elite Limo for our corporate galas. Reliable, professional, and they always go above and beyond. Our VIP guests love them.",
    rating: 5,
  },
];

const ReviewsSection = () => (
  <section id="reviews" className="py-20 md:py-28 bg-cream">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <p className="text-gold text-sm font-semibold tracking-[0.15em] uppercase mb-3">Client Reviews</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
          Trusted by Hundreds of Clients
        </h2>
        <div className="flex items-center justify-center gap-1 mt-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={20} className="fill-gold text-gold" />
          ))}
          <span className="ml-2 text-muted-foreground text-sm">4.9 / 5 average rating</span>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {reviews.map((review, i) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-lg p-8 shadow-[var(--shadow-card)] relative"
          >
            <Quote size={28} className="text-gold/20 absolute top-6 right-6" />
            <div className="flex gap-1 mb-4">
              {[...Array(review.rating)].map((_, j) => (
                <Star key={j} size={14} className="fill-gold text-gold" />
              ))}
            </div>
            <p className="text-foreground/80 text-sm leading-relaxed mb-6">"{review.text}"</p>
            <div>
              <p className="font-semibold text-sm text-foreground">{review.name}</p>
              <p className="text-xs text-muted-foreground">{review.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ReviewsSection;
