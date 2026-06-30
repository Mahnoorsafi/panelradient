import { useEffect, useState, useRef } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

interface MorphTextProps {
  text: string;
  className?: string;
  duration?: number;
  as?: keyof React.JSX.IntrinsicElements;
}

/**
 * Letter-by-letter scramble morph. When `text` changes, each character
 * randomly cycles for ~duration ms before settling on the target glyph.
 */
export function MorphText({ text, className, duration = 600, as: Tag = "span" }: MorphTextProps) {
  const [display, setDisplay] = useState(text);
  const prevRef = useRef(text);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (text === prevRef.current) return;
    const from = prevRef.current;
    const to = text;
    const start = performance.now();
    const maxLen = Math.max(from.length, to.length);

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      let out = "";
      for (let i = 0; i < maxLen; i++) {
        const target = to[i] ?? "";
        // each char locks in at a slightly different time
        const lockAt = (i / maxLen) * 0.7 + 0.3;
        if (t >= lockAt) {
          out += target;
        } else if (target === " ") {
          out += " ";
        } else {
          out += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
      }
      setDisplay(out);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        prevRef.current = to;
        setDisplay(to);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [text, duration]);

  const Component = Tag as unknown as React.ElementType;
  return <Component className={className}>{display}</Component>;
}
