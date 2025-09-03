import { useQuery } from "@tanstack/react-query";
import { Hat } from "@shared/schema";

export default function FeaturedCollection() {
  const { data: featuredHats, isLoading } = useQuery<Hat[]>({
    queryKey: ['/api/hats/featured']
  });

  if (isLoading) {
    return (
      <section id="collection" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">Featured Collection</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-card rounded-lg overflow-hidden shadow-lg animate-pulse">
                <div className="aspect-square bg-muted"></div>
                <div className="p-6">
                  <div className="h-6 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded mb-4"></div>
                  <div className="flex justify-between items-center">
                    <div className="h-8 w-16 bg-muted rounded"></div>
                    <div className="h-8 w-24 bg-muted rounded"></div>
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
    <section id="collection" className="py-20 bg-background" data-testid="featured-collection">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="section-title">
            Featured Collection
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Each hat in our curated collection represents the pinnacle of craftsmanship, combining time-honored techniques with contemporary design
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredHats?.map((hat) => (
            <div key={hat.id} className="gallery-item bg-card rounded-lg overflow-hidden shadow-lg" data-testid={`hat-card-${hat.id}`}>
              <div className="aspect-square relative overflow-hidden">
                <img 
                  src={hat.imageUrl} 
                  alt={hat.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                />
                {hat.tags?.includes('best-seller') && (
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    Best Seller
                  </div>
                )}
                {hat.tags?.includes('new') && (
                  <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    New
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2" data-testid={`hat-name-${hat.id}`}>
                  {hat.name}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid={`hat-description-${hat.id}`}>
                  {hat.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary" data-testid={`hat-price-${hat.id}`}>
                    ${hat.price}
                  </span>
                  <button 
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                    data-testid={`button-view-details-${hat.id}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
