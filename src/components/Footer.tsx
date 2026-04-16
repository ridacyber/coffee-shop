import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-espresso-900 text-cream-50 py-12">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-6 h-6" />
              <h3 className="font-display text-xl font-bold text-cream-50">Coffee Shop</h3>
            </div>
            <p className="text-cream-200 text-sm leading-relaxed">
              Committed to bringing you the finest organic, non-GMO coffee sourced directly from sustainable farms around the world.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-cream-50 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/menu" className="text-cream-200 hover:text-sage-300 transition-colors no-underline text-sm">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream-200 hover:text-sage-300 transition-colors no-underline text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/sourcing" className="text-cream-200 hover:text-sage-300 transition-colors no-underline text-sm">
                  Sourcing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold text-cream-50 mb-4">Contact</h4>
            <div className="space-y-3 text-cream-200 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>123 Coffee Lane<br />Brew City, BC 12345</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>hello@coffeeshop.local</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-espresso-700 pt-8">
          <p className="text-center text-cream-300 text-sm">
            &copy; 2024 Coffee Shop. All rights reserved. Sustainable coffee for sustainable futures.
          </p>
        </div>
      </div>
    </footer>
  );
}
