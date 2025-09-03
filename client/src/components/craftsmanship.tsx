import { Scissors, Flame, Hand, Gem, Clock, GraduationCap, Award } from "lucide-react";

export default function Craftsmanship() {
  return (
    <section id="craftsmanship" className="py-20 bg-background" data-testid="craftsmanship">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6" data-testid="craftsmanship-title">
            The Art of Craftsmanship
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every hat undergoes a meticulous 47-step process, combining traditional techniques with modern precision
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center fade-in stagger-1" data-testid="process-selection">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Scissors className="text-primary text-2xl" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Selection</h3>
            <p className="text-muted-foreground">Hand-selecting the finest materials from trusted suppliers worldwide</p>
          </div>

          <div className="text-center fade-in stagger-2" data-testid="process-shaping">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Flame className="text-primary text-2xl" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Shaping</h3>
            <p className="text-muted-foreground">Using steam and traditional wooden blocks to create the perfect form</p>
          </div>

          <div className="text-center fade-in stagger-3" data-testid="process-finishing">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Hand className="text-primary text-2xl" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Finishing</h3>
            <p className="text-muted-foreground">Meticulous hand-finishing with attention to every detail</p>
          </div>

          <div className="text-center fade-in stagger-4" data-testid="process-quality">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Gem className="text-primary text-2xl" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground mb-4">Quality Check</h3>
            <p className="text-muted-foreground">Rigorous inspection to ensure perfection before delivery</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Hat shaping process with traditional tools" 
              className="rounded-lg shadow-lg w-full"
              data-testid="craftsmanship-image"
            />
          </div>
          <div>
            <h3 className="font-serif text-3xl font-bold text-foreground mb-6" data-testid="traditional-modern-title">
              Traditional Meets Modern
            </h3>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p data-testid="craftsmanship-description-1">
                Our master craftsmen combine centuries-old techniques with modern innovations to create hats that are both timeless and contemporary. Each artisan undergoes years of training to perfect their craft.
              </p>
              <p data-testid="craftsmanship-description-2">
                From the initial design sketch to the final quality inspection, every step is performed with the utmost care and precision. We believe that true luxury lies in the details that others overlook.
              </p>
            </div>
            
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2" data-testid="craft-time">
                <Clock className="text-primary" />
                <span className="text-muted-foreground">72 hours per hat</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="craft-masters">
                <GraduationCap className="text-primary" />
                <span className="text-muted-foreground">Master craftsmen</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="craft-quality">
                <Award className="text-primary" />
                <span className="text-muted-foreground">Award-winning quality</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
