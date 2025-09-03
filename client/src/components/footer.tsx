import { Crown, Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background py-20" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div data-testid="footer-brand">
            <div className="flex items-center space-x-2 mb-6">
              <Crown className="text-accent text-xl" />
              <span className="font-serif font-bold text-xl">Artisan Hattery</span>
            </div>
            <p className="text-background/80 mb-6">
              Crafting exceptional hats since 1892. Where tradition meets contemporary elegance.
            </p>
            <div className="flex space-x-4">
              <button className="text-background/60 hover:text-accent transition-colors" data-testid="social-facebook">
                <Facebook size={20} />
              </button>
              <button className="text-background/60 hover:text-accent transition-colors" data-testid="social-instagram">
                <Instagram size={20} />
              </button>
              <button className="text-background/60 hover:text-accent transition-colors" data-testid="social-twitter">
                <Twitter size={20} />
              </button>
            </div>
          </div>

          <div data-testid="footer-collections">
            <h3 className="font-serif text-lg font-semibold mb-6">Collections</h3>
            <ul className="space-y-3">
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-fedoras">Fedoras</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-cowboy">Cowboy Hats</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-panama">Panama Hats</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-berets">Berets</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-caps">Caps</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-custom">Custom Orders</button></li>
            </ul>
          </div>

          <div data-testid="footer-information">
            <h3 className="font-serif text-lg font-semibold mb-6">Information</h3>
            <ul className="space-y-3">
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-about">About Us</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-craftsmanship">Craftsmanship</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-size-guide">Size Guide</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-care">Care Instructions</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-shipping">Shipping & Returns</button></li>
              <li><button className="text-background/80 hover:text-accent transition-colors" data-testid="link-faq">FAQ</button></li>
            </ul>
          </div>

          <div data-testid="footer-contact">
            <h3 className="font-serif text-lg font-semibold mb-6">Visit Our Atelier</h3>
            <div className="space-y-4 text-background/80">
              <div className="flex items-start space-x-3" data-testid="contact-address">
                <MapPin className="text-accent mt-1" size={16} />
                <div>
                  <p>123 Savile Row</p>
                  <p>London, W1S 3PE</p>
                  <p>United Kingdom</p>
                </div>
              </div>
              <div className="flex items-center space-x-3" data-testid="contact-phone">
                <Phone className="text-accent" size={16} />
                <p>+44 20 7123 4567</p>
              </div>
              <div className="flex items-center space-x-3" data-testid="contact-email">
                <Mail className="text-accent" size={16} />
                <p>hello@artisanhattery.com</p>
              </div>
              <div className="flex items-start space-x-3" data-testid="contact-hours">
                <Clock className="text-accent mt-1" size={16} />
                <div>
                  <p>Mon-Fri: 9:00-18:00</p>
                  <p>Sat: 10:00-16:00</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center" data-testid="footer-copyright">
          <p className="text-background/60">
            © 2024 Artisan Hattery. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
