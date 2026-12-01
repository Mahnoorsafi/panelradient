import { useTranslation } from "react-i18next";
import { useState, useEffect, useRef } from "react";
import { SUPPORTED_LANGS } from "@/lib/i18n";
import { ChevronDown, Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = SUPPORTED_LANGS.find((l) => l.code === i18n.language.split("-")[0]) ?? SUPPORTED_LANGS[0];

  // Close when clicking/tapping outside — works on mobile too
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-foreground/80 backdrop-blur transition-colors hover:border-accent/60 hover:text-foreground"
      >
        <Globe className="h-3.5 w-3.5" />
        {current.label}
        <ChevronDown className="h-3 w-3 opacity-60" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 min-w-[80px] overflow-hidden rounded-md border border-border bg-surface/95 shadow-xl backdrop-blur">
          {SUPPORTED_LANGS.map((l) => (
            <button
              key={l.code}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                i18n.changeLanguage(l.code);
                setOpen(false);
              }}
              className={`block w-full px-4 py-2 text-left text-xs uppercase tracking-[0.18em] transition-colors hover:bg-primary/20 ${
                l.code === current.code ? "text-accent" : "text-foreground/70"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
