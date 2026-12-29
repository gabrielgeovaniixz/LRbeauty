"use client";

import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { cases } from "@/lib/photos";
import { EASE, MaskTitle } from "./motion";

/** Antes e depois do mesmo olhar. A divisória é um controle nativo, então funciona com mouse, dedo e teclado. */
export function Compare() {
  const [i, setI] = useState(0);
  const [value, setValue] = useState(50);
  const reduced = useReducedMotion();
  const pos = useMotionValue(50);
  const clip = useMotionTemplate`inset(0% 0% 0% ${pos}%)`;
  const left = useTransform(pos, (v) => `${v}%`);
  const sweep = () => { setValue(50); if (reduced) pos.set(50); else { pos.set(96); animate(pos, 50, { duration: 1.5, ease: EASE }); } };
  const c = cases[i];
  return (
    <section id="resultados" className="bg-espresso py-24 text-rosa lg:py-36">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col justify-between gap-10 lg:col-span-4">
          <div>
            <MaskTitle className="text-[clamp(3.4rem,6.4vw,6.5rem)]" lines={[{ text: "Antes" }, { text: "e depois" }]} />
            <p className="mt-6 max-w-[22rem] text-lg leading-relaxed text-rosa-2">Escolha um caso e arraste a linha. Cada olhar responde de um jeito, e o resultado varia de pessoa para pessoa.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:flex-col lg:items-start">
            {cases.map((x, k) => (
              <button key={x.id} type="button" aria-pressed={i === k} onClick={() => { setI(k); sweep(); }} className="relative min-h-12 rounded-full border border-rosa/35 px-6 py-2">
                {i === k && <motion.span layoutId="caso" aria-hidden className="absolute -inset-px rounded-full bg-parede" transition={{ duration: 0.5, ease: EASE }} />}
                <span className={`relative transition-colors duration-300 ${i === k ? "text-espresso" : ""}`}>{x.name}</span>
              </button>
            ))}
          </div>
        </div>
        <motion.div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[1026/576] sm:rounded-[3rem] lg:col-span-8 has-focus-visible:outline-2 has-focus-visible:outline-offset-4" onViewportEnter={sweep} viewport={{ once: true, amount: 0.5 }}>
          <Image quality={90} key={`a${c.id}`} src={c.before} alt={`Antes: ${c.alt}.`} fill placeholder="blur" sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
          <motion.div className="absolute inset-0" style={{ clipPath: clip }}><Image quality={90} key={`d${c.id}`} src={c.after} alt={`Depois: ${c.alt}.`} fill placeholder="blur" sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" /></motion.div>
          <motion.div aria-hidden className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-[#fffdf8] shadow-[0_0_18px_5px_rgba(255,224,184,.75)]" style={{ left }}>
            <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#fffdf8] text-espresso"><svg viewBox="0 0 24 24" className="w-6" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg></span>
          </motion.div>
          <span aria-hidden className="absolute bottom-5 left-5 rounded-full bg-espresso/85 px-4 py-1.5 text-sm">Antes</span><span aria-hidden className="absolute bottom-5 right-5 rounded-full bg-espresso/85 px-4 py-1.5 text-sm">Depois</span>
          <input type="range" min={0} max={100} value={value} aria-label={`Comparar antes e depois: ${c.name}`} aria-valuetext={`${value}% antes`} onChange={(e) => { const v = +e.target.value; setValue(v); pos.stop(); pos.set(v); }} className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
        </motion.div>
      </div>
    </section>
  );
}
