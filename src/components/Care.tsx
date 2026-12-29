"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import coffee from "@/assets/fotos/espaco-cafe.webp";
import { LED_STEPS, MIRROR } from "@/lib/led";
import { about, faq, steps } from "@/lib/site";
import { Led } from "./Led";
import { MaskTitle, Rule } from "./motion";

/** Foto recortada no contorno do espelho da recepção, com o LED em volta. */
export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const inner = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  return (
    <section ref={ref} className="bg-rosa-2">
      <div className="wrap grid items-center gap-x-8 gap-y-14 py-24 lg:grid-cols-12 lg:py-36">
        <div className="relative lg:col-span-6">
          <svg width="0" height="0" className="absolute" aria-hidden><clipPath id="espelho" clipPathUnits="objectBoundingBox"><path transform="scale(0.000898473 0.00078125)" d={MIRROR} /></clipPath></svg>
          <div className="aspect-[1113/1280] overflow-hidden" style={{ clipPath: "url(#espelho)" }}>
            <motion.div className="parallax relative h-full" style={{ y: inner, scale: 1.09 }}><Image quality={90} src={coffee} alt="Cliente sorrindo na poltrona da clínica enquanto recebe um café, diante da parede rosa com o letreiro dourado Liliane Ramos." fill placeholder="blur" sizes="(min-width: 1024px) 48vw, 92vw" className="object-cover" /></motion.div>
          </div>
          <svg viewBox="0 0 1113 1280" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden><Led d={MIRROR} onView duration={2.6} scale={1.2} /></svg>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <MaskTitle className="text-[clamp(3rem,5.4vw,5.5rem)]" lines={[{ text: "Conheça Liliane Ramos" }]} />
          <p className="mt-8 text-xl leading-relaxed">{about.lead}</p>
          <p className="mt-4 text-lg leading-relaxed text-cafe">{about.text}</p>
          <dl className="mt-10">
            {about.facts.map(([k, v]) => <div key={k}><Rule className="bg-ouro/45" /><div className="flex items-baseline justify-between gap-6 py-4"><dt className="text-cafe">{k}</dt><dd className="display text-right text-3xl">{v}</dd></div></div>)}
            <Rule className="bg-ouro/45" />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Step({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const at = 0.04 + i * 0.24;
  const opacity = useTransform(progress, [at, at + 0.12], [0.45, 1]);
  const s = steps[i];
  return (
    <motion.li className="motion-reduce:!opacity-100" style={{ opacity }}>
      <h3 className="display text-4xl lg:text-[2.8vw]">{s.name}</h3><p className="mt-3 max-w-[22rem] text-lg leading-relaxed">{s.text}</p>
    </motion.li>
  );
}

/** A luz da parede vira a linha do tempo: cada onda é uma etapa. */
export function Care() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <section id="atendimento">
      <div className="overflow-clip bg-linear-to-b from-[#de8883] to-[#f5d3c8] py-24 lg:py-36">
        <div className="wrap"><MaskTitle className="text-[clamp(3.2rem,7vw,7rem)]" lines={[{ text: "Como funciona" }, { text: "o atendimento" }]} /></div>
        <div ref={ref} className="relative mt-12 lg:mt-16">
          <svg viewBox="0 0 1200 270" className="hidden h-auto w-full lg:block" aria-hidden><path d={LED_STEPS} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" /><g className="motion-reduce:hidden"><Led d={LED_STEPS} progress={p} scale={0.8} /></g></svg>
          <svg viewBox="0 0 40 800" preserveAspectRatio="none" className="absolute left-[clamp(0.6rem,2vw,2rem)] top-0 h-full w-8 lg:hidden" aria-hidden><path d="M20 0C46 70 -6 130 20 200S-6 330 20 400S46 530 20 600S-6 730 20 800" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" /><Led d="M20 0C46 70 -6 130 20 200S-6 330 20 400S46 530 20 600S-6 730 20 800" progress={p} scale={0.6} /></svg>
          <ol className="wrap grid gap-12 !pl-16 sm:!pl-24 lg:mt-4 lg:grid-cols-4 lg:gap-8 lg:!pl-[clamp(1.25rem,4vw,4rem)]">{steps.map((s, i) => <Step key={s.name} i={i} progress={p} />)}</ol>
        </div>
      </div>
      <div className="wrap grid gap-x-8 gap-y-10 py-24 lg:grid-cols-12 lg:py-32">
        <h3 className="display text-5xl lg:col-span-4 lg:text-6xl">Perguntas frequentes</h3>
        <dl className="lg:col-span-8">
          {faq.map((f) => <div key={f.q}><Rule className="bg-ouro/45" /><div className="grid gap-2 py-6 sm:grid-cols-2 sm:gap-8"><dt className="text-lg font-medium">{f.q}</dt><dd className="leading-relaxed text-cafe">{f.a}</dd></div></div>)}
        </dl>
      </div>
    </section>
  );
}
