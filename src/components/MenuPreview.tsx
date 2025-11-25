import { Coffee, Croissant, Cake, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import latteImage from "@/assets/latte-art.jpg";
import croffleImage from "@/assets/croffle-dessert.jpg";
import brunchImage from "@/assets/brunch-plate.jpg";

const menuCategories = [
  {
    title: "Coffee",
    icon: Coffee,
    image: latteImage,
    description: "Artisan espresso & pour-overs",
  },
  {
    title: "Brunch",
    icon: Croissant,
    image: brunchImage,
    description: "European-inspired plates",
  },
  {
    title: "Desserts",
    icon: Cake,
    image: croffleImage,
    description: "Signature croffles & pastries",
  },
  {
    title: "Seasonal Specials",
    icon: Sparkles,
    image: brunchImage,
    description: "Limited-time pours & chef specials",
  },
];

const MenuPreview = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-handwritten font-bold text-primary mb-4">
            Our Menu
          </h2>
          <p className="text-lg text-muted-foreground font-menu tracking-wider">
            CRAFTED WITH CARE, SERVED WITH SOUL
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {menuCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group relative overflow-hidden rounded-lg shadow-warm hover-lift cursor-pointer"
                onClick={() => navigate("/menu")}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Polaroid-style card */}
                <div className="bg-card p-3">
                  <div className="relative aspect-square overflow-hidden rounded-sm mb-3">
                    <img
                      src={category.image}
                      alt={`${category.title} menu items at Cafe De Flora including ${category.description}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Handwritten label */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Icon className="w-5 h-5 text-accent group-hover:animate-wiggle" />
                      <h3 className="text-2xl font-handwritten font-bold text-primary">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>

                  {/* Virtual tape effect */}
                  <div className="absolute top-2 right-2 w-12 h-6 bg-muted/40 backdrop-blur-sm transform rotate-12 rounded-sm" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            onClick={() => navigate("/menu")}
            size="lg"
            className="rounded-full bg-primary hover:bg-accent shadow-copper text-lg px-8 py-6"
          >
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
