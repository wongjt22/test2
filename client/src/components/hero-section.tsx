import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  const scrollToCollection = () => {
    const element = document.getElementById('collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToStory = () => {
    const element = document.getElementById('story');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      className="relative h-screen hero-parallax flex items-center justify-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
      }}
      data-testid="hero-section"
    >
      <div className="text-center text-white max-w-4xl px-6">
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight fade-in" data-testid="hero-title">
          Crafted with <span className="text-accent">Precision</span>,<br />
          Worn with <span className="text-accent">Pride</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed fade-in stagger-1" data-testid="hero-description">
          Discover our collection of handcrafted premium hats, where traditional techniques meet modern elegance
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in stagger-2">
          <button 
            onClick={scrollToCollection}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors"
            data-testid="button-explore-collection"
          >
            Explore Collection
          </button>
          <button 
            onClick={scrollToStory}
            className="border-2 border-white text-white hover:bg-white hover:text-foreground px-8 py-4 rounded-lg font-semibold transition-colors"
            data-testid="button-our-story"
          >
            Our Story
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ChevronDown size={32} />
      </div>
    </section>
  );
}
