export default function BrandStory() {
  return (
    <section id="story" className="py-20 bg-muted" data-testid="brand-story">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8" data-testid="story-title">
              Our Heritage
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p data-testid="story-paragraph-1">
                Founded in 1892, Artisan Hattery has been the epitome of traditional hat-making excellence for over a century. Our story began in a small workshop in London, where master craftsman Edmund Hattery perfected techniques passed down through generations.
              </p>
              <p data-testid="story-paragraph-2">
                Today, we continue this legacy with the same dedication to quality and attention to detail that made us renowned worldwide. Every hat tells a story of artisanal skill, premium materials, and timeless design.
              </p>
              <p data-testid="story-paragraph-3">
                From the sourcing of the finest felts and leathers to the final hand-finished details, each piece represents our unwavering commitment to excellence and the art of hat making.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-3 gap-8">
              <div className="text-center" data-testid="stat-years">
                <div className="text-3xl font-bold text-primary mb-2">130+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Years of Craft</div>
              </div>
              <div className="text-center" data-testid="stat-hats">
                <div className="text-3xl font-bold text-primary mb-2">50k+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Hats Crafted</div>
              </div>
              <div className="text-center" data-testid="stat-countries">
                <div className="text-3xl font-bold text-primary mb-2">25</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Countries Served</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img 
                src="https://pixabay.com/get/g697876f8834fe516c9224bff96c5c6fc9b77f088ffae22f806d23196ef8e2dead97c0b6d9669076402485a47f8c1c8376c34008072943f3b5744a41f6d27546e_1280.jpg" 
                alt="Historic hat making workshop" 
                className="rounded-lg shadow-lg w-full h-48 object-cover"
                data-testid="image-workshop"
              />
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=600" 
                alt="Master craftsman at work" 
                className="rounded-lg shadow-lg w-full h-64 object-cover"
                data-testid="image-craftsman"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img 
                src="https://pixabay.com/get/gdbeb21a6c1012a74da5307a7c059cde433c67bb965ebd7e07a2d69daa180931c5c2ad189168db5e2d7e4ba258f4e483db808136e2a9b69758a8ba5d2db7afe7a_1280.jpg" 
                alt="Traditional hat making tools" 
                className="rounded-lg shadow-lg w-full h-64 object-cover"
                data-testid="image-tools"
              />
              <img 
                src="https://pixabay.com/get/gae9b5aac4fa0916cee7bd4ad2955c3d165a21ff0aa613946d5bd3ceb8bc51f8e2a8c8c94db29339a11b63dc95d03e2d90ddb452cb1df4c9508061a1349b87170_1280.jpg" 
                alt="Original Artisan Hattery storefront" 
                className="rounded-lg shadow-lg w-full h-48 object-cover"
                data-testid="image-storefront"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
