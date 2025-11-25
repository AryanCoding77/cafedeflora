import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { MapPin, Clock, Phone, Mail, Navigation as NavigationIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import warehouseImage from "@/assets/warehouse-interior.jpg";

const Visit = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-24 pb-20">
        {/* Header */}
        <section className="py-16 px-4 bg-gradient-warm text-primary-foreground text-center">
          <h1 className="text-5xl md:text-7xl font-handwritten font-bold mb-4">
            Visit Us
          </h1>
          <p className="text-lg font-menu tracking-wider">
            FIND YOUR WAY TO THE WAREHOUSE
          </p>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Contact Info */}
            <div>
              <h2 className="text-4xl font-handwritten font-bold text-primary mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">Location</h3>
                    <p className="text-muted-foreground">
                      Shop No-24 25, Santushti Shopping Complex<br />
                      Opp. Samrat Hotel<br />
                      New Delhi, Delhi 11002
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={() => window.open("https://maps.google.com", "_blank")}
                    >
                      <NavigationIcon className="w-4 h-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">Hours</h3>
                    <div className="text-muted-foreground space-y-1">
                      <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
                      <p>Saturday - Sunday: 9:00 AM - 9:00 PM</p>
                      <p className="text-sm text-accent mt-2">Slow mornings, late-night conversations.</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">Phone</h3>
                    <a
                      href="tel:+918882927513"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      08882927513
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">Email</h3>
                    <a
                      href="mailto:support@cafedeflora.com"
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      support@cafedeflora.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Reserve Button */}
              <div className="mt-8 p-6 bg-card rounded-lg shadow-warm">
                <h3 className="text-2xl font-handwritten font-bold text-primary mb-2">
                  Reserve a Table
                </h3>
                <p className="text-muted-foreground mb-4">
                  Planning to bring a group or your furry friend? Book ahead to ensure we have space!
                </p>
                <Button className="w-full rounded-full bg-primary hover:bg-accent shadow-copper">
                  Make a Reservation
                </Button>
              </div>
            </div>

            {/* Right: Map & Space */}
            <div className="space-y-6">
              {/* Map Placeholder */}
              <div className="bg-card rounded-lg shadow-warm overflow-hidden h-[400px]">
                <div className="relative w-full h-full bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground font-menu tracking-wider">
                      MAP VIEW
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Shop No-24 25, Santushti Shopping Complex, opp. Samrat Hotel, New Delhi, Delhi 11002
                    </p>
                  </div>
                </div>
              </div>

              {/* The Space Gallery */}
              <div className="bg-card rounded-lg shadow-warm overflow-hidden">
                <img
                  src={warehouseImage}
                  alt="Café Dori warehouse interior with industrial design, natural light streaming through large windows, reclaimed wood tables and copper accents"
                  className="w-full h-[300px] object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-handwritten font-bold text-primary mb-2">
                    The Space
                  </h3>
                  <p className="text-muted-foreground">
                    A converted warehouse with soaring ceilings, natural light flooding through 
                    industrial windows, and a blend of reclaimed wood and copper accents. 
                    Perfect for coffee, conversation, and canines.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Visit;
