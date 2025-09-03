import { Leaf, Handshake, Award } from "lucide-react";

export default function MaterialsSourcing() {
  return (
    <section className="py-20 bg-muted" data-testid="materials-sourcing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="materials-title">
            Premium Materials
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We source only the finest materials from ethical suppliers worldwide, ensuring both quality and sustainability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center" data-testid="material-felt">
            <img 
              src="https://pixabay.com/get/ga4f786ff89c2a72fb4ec5f321f8a6e2e6067b487c0770b59a96c050221fa74ad5f280f590b8a62f3e812c810c27248d90e9b0eab7e39e92859272a51cf2b4668_1280.jpg" 
              alt="Premium felt material texture" 
              className="rounded-lg shadow-lg w-full h-48 object-cover mb-6" 
            />
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Premium Felt</h3>
            <p className="text-muted-foreground">
              Sourced from the finest rabbit and beaver fur, our felt is processed using traditional methods that have remained unchanged for centuries.
            </p>
          </div>

          <div className="text-center" data-testid="material-leather">
            <img 
              src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
              alt="Premium leather material" 
              className="rounded-lg shadow-lg w-full h-48 object-cover mb-6" 
            />
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Italian Leather</h3>
            <p className="text-muted-foreground">
              Hand-selected full-grain leather from ethical Italian tanneries, vegetable-tanned using sustainable processes.
            </p>
          </div>

          <div className="text-center" data-testid="material-straw">
            <img 
              src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400" 
              alt="Traditional panama straw weave" 
              className="rounded-lg shadow-lg w-full h-48 object-cover mb-6" 
            />
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">Ecuadorian Straw</h3>
            <p className="text-muted-foreground">
              Authentic Toquilla palm straw from Ecuador, hand-woven by skilled artisans using techniques passed down through generations.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-card rounded-lg p-8 md:p-12" data-testid="sustainability-section">
          <div className="text-center">
            <h3 className="font-serif text-3xl font-bold text-foreground mb-6">Sustainable Sourcing</h3>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              We are committed to ethical and sustainable practices throughout our supply chain, ensuring fair wages for artisans and minimal environmental impact.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center" data-testid="sustainability-eco">
                <Leaf className="text-primary text-3xl mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Eco-Friendly</h4>
                <p className="text-muted-foreground text-center">Sustainable materials and production methods</p>
              </div>
              <div className="flex flex-col items-center" data-testid="sustainability-fair-trade">
                <Handshake className="text-primary text-3xl mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Fair Trade</h4>
                <p className="text-muted-foreground text-center">Supporting artisan communities worldwide</p>
              </div>
              <div className="flex flex-col items-center" data-testid="sustainability-certified">
                <Award className="text-primary text-3xl mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Certified</h4>
                <p className="text-muted-foreground text-center">Third-party verified ethical sourcing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
