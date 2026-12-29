"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import room from "@/assets/fotos/espaco-led.webp";
import { LED_ROOM } from "@/lib/led";
import { Led } from "./Led";
import { MaskTitle } from "./motion";

/**
 * A sala começa apagada e a rolagem acende o LED, traçado sobre a própria foto.
 * Em tela estreita, a cena também anda para o lado acompanhando a luz.
 */
export function Space() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.0005 });
  const line = useTransform(p, [0.02, 0.72], [0, 1]);
  const dark = useTransform(p, [0.1, 0.85], [0.8, 0]);
  const drawn = useTransform(p, [0.86, 0.98], [1, 0]);
  const scale = useTransform(p, [0, 1], [1.08, 1]);
  const pan = useTransform(p, [0.05, 0.75], [0, 1]);
  return (
    <section id="espaco" ref={ref} className="relative h-[280svh] bg-espresso motion-reduce:h-svh" style={{ "--w": "max(100vw, 88.05svh)" } as React.CSSProperties}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div className="parallax absolute left-0 aspect-[1127/1280] w-(--w) origin-center" style={{ scale, top: "calc((100svh - var(--w) * 1.1358) * 0.42)", "--pan": pan, x: "calc((100vw - var(--w)) * var(--pan))" } as never}>
          <Image quality={90} src={room} alt="Parede da clínica com espelho de contorno orgânico e uma linha de LED que sobe em ondas." fill placeholder="blur" sizes="(min-width: 1024px) 100vw, 90svh" className="object-cover" />
          <motion.div aria-hidden className="absolute -inset-px bg-[#1d0b0d] motion-reduce:hidden" style={{ opacity: dark }} />
          <motion.svg viewBox="0 0 1127 1280" className="absolute inset-0 h-full w-full motion-reduce:hidden" style={{ opacity: drawn }}><Led d={LED_ROOM} progress={line} scale={1.5} /></motion.svg>
        </motion.div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-t from-[#1d0b0d]/85 to-transparent lg:h-full lg:bg-[radial-gradient(60%_75%_at_90%_100%,rgba(29,11,13,.9),rgba(29,11,13,.55)_45%,transparent)]" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-24 text-white lg:pb-14">
          <MaskTitle className="text-[clamp(3.4rem,6.6vw,7rem)] lg:ml-[46%]" lines={[{ text: "Beleza, cuidado" }, { text: "e bem-estar" }]} />
          <p className="mt-5 max-w-[26rem] text-lg leading-relaxed lg:ml-[46%]">Um espaço acolhedor no Riacho Fundo I, preparado para oferecer conforto e atenção individual em cada atendimento.</p>
        </div>
      </div>
    </section>
  );
}
