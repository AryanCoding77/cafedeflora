import warehouseImage from "@/assets/warehouse-interior.jpg";

const AmbianceSection = () => {
  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${warehouseImage})` }}
      >
        <div className="absolute inset-0 bg-primary/30" />
      </div>

      {/* Content Overlay */}
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="text-center max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-handwritten font-bold text-background mb-6 drop-shadow-2xl">
            Where industrial meets intimate.
            <br />
            Where conversations meet espresso.
          </h2>
          <p className="text-lg md:text-xl text-background/90 font-menu tracking-wider drop-shadow-lg">
            SUNLIT WAREHOUSE • RECLAIMED WOOD • COPPER ACCENTS
          </p>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default AmbianceSection;
