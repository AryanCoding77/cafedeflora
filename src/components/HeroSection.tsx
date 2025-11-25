import heroImage from "@/assets/hero-espresso.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Artisan espresso being poured with beautiful crema in a ceramic cup at Cafe De Flora café"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/20 to-primary/60" />
      </div>

      {/* Steam Effect Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-32 h-32 bg-background/10 rounded-full blur-3xl animate-steam" />
        <div className="absolute top-1/2 right-1/3 w-40 h-40 bg-background/10 rounded-full blur-3xl animate-steam" style={{ animationDelay: "1s" }} />
      </div>

      {/* Hero Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-handwritten font-bold text-background mb-4 animate-pour drop-shadow-2xl">
          COFFEE.
          <br />
          CROFFLES.
          <br />
          CANINES.
        </h1>
        <p className="text-xl md:text-2xl font-menu text-background/90 mb-8 tracking-wider drop-shadow-lg">
          Santushti's Cozy Neighborhood Café
        </p>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-background/60 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-background/60 rounded-full mt-2 animate-steam" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
