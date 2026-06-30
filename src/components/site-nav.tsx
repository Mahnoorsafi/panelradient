import { Link, useRouterState } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./language-switcher";
import { MorphText } from "./morph-text";
import { useEffect, useState } from "react";
import { X, Menu, ArrowRight } from "lucide-react";

export function SiteNav() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useRouterState({ select: (s) => s.location.pathname });

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [location]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items: { to: string; key: string }[] = [
    { to: "/how-it-works", key: "howItWorks" },
    { to: "/technology", key: "technology" },
    { to: "/projects", key: "projects" },
    { to: "/blog", key: "blog" },
    { to: "/configurator", key: "configurator" },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? "bg-background/95 backdrop-blur-xl border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3 lg:px-10">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 p-1 ring-1 ring-accent/30 shadow-[0_4px_24px_-8px_rgba(199,167,108,0.5)]">
              <img src="/logo.png" alt="PanelRadient" className="h-full w-full object-contain" />
            </div>
            <div className="leading-none">
              <div className="font-display text-base tracking-wide text-foreground">PANEL RADIANT</div>
              <div className="text-[9px] uppercase tracking-[0.3em] text-accent/70">invisible climate</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-7 lg:flex">
            {items.map((it) => (
              <li key={it.to}>
                <Link
                  to={it.to}
                  className="text-[11px] uppercase tracking-[0.22em] text-foreground/70 transition-colors hover:text-accent"
                  activeProps={{ className: "text-accent" }}
                >
                  <MorphText text={t(`nav.${it.key}`)} duration={500} />
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />

            {/* Desktop CTA */}
            <Link
              to="/contact"
              className="hidden rounded-full border border-accent/70 bg-accent/10 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-accent transition-all hover:bg-accent hover:text-accent-foreground lg:inline-flex"
            >
              <MorphText text={t("nav.quote")} duration={500} />
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 bg-surface/60 text-foreground/70 transition-colors hover:border-accent/50 hover:text-accent lg:hidden"
            >
              {menuOpen
                ? <X className="h-5 w-5" />
                : <Menu className="h-5 w-5" />
              }
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu — full-screen overlay that slides down */}
      <div
        className={`fixed inset-x-0 top-0 z-40 flex flex-col bg-background/98 backdrop-blur-2xl transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
        style={{ paddingTop: "4.5rem" /* clear the header bar */ }}
      >
        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto px-6 py-8">
          <ul className="space-y-1">
            {items.map((it, i) => (
              <li
                key={it.to}
                style={{ transitionDelay: menuOpen ? `${i * 45}ms` : "0ms" }}
                className={`transition-all duration-300 ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"}`}
              >
                <Link
                  to={it.to}
                  className="flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-display tracking-wide text-foreground/80 transition-all hover:bg-surface hover:text-accent active:scale-[0.98]"
                  activeProps={{ className: "text-accent bg-accent/5" }}
                >
                  {t(`nav.${it.key}`)}
                  <ArrowRight className="h-4 w-4 opacity-30" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="my-6 h-px bg-border" />

          {/* CTA button */}
          <div
            style={{ transitionDelay: menuOpen ? `${items.length * 45}ms` : "0ms" }}
            className={`transition-all duration-300 ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"}`}
          >
            <Link
              to="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-accent py-4 text-sm font-medium uppercase tracking-[0.22em] text-primary-foreground transition-all hover:shadow-[0_10px_40px_-10px_rgba(199,167,108,0.6)] active:scale-[0.98]"
            >
              {t("nav.quote")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </nav>

        {/* Bottom bar with address */}
        <div className="border-t border-border px-6 py-5">
          <div className="text-[10px] uppercase tracking-[0.25em] text-foreground/30 mb-1">PanelRadient</div>
          <div className="text-xs text-foreground/50">Str. Principatele Unite, Nr. 18, Oradea · +40 744 956 730</div>
        </div>
      </div>

      {/* Backdrop for closing */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
