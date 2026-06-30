import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Facebook, Instagram, Linkedin, Youtube, MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/panelradient-logo.asset.json";

export function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="relative border-t border-border bg-surface/40 px-6 py-16 lg:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 p-1 ring-1 ring-accent/30">
              <img src={logo.url} alt="Panel Radiant" className="h-full w-full object-contain" />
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
              ["/applications", "applications"],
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
            <li className="text-foreground/60 hover:text-accent cursor-pointer">{t("footer.brochures")}</li>
            <li className="text-foreground/60 hover:text-accent cursor-pointer">{t("footer.cad")}</li>
            <li className="text-foreground/60 hover:text-accent cursor-pointer">{t("footer.install")}</li>
            <li className="text-foreground/60 hover:text-accent cursor-pointer">{t("footer.tech")}</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[10px] uppercase tracking-[0.3em] text-accent/70">{t("footer.follow")}</h4>
          <div className="flex gap-3">
            {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/60 transition-all hover:border-accent hover:text-accent">
                <Icon className="h-3.5 w-3.5" />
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
