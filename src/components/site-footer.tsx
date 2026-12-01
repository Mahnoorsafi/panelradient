import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { MapPin, Phone, Mail } from "lucide-react";

const SOCIAL = [
  { label: "Facebook", href: "#", svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  { label: "Instagram", href: "#", svg: <><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></> },
  { label: "LinkedIn", href: "#", svg: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></> },
  { label: "YouTube", href: "#", svg: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></> },
];

export function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="relative border-t border-border bg-surface/40 px-6 py-16 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 p-1 ring-1 ring-accent/30">
              <img src="/logo.png" alt="PanelRadient" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-display text-base tracking-wide">PANEL RADIANT</div>
              <div className="text-[9px] uppercase tracking-[0.3em] text-accent/70">invisible climate</div>
            </div>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-foreground/60">{t("footer.tagline")}</p>
          <div className="mt-6 space-y-2 text-sm text-foreground/70">
            <div className="flex items-center gap-2.5"><Phone className="h-3.5 w-3.5 text-accent" /> +40 744 956 730</div>
            <div className="flex items-center gap-2.5"><Mail className="h-3.5 w-3.5 text-accent" /> office@panouriradiantpa.ro</div>
            <div className="flex items-center gap-2.5"><MapPin className="h-3.5 w-3.5 text-accent" /> Str. Principatele Unite, Nr. 18, Oradea, Bihor</div>
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-accent/70">{t("footer.quickLinks")}</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["/how-it-works", "howItWorks"],
              ["/technology", "technology"],
              ["/projects", "projects"],
              ["/blog", "blog"],
              ["/configurator", "configurator"],
            ].map(([to, key]) => (
              <li key={to}>
                <Link to={to as string} className="text-foreground/60 hover:text-accent">
                  {t(`nav.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-accent/70">{t("footer.resources")}</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/panelradiant-consolidated-offer.pdf" target="_blank" rel="noreferrer" className="text-foreground/60 hover:text-accent">{t("footer.brochures")}</a></li>
            <li><a href="/panelradient-brochure.docx" download className="text-foreground/60 hover:text-accent">Panel brochure</a></li>
            <li><a href="/panelradiant-consolidated-offer.pdf" download className="text-foreground/60 hover:text-accent">Consolidated technical offer</a></li>
            <li><Link to="/technology" className="text-foreground/60 hover:text-accent">{t("footer.tech")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-accent/70">{t("footer.follow")}</h4>
          <div className="flex gap-3">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/60 transition-all hover:border-accent hover:text-accent">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{s.svg}</svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1400px] flex-col gap-2 border-t border-border pt-6 text-xs text-foreground/40 sm:flex-row sm:items-center sm:justify-between">
        <div>© 2026 Panel Radiant SRL. {t("footer.rights")}.</div>
        <div className="flex items-center gap-2">
          {t("footer.madeIn")} <span className="inline-block h-3 w-5 bg-gradient-to-b from-[#002B7F] via-[#FCD116] to-[#CE1126]" />
        </div>
      </div>
    </footer>
  );
}
