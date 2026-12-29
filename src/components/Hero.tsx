"use client";

import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import portrait from "@/assets/fotos/liliane-recorte.webp";
import { LED_WAVE } from "@/lib/led";
import { site } from "@/lib/site";
import { BookButton } from "./Booking";
import { Led } from "./Led";
import { EASE } from "./motion";

/** O letreiro da clínica em escala de página, com a Liliane à frente dele. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 55, damping: 18 });
  const my = useSpring(rawY, { stiffness: 55, damping: 18 });
  const firstX = useTransform(() => mx.get() * -46 - scrollYProgress.get() * 260);
  const lastX = useTransform(() => mx.get() * -46 + scrollYProgress.get() * 260);
  const nameY = useTransform(my, (v) => v * -26);
  const herX = useTransform(mx, (v) => v * 24);
  const herY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const ledX = useTransform(mx, (v) => v * -80);
  const shine = useTransform(() => 30 + mx.get() * 70 + scrollYProgress.get() * 60);
  const brilho = useMotionTemplate`${shine}%`;
  const word = "letreiro display block w-fit pb-[0.06em] text-[clamp(6.4rem,34vw,14rem)] !leading-[0.86] lg:text-[min(25vw,47svh)]";
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE } });
  return (
    <section id="inicio" ref={ref} className="parede relative overflow-clip lg:h-svh lg:min-h-[42rem]"
      onPointerMove={(e) => { if (e.pointerType === "mouse") { rawX.set(e.clientX / window.innerWidth - 0.5); rawY.set(e.clientY / window.innerHeight - 0.5); } }}>
      <div className="relative h-[62svh] min-h-[28rem] lg:h-full">
        <motion.svg viewBox="470 300 520 540" preserveAspectRatio="none" className="parallax absolute inset-y-[6%] left-[-4%] h-[88%] w-[112%]" style={{ x: ledX }} aria-hidden>
          <Led d={LED_WAVE} delay={0.25} duration={1.7} scale={0.55} />
        </motion.svg>
        <motion.h1 className="parallax absolute inset-x-0 top-24 px-[clamp(1.25rem,4vw,4rem)] lg:top-[11svh]" style={{ y: nameY, "--brilho": brilho } as never}>
          <motion.span {...rise(0.05)} className="block"><motion.span className={`parallax ${word}`} style={{ x: firstX }}>Liliane</motion.span></motion.span>{" "}
          <motion.span {...rise(0.15)} className="block lg:-mt-[1svh]"><motion.span className={`parallax ml-auto ${word}`} style={{ x: lastX }}>Ramos</motion.span></motion.span>
        </motion.h1>
        <motion.div className="parallax absolute inset-x-0 bottom-0 flex justify-center" style={{ x: herX, y: herY }}>
          <motion.div {...rise(0.1)} className="relative aspect-[1156/1280] h-[43svh] min-h-[19rem] lg:h-[84svh] lg:min-h-[35rem]">
            <Image quality={90} src={portrait} alt="Liliane Ramos, em preto e branco, de blazer escuro, olhando para o lado." fill priority sizes="(min-width: 1024px) 76svh, 420px" className="object-contain object-bottom" />
          </motion.div>
        </motion.div>
      </div>
      <motion.div {...rise(0.4)} className="relative z-10 bg-rosa px-[clamp(1.25rem,4vw,4rem)] py-8 lg:absolute lg:bottom-12 lg:left-0 lg:box-content lg:w-[16rem] xl:w-[20rem] lg:bg-transparent lg:py-0">
        <p className="display text-[2.1rem] lg:text-[2.2rem] xl:text-[2.6rem]">Especialista em sobrancelhas e estética facial</p>
        <p className="mt-4 max-w-[24rem] leading-relaxed">Procedimentos personalizados para valorizar o seu olhar e cuidar da sua pele com técnica, segurança e naturalidade.</p>
        <BookButton className="mt-6">Agendar horário</BookButton>
      </motion.div>
      <motion.p {...rise(0.5)} className="absolute bottom-12 right-[clamp(1.25rem,4vw,4rem)] hidden text-right leading-relaxed lg:block">Atendimento com<br />horário agendado<br />{site.city}, {site.state}</motion.p>
    </section>
  );
}
