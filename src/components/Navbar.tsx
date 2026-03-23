import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "Reviews", href: "#reviews" },
  { label: "Offers", href: "#offers" },
  { label: "Book Now", href: "#booking" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal/95 backdrop-blur-md border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#hero" className="font-heading font-bold text-xl tracking-tight text-primary-foreground">
          Elite<span className="text-gold">Limo</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-primary-foreground/70 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+15551234567" className="flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors">
            <Phone size={14} />
            (555) 123-4567
          </a>
          <a
            href="#booking"
            className="gradient-gold text-primary-foreground px-5 py-2 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Book Now
          </a>
        </div>

        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-charcoal border-b border-gold/10 overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-4 gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-primary-foreground/70 hover:text-gold transition-colors block py-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2 text-gold text-sm pt-2">
                <Phone size={14} />
                <a href="tel:+15551234567">(555) 123-4567</a>
              </li>
              <li>
                <a
                  href="#booking"
                  onClick={() => setOpen(false)}
                  className="gradient-gold text-primary-foreground px-5 py-2 rounded-md text-sm font-semibold inline-block mt-2"
                >
                  Book Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
