import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./language-switcher";
import { MorphText } from "./morph-text";
import { useEffect, useState } from "react";
import logo from "@/assets/panelradient-logo.asset.json";

export function SiteNav() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items: { to: string; key: string }[] = [
    { to: "/how-it-works", key: "howItWorks" },
    { to: "/technology", key: "technology" },
    { to: "/applications", key: "applications" },
    { to: "/projects", key: "projects" },
    { to: "/blog", key: "blog" },
    { to: "/configurator", key: "configurator" },
    { to: "/contact", key: "contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/70 backdrop-blur-xl border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3 lg:px-10">
        <Link to="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 p-1 ring-1 ring-accent/30 shadow-[0_4px_24px_-8px_rgba(199,167,108,0.5)]">
            <img src={logo.url} alt="Panel Radiant" className="h-full w-full object-contain" />
          </div>
          <div className="leading-none">
            <div className="font-display text-base tracking-wide text-foreground">PANEL RADIANT</div>
            <div className="text-[9px] uppercase tracking-[0.3em] text-accent/70">invisible climate</div>
          </div>
        </Link>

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

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            to="/contact"
            className="hidden rounded-full border border-accent/70 bg-accent/10 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-accent transition-all hover:bg-accent hover:text-accent-foreground sm:inline-flex"
          >
            <MorphText text={t("nav.quote")} duration={500} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
