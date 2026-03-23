import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import logoImage from "/logo.jpeg";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrollOpacity, setScrollOpacity] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      // Calculate opacity: fully transparent at top (0), fully opaque at 200px
      const opacity = Math.min(scrollPosition / 100, 1);
      setScrollOpacity(opacity);
    };

    window.addEventListener("scroll", handleScroll);
    // Call once to set initial state
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const menuItems = [
    { label: "CHI SIAMO", id: "chi-siamo", color: "rgb(239, 68, 68)" },
    { label: "WORKSHOP", id: "workshop", color: "rgb(234, 179, 8)" },
    { label: "CONTATTI", id: "contatti", color: "rgb(59, 130, 246)" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b-4 transition-all duration-300"
      style={{
        backgroundColor: `rgba(255, 255, 255, ${
          0.95 * (isOpen ? 1 : scrollOpacity)
        })`,
        borderColor: `rgba(0, 0, 0, ${0.2 * scrollOpacity})`,
        boxShadow:
          scrollOpacity > 0
            ? `4px 4px 0px rgba(0, 0, 0, ${0.1 * scrollOpacity})`
            : "none",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo - pixel art style */}
          <a
            href="/"
            className="hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
          >
            <img
              src={logoImage}
              alt="Logo"
              className="w-10 h-10 md:w-14 md:h-14 rounded-full border-2 border-black object-cover"
            />
          </a>

          {/* Desktop Menu - pixel art style */}
          <div className="hidden md:flex items-center gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="group relative px-6 py-3 font-display text-3xl uppercase hover:bg-muted border-2 border-transparent hover:border-foreground transition-all"
              >
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: item.color }}
                />
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden   hover:bg-muted"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-in slide-in-from-top border-t-2 border-border mt-2 bg-white">
            <div className="flex flex-col gap-2 pt-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="relative text-left px-6 py-4 font-display text-sm uppercase hover:bg-muted border-2 border-transparent hover:border-foreground transition-all overflow-hidden"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="pl-4">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
