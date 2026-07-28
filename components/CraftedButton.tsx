"use client";

import { useCallback, useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

type Props = {
  children?: React.ReactNode;
  badge?: string;
  onClick?: () => void;
};

/**
 * Nine layers stacked into one button. Styles live in app/globals.css under
 * "TIER 2" — the class names are all prefixed `lux-`.
 *
 * The pointer work deliberately avoids React state. Every mousemove writes
 * two CSS custom properties straight to the node inside a single rAF, so
 * moving the cursor across the button costs zero re-renders.
 */
export default function CraftedButton({
  children = "Get Started",
  badge = "Pro",
  onClick,
}: Props) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const frame = useRef<number | null>(null);
  const target = useRef({ x: 0, y: 0, mx: 0, my: 0 });

  // Magnetic pull. Springs hold their own values outside the render cycle.
  const magnetX = useSpring(0, { stiffness: 260, damping: 24, mass: 0.55 });
  const magnetY = useSpring(0, { stiffness: 260, damping: 24, mass: 0.55 });

  const flush = useCallback(() => {
    frame.current = null;
    const el = btnRef.current;
    if (!el) return;
    el.style.setProperty("--mx", `${target.current.mx}px`);
    el.style.setProperty("--my", `${target.current.my}px`);
    magnetX.set(target.current.x);
    magnetY.set(target.current.y);
  }, [magnetX, magnetY]);

  const handleMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = btnRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mx = e.clientX - r.left;
      const my = e.clientY - r.top;

      // -0.5..0.5 from the centre, damped into a pull of a few pixels
      const nx = mx / r.width - 0.5;
      const ny = my / r.height - 0.5;

      target.current = { mx, my, x: nx * 14, y: ny * 8 };

      if (frame.current === null) {
        frame.current = requestAnimationFrame(flush);
      }
    },
    [flush],
  );

  const handleLeave = useCallback(() => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
    magnetX.set(0);
    magnetY.set(0);
    // Park the spotlight in the centre so the fade-out reads as a settle
    // rather than the light sliding off to wherever the cursor left.
    const el = btnRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  }, [magnetX, magnetY]);

  return (
    <div
      className="lux-stage relative transform-gpu"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="lux-aura transform-gpu" aria-hidden />
      <div className="lux-floor transform-gpu" aria-hidden />

      <motion.div
        style={{ x: magnetX, y: magnetY }}
        className="relative transform-gpu"
      >
        <motion.button
          ref={btnRef}
          type="button"
          onClick={onClick}
          className="lux-btn transform-gpu"
          whileHover={{ y: -2, scale: 1.012 }}
          whileTap={{ y: 0, scale: 0.968 }}
          transition={{ type: "spring", stiffness: 420, damping: 26, mass: 0.7 }}
        >
          <span className="lux-spotlight" aria-hidden />
          <span className="lux-edge" aria-hidden />
          <span className="lux-sheen transform-gpu" aria-hidden />
          <span className="lux-crest" aria-hidden />

          <span className="lux-content">
            <Sparkles
              size={15}
              strokeWidth={1.75}
              className="lux-sparkle transform-gpu text-white"
              aria-hidden
            />
            <span className="lux-label">{children}</span>
            {badge && (
              <>
                <span className="lux-divider" aria-hidden />
                <span className="lux-badge">{badge}</span>
              </>
            )}
            <ArrowUpRight
              size={15}
              strokeWidth={2}
              className="lux-icon transform-gpu text-white"
              aria-hidden
            />
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
}
