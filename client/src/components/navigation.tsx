import { useState } from "react";
import { Menu, X, Crown, Search, ShoppingBag } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2" data-testid="logo">
            <Crown className="text-primary text-xl" />
            <span className="font-serif font-bold text-xl text-foreground">Artisan Hattery</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('collection')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-collection"
            >
              Collection
            </button>
            <button 
              onClick={() => scrollToSection('story')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-story"
            >
              Our Story
            </button>
            <button 
              onClick={() => scrollToSection('craftsmanship')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-craftsmanship"
            >
              Craftsmanship
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="text-muted-foreground hover:text-foreground" data-testid="button-search">
              <Search size={20} />
            </button>
            <button className="text-muted-foreground hover:text-foreground" data-testid="button-cart">
              <ShoppingBag size={20} />
            </button>
            <button 
              className="md:hidden text-muted-foreground hover:text-foreground"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-menu"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-t border-border" data-testid="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection('collection')}
                className="block w-full text-left px-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="mobile-nav-collection"
              >
                Collection
              </button>
              <button 
                onClick={() => scrollToSection('story')}
                className="block w-full text-left px-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="mobile-nav-story"
              >
                Our Story
              </button>
              <button 
                onClick={() => scrollToSection('craftsmanship')}
                className="block w-full text-left px-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="mobile-nav-craftsmanship"
              >
                Craftsmanship
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
