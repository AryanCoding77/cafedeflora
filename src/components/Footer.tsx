import { Coffee, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8" />
              <span className="text-2xl font-handwritten font-bold">Cafe De Flora</span>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Where industrial meets intimate. European warehouse café serving 
              artisan coffee, croffles, and canine companions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-menu text-sm tracking-wider mb-4">NAVIGATE</h4>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/menu" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Menu
                </NavLink>
              </li>
              <li>
                <NavLink to="/visit" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Visit Us
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-menu text-sm tracking-wider mb-4">CONTACT</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Shop No-24 25, Santushti Shopping Complex, opp. Samrat Hotel, New Delhi, Delhi 11002</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+918882927513" className="hover:text-accent transition-colors">
                  08882927513
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:support@cafedeflora.com" className="hover:text-accent transition-colors">
                  support@cafedeflora.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="font-menu text-sm tracking-wider mb-4">HOURS</h4>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Monday - Friday: 8am - 8pm<br />
              Saturday - Sunday: 9am - 9pm
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Cafe De Flora. All rights reserved. Crafted with ❤️ and ☕
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
