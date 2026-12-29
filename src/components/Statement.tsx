"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";

const PHRASE = "Cada rosto tem proporções únicas. Por isso, todo atendimento começa com uma avaliação individual, para realçar a sua beleza com equilíbrio e naturalidade.";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span className="motion-reduce:!opacity-100" style={{ opacity }}>{word} </motion.span>;
}

/** Texto que acende com a rolagem. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  const words = PHRASE.split(" ");
  return (
    <section className="wrap py-28 lg:py-44">
      <p ref={ref} className="display mx-auto max-w-[66rem] text-center text-[clamp(2.4rem,5vw,5rem)] !leading-[1.08]">
        {words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 2) / words.length)]} />)}
      </p>
    </section>
  );
}
