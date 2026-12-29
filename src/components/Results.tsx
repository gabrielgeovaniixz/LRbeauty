"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gallery } from "@/lib/photos";
import type { Photo } from "@/lib/photos";
import { site } from "@/lib/site";
import { EASE, MaskTitle } from "./motion";

const DRIVEN = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

function Frame({ photo, i, progress }: { photo: Photo; i: number; progress: MotionValue<number> }) {
  const drift = useTransform(progress, [0, 1], ["-3%", "3%"]);
  const ratio = photo.src.width / photo.src.height;
  const low = i % 2 === 1;
  return (
    <motion.li className={`shrink-0 snap-center ${low ? "lg:self-end" : ""}`} initial="hide" whileInView="show" viewport={{ once: true, amount: 0 }}>
      <motion.figure className="w-[min(78vw,calc(var(--h)*var(--r)))] [--h:52svh] lg:w-[calc(var(--h)*var(--r))] lg:[--h:var(--lh)]"
        style={{ "--r": ratio, "--lh": low ? "42svh" : "52svh" } as React.CSSProperties}
        variants={{ hide: { clipPath: "inset(0% 0% 100% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease: EASE, delay: i < 4 ? i * 0.09 : 0 } } }} data-reveal-clip>
        <div className="overflow-hidden rounded-[2rem] bg-rosa-2" style={{ aspectRatio: ratio }}>
          <motion.div className="parallax h-full" style={{ x: drift, scale: 1.07 }}>
            <Image quality={90} src={photo.src} alt={photo.alt} placeholder="blur" sizes="(min-width: 1024px) 36rem, 78vw" className="h-full w-full object-cover" />
          </motion.div>
        </div>
        <figcaption className="mt-3 pb-1">
          {photo.post ? <a className="link font-medium" href={`https://www.instagram.com/${photo.post}/`} target="_blank" rel="noopener noreferrer">{photo.title}</a> : <span className="font-medium">{photo.title}</span>}
        </figcaption>
      </motion.figure>
    </motion.li>
  );
}

/** Galeria que corre na horizontal com a rolagem. No celular e com movimento reduzido, é arrastada com o dedo. */
export function Results() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const travel = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.0005 });
  const x = useTransform(() => -smooth.get() * travel.get());

  useEffect(() => {
    const section = ref.current!;
    const list = track.current!;
    const mq = window.matchMedia(DRIVEN);
    const measure = () => {
      const d = mq.matches ? Math.max(0, list.scrollWidth - document.documentElement.clientWidth) : 0;
      travel.set(d);
      section.style.height = d ? `${d + window.innerHeight}px` : "";
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); mq.removeEventListener("change", measure); };
  }, [travel]);

  /** Foco por teclado: leva a página até a foto focada. */
  const onFocus = (e: React.FocusEvent) => {
    const d = travel.get();
    if (!d || !(e.target as HTMLElement).matches(":focus-visible")) return;
    const li = (e.target as HTMLElement).closest("li")!;
    const goal = Math.min(d, Math.max(0, li.offsetLeft - window.innerWidth / 3));
    window.scrollTo({ top: ref.current!.offsetTop + goal });
  };

  return (
    <section id="galeria" aria-label="Galeria de trabalhos" ref={ref} className="relative">
      <div className="flex flex-col justify-center overflow-clip py-24 lg:sticky lg:top-0 lg:min-h-svh lg:pb-8 lg:pt-24">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <MaskTitle className="text-[clamp(3.5rem,6.4vw,6.5rem)]" lines={[{ text: "Feito aqui, visto de perto" }]} />
          </div>
          <a className="link mb-2 py-1 font-medium" href={site.instagram} target="_blank" rel="noopener noreferrer">{site.handle}</a>
        </div>
        <div className="mt-8 snap-x overflow-x-auto overscroll-x-contain lg:motion-safe:overflow-visible" onFocus={onFocus}>
          <motion.ul ref={track} className="parallax relative flex w-max gap-5 px-[clamp(1.25rem,4vw,4rem)] lg:h-[60svh] lg:gap-10" style={{ x }}>
            {gallery.map((p, i) => <Frame key={p.title} photo={p} i={i} progress={smooth} />)}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
