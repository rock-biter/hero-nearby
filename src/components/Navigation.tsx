import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { socialLinks } from "@/lib/social";
import logoImage from "/logo.webp";
import { Button } from "./ui/button";

interface MenuItem {
  label: string;
  color: string;
  id?: string;
  href?: string;
}

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrollOpacity, setScrollOpacity] = useState<number>(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const opacity = Math.min(scrollPosition / 100, 1);
      setScrollOpacity(opacity);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSectionClick = (item: MenuItem) => {
    setIsOpen(false);
    if (item.id) {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate({ to: "/", hash: item.id });
      }
    }
  };

  const menuItems: MenuItem[] = [
    { label: "CHI SIAMO", id: "chi-siamo", color: "rgb(239, 68, 68)" },
    { label: "WORKSHOP", id: "workshop", color: "rgb(234, 179, 8)" },
    { label: "VIDEO", id: "video", color: "rgb(139, 92, 246)" },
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
          <Link
            to="/"
            className="hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
          >
            <img
              src={logoImage}
              alt="Informatici di Quartiere"
              width={56}
              height={56}
              className="w-10 h-10 md:w-14 md:h-14 rounded-full border-2 border-black object-cover"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {menuItems.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="group relative px-3 lg:px-6 py-3 font-display text-xl lg:text-3xl uppercase whitespace-nowrap hover:bg-muted border-2 border-transparent hover:border-foreground transition-all"
                >
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  key={item.label}
                  onClick={() => handleSectionClick(item)}
                  className="group relative px-3 lg:px-6 py-3 font-display text-xl lg:text-3xl uppercase whitespace-nowrap hover:bg-muted border-2 border-transparent hover:border-foreground transition-all"
                >
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="relative z-10">{item.label}</span>
                </button>
              ),
            )}

            {/* Social links */}
            <div className="flex items-center gap-1 ml-2 pl-4 border-l-2 border-foreground/10">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-foreground/70 hover:text-foreground transition-colors"
                  aria-label={social.label}
                >
                  <span className="w-5 h-5 block">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-muted"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-in slide-in-from-top border-t-2 border-border mt-2 bg-white">
            <div className="flex flex-col gap-2 pt-4">
              {menuItems.map((item) =>
                item.href ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className="relative text-left px-6 py-4 font-display text-sm uppercase hover:bg-muted border-2 border-transparent hover:border-foreground transition-all overflow-hidden block"
                  >
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="pl-4">{item.label}</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    key={item.label}
                    onClick={() => handleSectionClick(item)}
                    className="relative text-left px-6 py-4 font-display text-sm uppercase hover:bg-muted border-2 border-transparent hover:border-foreground transition-all overflow-hidden"
                  >
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="pl-4">{item.label}</span>
                  </button>
                ),
              )}

              {/* Social links */}
              <div className="flex items-center gap-3 px-6 pt-4 mt-2 border-t-2 border-border">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-foreground/70 hover:text-foreground transition-colors"
                    aria-label={social.label}
                  >
                    <span className="w-5 h-5 block">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
