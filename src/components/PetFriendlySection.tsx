import { Coffee, Heart, Sparkles } from "lucide-react";
import latteImage from "@/assets/latte-art.jpg";
import { Button } from "@/components/ui/button";

const PetFriendlySection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Coffee className="w-10 h-10 text-accent" />
              <h2 className="text-5xl font-handwritten font-bold text-primary">
                Craft & Community
              </h2>
            </div>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              At Cafe De Flora, every cup is an invitation to slow down. From the
              first pour to the last sip, we focus on craft, comfort, and the
              conversations that happen in between.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-primary mb-1">Signature Pours</h4>
                  <p className="text-sm text-muted-foreground">
                    Single-origin coffees, slow brews, and barista-crafted classics.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Heart className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-primary mb-1">All-Day Brunch</h4>
                  <p className="text-sm text-muted-foreground">
                    Seasonal plates, flaky pastries, and comfort food done the Café way.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-primary mb-1">Cozy Corners</h4>
                  <p className="text-sm text-muted-foreground">
                    Sunlit nooks, shared tables, and quiet spots for working or unwinding.
                  </p>
                </div>
              </div>
            </div>

            <Button className="rounded-full bg-primary hover:bg-accent text-primary-foreground shadow-copper">
              Learn More About Us
            </Button>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-warm hover-lift">
              <img
                src={latteImage}
                alt="Barista pouring latte art at Cafe De Flora in a warm, industrial-inspired café setting"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Decorative accent */}
            <Sparkles className="absolute -top-6 -left-6 w-12 h-12 text-accent/20 rotate-12" />
            <Sparkles className="absolute -bottom-6 -right-6 w-16 h-16 text-accent/20 -rotate-12" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PetFriendlySection;
