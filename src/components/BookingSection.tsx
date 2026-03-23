import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

const BookingSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    pickup: "",
    destination: "",
    date: "",
    time: "",
    passengers: "1",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="booking" className="py-20 md:py-28 bg-cream">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-lg p-12 shadow-[var(--shadow-elevated)]"
          >
            <CheckCircle size={48} className="mx-auto text-gold mb-4" />
            <h2 className="text-2xl font-heading font-bold text-foreground mb-2">Booking Request Received</h2>
            <p className="text-muted-foreground">
              Thank you, {form.name}! We'll confirm your ride details via email at {form.email} within 30 minutes.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 text-gold text-sm font-medium hover:text-gold-dark transition-colors"
            >
              Submit another request →
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-20 md:py-28 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-gold text-sm font-semibold tracking-[0.15em] uppercase mb-3">Reservation</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
            Book Your Ride
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Complete the form below and we'll confirm your booking within minutes.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-card rounded-lg p-8 md:p-10 shadow-[var(--shadow-elevated)]"
        >
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="John Smith"
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="(555) 123-4567"
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div>
              <label htmlFor="passengers" className="block text-sm font-medium text-foreground mb-1.5">Passengers</label>
              <select
                id="passengers"
                name="passengers"
                value={form.passengers}
                onChange={handleChange}
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "passenger" : "passengers"}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="pickup" className="block text-sm font-medium text-foreground mb-1.5">Pickup Location</label>
              <input
                id="pickup"
                name="pickup"
                type="text"
                required
                value={form.pickup}
                onChange={handleChange}
                placeholder="Address or airport code"
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-foreground mb-1.5">Destination</label>
              <input
                id="destination"
                name="destination"
                type="text"
                required
                value={form.destination}
                onChange={handleChange}
                placeholder="Address or venue"
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-foreground mb-1.5">Date</label>
              <input
                id="date"
                name="date"
                type="date"
                required
                value={form.date}
                onChange={handleChange}
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
            <div>
              <label htmlFor="time" className="block text-sm font-medium text-foreground mb-1.5">Time</label>
              <input
                id="time"
                name="time"
                type="time"
                required
                value={form.time}
                onChange={handleChange}
                className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 w-full gradient-gold text-primary-foreground py-3 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <Send size={16} />
            Request Booking
          </button>
          <p className="text-center text-xs text-muted-foreground mt-3">
            We'll confirm your reservation via email within 30 minutes.
          </p>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
