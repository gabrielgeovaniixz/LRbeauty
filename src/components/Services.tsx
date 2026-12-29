"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import skin from "@/assets/fotos/liliane-pele-recorte.webp";
import { MIRROR } from "@/lib/led";
import { services } from "@/lib/site";
import type { Service, ServiceId } from "@/lib/site";
import { BookButton, useBooking } from "./Booking";
import { Led } from "./Led";
import { EASE, MaskTitle } from "./motion";

function Option({ s, on, toggle }: { s: Service; on: boolean; toggle: () => void }) {
  return (
    <li className="relative">
      {on && <motion.span layoutId="proc" aria-hidden className="absolute inset-0 rounded-[1.75rem] bg-rubi" transition={{ duration: 0.55, ease: EASE }} />}
      <div className={`relative rounded-[1.75rem] border transition-colors duration-300 ${on ? "border-transparent text-white" : "border-ouro/35 hover:border-rubi"}`}>
        <h3>
          <button type="button" id={`h-${s.id}`} aria-expanded={on} aria-controls={`p-${s.id}`} onClick={toggle} className="flex min-h-[4.75rem] w-full items-center justify-between gap-4 rounded-[1.75rem] px-6 py-4 text-left">
            <span className="display text-[1.75rem] leading-tight">{s.name}</span><span className="meta whitespace-nowrap">{s.price}</span>
          </button>
        </h3>
        <AnimatePresence initial={false}>
          {on && (
            <motion.div id={`p-${s.id}`} role="region" aria-labelledby={`h-${s.id}`} className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <div className="px-6 pb-6">
                <p className="leading-relaxed">{s.scope}</p>
                <p className="mt-3 leading-relaxed"><b className="font-semibold">Indicado para </b>{s.forWhom}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3"><BookButton service={s.id} className="cta-inv !min-h-11 !px-6 !py-2">Agendar<span className="sr-only"> {s.name.toLowerCase()}</span></BookButton><p className="meta">{s.duration}, a partir de {s.price}</p></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

export function Services() {
  const [open, setOpen] = useState<ServiceId | null>("design");
  const { setService } = useBooking();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [14, -26]);
  const toggle = (id: ServiceId) => { if (open === id) { setOpen(null); return; } setOpen(id); setService(id); };
  const group = (g: Service["group"], className: string) => (
    <div className={className}>
      <h3 className="display mb-5 text-4xl text-ouro">{g}</h3>
      <ul className="space-y-3">{services.filter((s) => s.group === g).map((s) => <Option key={s.id} s={s} on={open === s.id} toggle={() => toggle(s.id)} />)}</ul>
    </div>
  );
  return (
    <section id="procedimentos" className="wrap py-24 lg:py-36">
      <div className="mx-auto max-w-[60rem] text-center">
        <MaskTitle className="text-[clamp(3.2rem,7vw,7rem)]" lines={[{ text: "Nossos procedimentos" }]} />
        <p className="mx-auto mt-5 max-w-[34rem] text-balance text-lg leading-relaxed text-cafe">Tratamentos para o olhar e para a pele. Selecione uma opção para conhecer a técnica, a indicação, a duração e o valor.</p>
      </div>
      <div ref={ref} className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_minmax(20rem,28rem)_1fr] lg:gap-8 xl:gap-12">
        {group("Olhar", "")}
        <div className="order-first lg:order-none">
          <div className="relative mx-auto max-w-[26rem] lg:sticky lg:top-28 lg:max-w-none">
            <svg viewBox="-30 -30 1173 1340" className="h-auto w-full" aria-hidden>
              <defs><linearGradient id="parede-espelho" x1="0" y1="0" x2="0.2" y2="1"><stop stopColor="#d06b70" /><stop offset="1" stopColor="#f3cbbf" /></linearGradient></defs>
              <path d={MIRROR} fill="url(#parede-espelho)" /><Led d={MIRROR} onView duration={2.4} scale={1.6} />
            </svg>
            <svg width="0" height="0" className="absolute" aria-hidden><clipPath id="colo" clipPathUnits="objectBoundingBox"><rect x="-0.1" y="-0.1" width="1.2" height="0.86" /><path transform="scale(0.000898473 0.00078125)" d={MIRROR} /></clipPath></svg>
            <div className="absolute inset-x-[2.56%] inset-y-[2.24%]" style={{ clipPath: "url(#colo)" }}><motion.div className="parallax absolute inset-x-0 -bottom-[3%]" style={{ y }}>
              <Image quality={90} src={skin} alt="Liliane Ramos sorrindo, com um modelo das camadas da pele nas mãos." sizes="(min-width: 1024px) 28rem, 90vw" className="h-auto w-full" />
            </motion.div></div>
          </div>
        </div>
        {group("Pele", "")}
      </div>
    </section>
  );
}
