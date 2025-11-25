import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Coffee, Croissant, Cake, Sparkles } from "lucide-react";
import { useState } from "react";
import latteImage from "@/assets/latte-art.jpg";
import croffleImage from "@/assets/croffle-dessert.jpg";
import brunchImage from "@/assets/brunch-plate.jpg";
import dogImage from "@/assets/dog-friendly.jpg";

const menuData = {
  coffee: [
    { name: "Espresso", price: "₹150", description: "Rich, bold shot", image: latteImage, badge: "STAFF PICK" },
    { name: "Latte", price: "₹220", description: "Smooth & creamy", image: latteImage },
    { name: "Cappuccino", price: "₹200", description: "Perfectly balanced", image: latteImage },
    { name: "Pour Over", price: "₹280", description: "Single origin", image: latteImage, badge: "SPECIALTY" },
  ],
  brunch: [
    { name: "Avocado Toast", price: "₹320", description: "Poached egg, microgreens", image: brunchImage, badge: "STAFF PICK" },
    { name: "Belgian Waffle", price: "₹280", description: "Berries & maple", image: brunchImage },
    { name: "Eggs Benedict", price: "₹380", description: "Hollandaise sauce", image: brunchImage },
    { name: "Granola Bowl", price: "₹260", description: "Greek yogurt & honey", image: brunchImage },
  ],
  desserts: [
    { name: "Croffle", price: "₹240", description: "Signature croissant-waffle", image: croffleImage, badge: "SIGNATURE" },
    { name: "Tiramisu", price: "₹280", description: "Classic Italian", image: croffleImage },
    { name: "Brownie", price: "₹220", description: "Warm & gooey", image: croffleImage },
    { name: "Cheesecake", price: "₹260", description: "Seasonal flavors", image: croffleImage },
  ],
  specials: [
    { name: "Flora House Blend Flight", price: "₹360", description: "Tasting trio of our favorite brews", image: latteImage, badge: "LIMITED" },
    { name: "Weekend Brunch Board", price: "₹520", description: "Shareable board with bakery & brunch picks", image: brunchImage, badge: "FOR TWO" },
    { name: "Croffle Sundae", price: "₹340", description: "Warm croffle with ice cream & toppings", image: croffleImage, badge: "SPECIAL" },
  ],
};

const categories = [
  { id: "coffee", name: "Coffee", icon: Coffee, color: "text-primary" },
  { id: "brunch", name: "Brunch", icon: Croissant, color: "text-accent" },
  { id: "desserts", name: "Desserts", icon: Cake, color: "text-primary" },
  { id: "specials", name: "Seasonal Specials", icon: Sparkles, color: "text-accent" },
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("coffee");

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-24 pb-20">
        {/* Header */}
        <section className="py-16 px-4 bg-gradient-warm text-primary-foreground text-center">
          <h1 className="text-5xl md:text-7xl font-handwritten font-bold mb-4">
            Our Menu
          </h1>
          <p className="text-lg font-menu tracking-wider">
            CRAFTED DAILY WITH LOVE & PRECISION
          </p>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Menu Board */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="sticky top-24 bg-card rounded-lg shadow-warm p-6">
                <h3 className="font-menu text-sm tracking-wider text-muted-foreground mb-4">
                  CATEGORIES
                </h3>
                <ul className="space-y-2">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <li key={category.id}>
                        <button
                          onClick={() => setActiveCategory(category.id)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                            activeCategory === category.id
                              ? "bg-primary text-primary-foreground shadow-copper"
                              : "hover:bg-muted"
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${activeCategory === category.id ? "" : category.color}`} />
                          <span className="font-medium">{category.name}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Menu Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuData[activeCategory as keyof typeof menuData].map((item, index) => (
                  <div
                    key={item.name}
                    className="group relative animate-pour"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {/* Polaroid Card */}
                    <div className="bg-card rounded-lg shadow-soft hover-lift overflow-hidden">
                      <div className="p-3">
                        <div className="relative aspect-square overflow-hidden rounded-sm mb-3">
                          <img
                            src={item.image}
                            alt={`${item.name} - ${item.description} at Cafe De Flora`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          {item.badge && (
                            <div className="absolute top-2 left-2 bg-accent text-primary px-2 py-1 rounded-full text-xs font-bold rotate-[-3deg]">
                              {item.badge}
                            </div>
                          )}
                        </div>

                        {/* Handwritten Label */}
                        <div className="text-center">
                          <h3 className="text-2xl font-handwritten font-bold text-primary mb-1">
                            {item.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {item.description}
                          </p>
                          <div className="inline-block bg-muted px-3 py-1 rounded-full">
                            <span className="font-menu text-sm font-bold text-primary">
                              {item.price}
                            </span>
                          </div>
                        </div>

                        {/* Virtual Tape */}
                        <div className="absolute top-2 right-2 w-12 h-6 bg-muted/40 backdrop-blur-sm transform rotate-12 rounded-sm" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Menu;
