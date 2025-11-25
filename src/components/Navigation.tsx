import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { Coffee, Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-warm" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Coffee className={`w-8 h-8 group-hover:rotate-12 transition-all duration-300 ${
              isHomePage && !isScrolled ? "text-white" : "text-primary"
            }`} />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-pet border-2 border-background" />
          </div>
          <span className={`text-2xl font-handwritten font-bold transition-colors duration-300 ${
            isHomePage && !isScrolled ? "text-white" : "text-primary"
          }`}>
            Cafe De Flora
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            className={`text-sm font-medium transition-colors ${
              isHomePage && !isScrolled ? "text-white/90 hover:text-white" : "text-primary/80 hover:text-primary"
            }`}
            activeClassName={isHomePage && !isScrolled ? "text-white font-semibold" : "text-primary font-semibold"}
          >
            HOME
          </NavLink>
          <NavLink
            to="/menu"
            className={`text-sm font-medium transition-colors ${
              isHomePage && !isScrolled ? "text-white/90 hover:text-white" : "text-primary/80 hover:text-primary"
            }`}
            activeClassName={isHomePage && !isScrolled ? "text-white font-semibold" : "text-primary font-semibold"}
          >
            MENU
          </NavLink>
          <NavLink
            to="/visit"
            className={`text-sm font-medium transition-colors ${
              isHomePage && !isScrolled ? "text-white/90 hover:text-white" : "text-primary/80 hover:text-primary"
            }`}
            activeClassName={isHomePage && !isScrolled ? "text-white font-semibold" : "text-primary font-semibold"}
          >
            VISIT US
          </NavLink>
          
          <a href="tel:+918882927513" className={`flex items-center gap-2 text-sm font-medium transition-colors ${
            isHomePage && !isScrolled ? "text-white/90 hover:text-white" : "text-primary/80 hover:text-primary"
          }`}>
            <Phone className="w-4 h-4" />
            <span>CALL</span>
          </a>

          <Button className="rounded-full bg-primary hover:bg-accent shadow-copper">
            Reserve Table
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className={`md:hidden transition-colors duration-300 ${
            isHomePage && !isScrolled ? "text-white" : "text-primary"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border animate-pour">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            <NavLink
              to="/"
              className="text-lg font-medium text-primary/80 hover:text-primary py-2"
              activeClassName="text-primary font-semibold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              HOME
            </NavLink>
            <NavLink
              to="/menu"
              className="text-lg font-medium text-primary/80 hover:text-primary py-2"
              activeClassName="text-primary font-semibold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              MENU
            </NavLink>
            <NavLink
              to="/visit"
              className="text-lg font-medium text-primary/80 hover:text-primary py-2"
              activeClassName="text-primary font-semibold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              VISIT US
            </NavLink>
            <a href="tel:+918882927513" className="flex items-center gap-2 text-lg font-medium text-primary/80 hover:text-primary py-2">
              <Phone className="w-5 h-5" />
              <span>CALL US</span>
            </a>
            <Button className="rounded-full bg-primary hover:bg-accent shadow-copper w-full">
              Reserve Table
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
