import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "@/i18n/context";
import { localePath } from "@/i18n/utils";
import { colors } from "@/lib/colors";
import { SECTION_IDS } from "@/lib/sections";
import { socialLinks } from "@/lib/social";
import logoImage from "/logo.webp";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Button } from "./ui/button";

interface MenuItem {
  label: string;
  color: string;
  id: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrollOpacity, setScrollOpacity] = useState<number>(0);
  const navigate = useNavigate();
  const { locale, t } = useTranslation();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const next = Math.min(window.scrollY / 100, 1);
        setScrollOpacity((prev) => (next === prev ? prev : next));
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const focusable = [
        toggleRef.current,
        ...menuRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      ].filter(Boolean) as HTMLElement[];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeMenu]);

  const handleSectionClick = (item: MenuItem) => {
    setIsOpen(false);
    if (item.id) {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate({ to: localePath("/", locale), hash: item.id });
      }
    }
  };

  const menuItems: MenuItem[] = [
    {
      label: t.nav.aboutUs,
      id: SECTION_IDS.aboutUs,
      color: colors.primary,
    },
    {
      label: t.nav.workshops,
      id: SECTION_IDS.workshops,
      color: colors.accent,
    },
    {
      label: t.nav.videos,
      id: SECTION_IDS.videos,
      color: colors.purple,
    },
    {
      label: t.nav.contact,
      id: SECTION_IDS.contact,
      color: colors.secondary,
    },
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
            to={localePath("/", locale)}
            className="hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
          >
            <img
              src={logoImage}
              alt="Informatici di Quartiere"
              width={56}
              height={56}
              loading="eager"
              decoding="async"
              className="w-10 h-10 md:w-14 md:h-14 rounded-full border-2 border-black object-cover"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {menuItems.map((item) => (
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
            ))}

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
              <LanguageSwitcher />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            ref={toggleRef}
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-muted"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.openMenu}
            className="md:hidden pb-4 animate-in slide-in-from-top border-t-2 border-border mt-2 bg-white"
          >
            <div className="flex flex-col gap-2 pt-4">
              {menuItems.map((item) => (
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
              ))}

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
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
