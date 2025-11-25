import { Coffee, Droplets, Flame, Waves, Heart, Sparkles } from "lucide-react";

const ritualSteps = [
  { icon: Coffee, label: "BEAN", color: "text-primary" },
  { icon: Sparkles, label: "GRIND", color: "text-accent" },
  { icon: Flame, label: "TAMP", color: "text-primary" },
  { icon: Droplets, label: "EXTRACT", color: "text-accent" },
  { icon: Waves, label: "STEAM", color: "text-primary" },
  { icon: Heart, label: "POUR", color: "text-accent" },
];

const CoffeeRitualSection = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-handwritten font-bold text-primary mb-2">
            The Ritual
          </h3>
          <p className="text-sm text-muted-foreground font-menu tracking-wider">
            EVERY CUP, A CEREMONY
          </p>
        </div>

        {/* Horizontal Scroller */}
        <div className="flex items-center justify-center gap-8 md:gap-12 overflow-x-auto pb-4 scrollbar-hide">
          {ritualSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="flex flex-col items-center gap-3 min-w-[80px]">
                <div className="relative">
                  <div
                    className={`w-16 h-16 rounded-full bg-background shadow-soft flex items-center justify-center ${step.color} hover:scale-110 transition-transform duration-300 cursor-pointer`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>
                  {index < ritualSteps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 left-full w-12 h-0.5 bg-border transform -translate-y-1/2" />
                  )}
                </div>
                <span className="text-xs font-menu tracking-wider text-foreground/80">
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoffeeRitualSection;
