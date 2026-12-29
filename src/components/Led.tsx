"use client";

import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { EASE } from "./motion";

const LAYERS = [[34, 0.1, "#ffd2a0"], [18, 0.2, "#ffe0b8"], [9, 0.45, "#fff0d8"], [4, 1, "#fffdf8"]] as const;

/** Luz de LED desenhada em camadas de traço, sem filtro de desfoque. Segue `progress` ou acende ao carregar. */
export function Led({ d, progress, delay = 0, duration = 1.6, scale = 1, onView = false }: { d: string; progress?: MotionValue<number>; delay?: number; duration?: number; scale?: number; onView?: boolean }) {
  const on = { pathLength: 1, opacity: 1 };
  const play = onView ? { whileInView: on, viewport: { once: true, amount: 0.3 } } : { animate: on };
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {LAYERS.map(([w, o, c]) => (
        <g key={w} strokeOpacity={o}>
          {progress
            ? <motion.path d={d} stroke={c} strokeWidth={w * scale} style={{ pathLength: progress }} />
            : <motion.path d={d} stroke={c} strokeWidth={w * scale} initial={{ pathLength: 0, opacity: 0 }} {...play} transition={{ duration, delay, ease: EASE, opacity: { duration: 0.2, delay } }} />}
        </g>
      ))}
    </g>
  );
}
