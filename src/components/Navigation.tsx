import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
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
  type: "section" | "page";
  id?: string;
  to?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isSocialOpen, setIsSocialOpen] = useState<boolean>(false);
  const [scrollOpacity, setScrollOpacity] = useState<number>(0);
  const navigate = useNavigate();
  const { locale, t } = useTranslation();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const socialMenuRef = useRef<HTMLDivElement>(null);
  const socialButtonRef = useRef<HTMLButtonElement>(null);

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

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setIsSocialOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen && !isSocialOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isOpen) {
          closeMenu();
          toggleRef.current?.focus();
        } else if (isSocialOpen) {
          setIsSocialOpen(false);
          socialButtonRef.current?.focus();
        }
        return;
      }
      if (!isOpen || e.key !== "Tab" || !menuRef.current) return;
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
  }, [isOpen, isSocialOpen, closeMenu]);

  useEffect(() => {
    if (!isSocialOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (socialMenuRef.current?.contains(target)) return;
      if (socialButtonRef.current?.contains(target)) return;
      setIsSocialOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isSocialOpen]);

  useEffect(() => {
    if (!isOpen) return;
    setIsSocialOpen(false);
  }, [isOpen]);

  const handleSectionClick = (item: Extract<MenuItem, { type: "section" }>) => {
    closeMenu();
    if (!item.id) return;
    const element = document.getElementById(item.id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate({ to: localePath("/", locale), hash: item.id });
    }
  };

  const primaryNavItems: MenuItem[] = [
    {
      label: t.nav.aboutUs,
      type: "section",
      id: SECTION_IDS.aboutUs,
      color: colors.primary,
    },
    {
      label: t.nav.workshops,
      type: "section",
      id: SECTION_IDS.workshops,
      color: colors.accent,
    },
    {
      label: t.nav.videos,
      type: "section",
      id: SECTION_IDS.videos,
      color: colors.purple,
    },
    {
      label: t.nav.contact,
      type: "section",
      id: SECTION_IDS.contact,
      color: colors.secondary,
    },
  ];

  const navSurfaceOpacity = isOpen || isSocialOpen ? 1 : scrollOpacity;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b-4 transition-all duration-300"
      style={{
        backgroundColor: `rgba(255, 255, 255, ${0.95 * navSurfaceOpacity})`,
        borderColor: `rgba(0, 0, 0, ${0.2 * navSurfaceOpacity})`,
        boxShadow:
          navSurfaceOpacity > 0
            ? `4px 4px 0px rgba(0, 0, 0, ${0.1 * navSurfaceOpacity})`
            : "none",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-4 h-20">
          <Link
            to={localePath("/", locale)}
            onClick={closeMenu}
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
          <div className="hidden md:flex flex-1 min-w-0 items-center justify-between gap-4 lg:gap-6">
            <div className="flex min-w-0 flex-1 items-center justify-center gap-1 lg:gap-2 xl:gap-3">
              {primaryNavItems.map((item) =>
                item.type === "section" ? (
                  <button
                    type="button"
                    key={item.label}
                    onClick={() => handleSectionClick(item)}
                    className="group relative px-2 lg:px-4 xl:px-6 py-3 font-display text-lg lg:text-2xl xl:text-3xl uppercase whitespace-nowrap hover:bg-muted border-2 border-transparent hover:border-foreground transition-all"
                  >
                    <div
                      className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="relative z-10">{item.label}</span>
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to ?? localePath("/progress", locale)}
                    onClick={closeMenu}
                    className="group relative px-2 lg:px-4 xl:px-6 py-3 font-display text-lg lg:text-2xl xl:text-3xl uppercase whitespace-nowrap hover:bg-muted border-2 border-transparent hover:border-foreground transition-all"
                  >
                    <div
                      className="absolute bottom-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                ),
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2 lg:gap-3 border-l-2 border-foreground/10 pl-3 lg:pl-4">
              <div className="relative">
                <button
                  type="button"
                  ref={socialButtonRef}
                  onClick={() => setIsSocialOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-3 lg:px-4 py-2.5 font-display text-xs lg:text-sm uppercase tracking-[0.14em] border-2 border-black bg-white hover:bg-muted transition-all"
                  aria-haspopup="true"
                  aria-expanded={isSocialOpen}
                  aria-controls="desktop-social-menu"
                >
                  {t.nav.followUs}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      isSocialOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isSocialOpen && (
                  <div
                    ref={socialMenuRef}
                    id="desktop-social-menu"
                    className="absolute right-0 top-full mt-3 w-64 border-4 border-black bg-white p-3 shadow-[6px_6px_0px_black]"
                  >
                    <div className="mb-2 px-2 font-display text-xs uppercase tracking-[0.18em] text-foreground/60">
                      {t.nav.followUs}
                    </div>
                    <div className="flex flex-col gap-1">
                      {socialLinks.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 border-2 border-transparent px-3 py-2 hover:border-foreground hover:bg-muted transition-all"
                          aria-label={social.label}
                        >
                          <span className="w-4 h-4 block shrink-0">
                            {social.icon}
                          </span>
                          <span className="font-bold text-sm uppercase tracking-wide">
                            {social.label}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <LanguageSwitcher className="px-2.5 lg:px-3 py-2.5 text-xs lg:text-sm" />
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
              <div>
                <div className="px-6 pb-1 font-display text-[11px] uppercase tracking-[0.22em] text-foreground/60">
                  {t.nav.explore}
                </div>
                {primaryNavItems.map((item) =>
                  item.type === "section" ? (
                    <button
                      type="button"
                      key={item.label}
                      onClick={() => handleSectionClick(item)}
                      className="relative block w-full text-left px-6 py-4 font-display text-sm uppercase hover:bg-muted border-2 border-transparent hover:border-foreground transition-all overflow-hidden"
                    >
                      <div
                        className="absolute left-0 top-0 bottom-0 w-1"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="pl-4">{item.label}</span>
                    </button>
                  ) : null,
                )}
              </div>

              <div className="mt-2 border-t-2 border-border pt-4">
                <div className="px-6 pb-2 font-display text-[11px] uppercase tracking-[0.22em] text-foreground/60">
                  {t.nav.followUs}
                </div>
                <div className="flex flex-col gap-1">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeMenu}
                      className="flex items-center gap-3 px-6 py-3 border-2 border-transparent hover:border-foreground hover:bg-muted transition-all"
                      aria-label={social.label}
                    >
                      <span className="w-5 h-5 block shrink-0">
                        {social.icon}
                      </span>
                      <span className="font-bold text-sm uppercase tracking-wide">
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-2 border-t-2 border-border pt-4 px-6">
                <LanguageSwitcher className="inline-flex px-3 py-2 text-sm" />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
