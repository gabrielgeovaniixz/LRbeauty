"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

/** Gesto de pincel: sai rápido, assenta devagar, nunca quica. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: EASE }}>{children}</MotionConfig>;
}

type Line = { text: string; className?: string };

/** Título revelado por máscara, palavra por palavra. `load` anima na abertura. */
export function MaskTitle({ as = "h2", lines, className = "", load = false, id }: {
  as?: "h1" | "h2" | "h3"; lines: Line[]; className?: string; load?: boolean; id?: string;
}) {
  const Tag = motion[as];
  const trigger = load ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <Tag id={id} className={`display ${className}`} initial="hide" {...trigger}
      variants={{ show: { transition: { staggerChildren: load ? 0.05 : 0.085 } } }}>
      {lines.map((line, i) => (
        <span key={i} className={`block ${line.className ?? ""}`}>
          {line.text.split(" ").map((word, j, all) => (
            <span key={j}>
              <span className="-mb-[0.18em] -mt-[0.14em] inline-block overflow-hidden pb-[0.18em] pr-[0.04em] pt-[0.14em] align-top">
                <motion.span data-reveal className="inline-block"
                  variants={{ hide: { y: "125%" }, show: { y: "0%", transition: { duration: load ? 0.75 : 1, ease: EASE } } }}>
                  {word}
                </motion.span>
              </span>
              {j < all.length - 1 || i < lines.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export function Rule({ className = "bg-espresso/25", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div aria-hidden data-reveal className={`h-px w-full origin-left ${className}`}
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
      transition={{ duration: 1.2, ease: EASE, delay }} />
  );
}
