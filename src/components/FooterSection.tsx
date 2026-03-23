import { Mail, Phone, MapPin, Clock } from "lucide-react";

const FooterSection = () => (
  <footer id="contact" className="bg-charcoal text-primary-foreground/80 py-16">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-heading font-bold text-xl text-primary-foreground mb-3">
            Elite<span className="text-gold">Limo</span>
          </h3>
          <p className="text-sm leading-relaxed opacity-70">
            Premium limousine and chauffeur services for discerning clients. Luxury, punctuality, and discretion — guaranteed.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-primary-foreground text-sm mb-4 tracking-wide uppercase">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-70">
            {["Services", "Fleet", "Reviews", "Offers", "Book Now"].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(/ /g, "")}`} className="hover:text-gold transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-primary-foreground text-sm mb-4 tracking-wide uppercase">Contact</h4>
          <ul className="space-y-3 text-sm opacity-70">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>123 Luxury Lane, New York, NY 10001</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-gold" />
              <a href="tel:+15551234567" className="hover:text-gold transition-colors">(555) 123-4567</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-gold" />
              <a href="mailto:bookings@elitelimo.com" className="hover:text-gold transition-colors">bookings@elitelimo.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={16} className="shrink-0 text-gold" />
              <span>24/7 — Always Available</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-50">
        <p>© {new Date().getFullYear()} Elite Limo. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default FooterSection;
