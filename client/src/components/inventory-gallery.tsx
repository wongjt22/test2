import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hat } from "@shared/schema";
import { Heart } from "lucide-react";

const categories = ["All", "Fedoras", "Cowboy", "Panama", "Berets", "Caps"];

export default function InventoryGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const { data: allHats, isLoading } = useQuery<Hat[]>({
    queryKey: ['/api/hats']
  });

  const filteredHats = selectedCategory === "All" 
    ? allHats 
    : allHats?.filter(hat => hat.category === selectedCategory);

  if (isLoading) {
    return (
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Complete Collection</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-card rounded-lg overflow-hidden shadow-lg animate-pulse">
                <div className="aspect-square bg-muted"></div>
                <div className="p-4">
                  <div className="h-5 bg-muted rounded mb-1"></div>
                  <div className="h-4 bg-muted rounded mb-3"></div>
                  <div className="flex justify-between items-center">
                    <div className="h-6 w-12 bg-muted rounded"></div>
                    <div className="h-6 w-20 bg-muted rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-background" data-testid="inventory-gallery">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="gallery-title">
            Complete Collection
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our entire range of handcrafted hats, each piece designed to complement your individual style
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12" data-testid="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
              }`}
              data-testid={`filter-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredHats?.map((hat) => (
            <div key={hat.id} className="gallery-item bg-card rounded-lg overflow-hidden shadow-lg" data-testid={`gallery-hat-${hat.id}`}>
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={hat.imageUrl} 
                  alt={hat.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                />
                {hat.tags?.includes('limited-edition') && (
                  <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-semibold">
                    Limited Edition
                  </div>
                )}
                {hat.tags?.includes('vintage') && (
                  <div className="absolute top-4 left-4 bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-semibold">
                    Vintage Style
                  </div>
                )}
                <button 
                  className="absolute top-4 right-4 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                  data-testid={`button-favorite-${hat.id}`}
                >
                  <Heart size={16} className="text-gray-600" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-1" data-testid={`gallery-hat-name-${hat.id}`}>
                  {hat.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-3" data-testid={`gallery-hat-material-${hat.id}`}>
                  {hat.material}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary" data-testid={`gallery-hat-price-${hat.id}`}>
                    ${hat.price}
                  </span>
                  <button 
                    className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors"
                    data-testid={`button-add-to-cart-${hat.id}`}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredHats && filteredHats.length > 8 && (
          <div className="text-center mt-12">
            <button 
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              data-testid="button-load-more"
            >
              Load More Products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
