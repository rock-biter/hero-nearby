import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  const menuItems = [
    { label: "HOME", id: "home" },
    { label: "CHI SIAMO", id: "chi-siamo" },
    { label: "WORKSHOP", id: "workshop" },
    { label: "CONTATTI", id: "contatti" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-t-0 border-l-0 border-r-0 border-black comic-shadow">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="hover:scale-110 transition-transform"
          >
            <img
              src="/src/assets/logo.png"
              alt="Logo"
              className="h-12 md:h-20 w-auto"
            />
          </button>

          {/* Desktop Menu - Bold RAW style buttons */}
          <div className="hidden md:flex items-center gap-3">
            {menuItems.map((item, index) => {
              const colors = [
                "bg-[#E91E63] hover:bg-[#C2185B] text-white", // Pink
                "bg-accent hover:bg-yellow-400 text-black", // Yellow
                "bg-[#1E3A8A] hover:bg-[#1E40AF] text-white", // Blue
                "bg-black hover:bg-gray-800 text-white", // Black
              ];
              return (
                <Button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-comic text-lg comic-border border-black comic-shadow hover:scale-105 transition-all uppercase px-6 py-3 ${colors[index]}`}
                >
                  {item.label}
                </Button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden comic-border border-black border-2 hover:bg-accent bg-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-in slide-in-from-top">
            <div className="flex flex-col gap-3">
              {menuItems.map((item, index) => {
                const colors = [
                  "bg-[#E91E63] hover:bg-[#C2185B] text-white",
                  "bg-accent hover:bg-yellow-400 text-black",
                  "bg-[#1E3A8A] hover:bg-[#1E40AF] text-white",
                  "bg-black hover:bg-gray-800 text-white",
                ];
                return (
                  <Button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`font-comic text-lg comic-border border-black comic-shadow hover:scale-105 transition-all uppercase w-full justify-center py-6 ${colors[index]}`}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
