"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import chair from "@/assets/fotos/espaco-poltrona.webp";
import { site, whatsappUrl } from "@/lib/site";
import { BookButton } from "./Booking";
import { Monogram } from "./Logo";
import { MaskTitle } from "./motion";

const nav = [["espaco", "A clínica"], ["procedimentos", "Procedimentos"], ["resultados", "Resultados"], ["atendimento", "Atendimento"], ["inicio", "Voltar ao topo"]];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "0%"]);
  const x = useTransform(scrollYProgress, [0, 1], ["9%", "0%"]);
  const shine = useTransform(scrollYProgress, [0.3, 1], ["100%", "0%"]);
  return (
    <footer id="contato" ref={ref} className="overflow-clip bg-espresso text-rosa">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[1129/1100] overflow-hidden lg:aspect-auto lg:min-h-[52rem]">
          <motion.div className="parallax absolute inset-0" style={{ y, scale: 1.14 }}><Image quality={90} src={chair} alt="Recepção da clínica: poltrona bege, parede rosa e letreiro dourado com o nome Liliane Ramos." fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[60%_60%]" /></motion.div>
        </div>
        <div className="flex flex-col justify-between gap-16 px-[clamp(1.25rem,4vw,4rem)] py-16 lg:py-24">
          <div>
            <MaskTitle className="text-[clamp(3.2rem,6.4vw,6.5rem)]" lines={[{ text: "Agende seu" }, { text: "atendimento" }]} />
            <p className="mt-7 max-w-[27rem] text-lg leading-relaxed">Escolha o procedimento, informe o período de preferência e envie sua solicitação pelo WhatsApp. O horário é confirmado diretamente com você.</p>
            <BookButton className="mt-8">Agendar horário</BookButton>
          </div>
          <dl className="grid gap-x-8 gap-y-6 border-t border-rosa/25 pt-8 text-lg sm:grid-cols-2">
            <div><dt className="text-sm text-rosa-2">Localização</dt><dd>{site.city}, {site.state}</dd></div>
            <div><dt className="text-sm text-rosa-2">Horário de atendimento</dt><dd>{site.hours}</dd></div>
            <div><dt className="text-sm text-rosa-2">WhatsApp</dt><dd><a className="link inline-block py-1" href={whatsappUrl(site.whatsapp, "Olá, Liliane. Encontrei seu contato pelo site e gostaria de mais informações.")} target="_blank" rel="noopener noreferrer">{site.phone}</a></dd></div>
            <div><dt className="text-sm text-rosa-2">Instagram</dt><dd><a className="link inline-block py-1" href={site.instagram} target="_blank" rel="noopener noreferrer">{site.handle}</a></dd></div>
          </dl>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-8 pt-14">
        <Monogram className="h-20 text-ouro-claro" />
        <nav aria-label="Rodapé"><ul className="flex flex-wrap gap-x-7 gap-y-2">{nav.map(([id, l]) => <li key={id}><a className="link inline-block py-1" href={`#${id}`}>{l}</a></li>)}</ul></nav>
      </div>
      <motion.p aria-hidden className="parallax letreiro display whitespace-nowrap pb-[0.04em] pt-6 text-center text-[18.2vw] !leading-[0.95]" style={{ x, "--brilho": shine } as never}>{site.name}</motion.p>
      <div className="wrap meta flex flex-col justify-between gap-2 border-t border-rosa/25 py-6 sm:flex-row"><p>© 2026 {site.name} {site.descriptor}</p><p>Arquitetura Digital — Alea Tecnologia</p></div>
    </footer>
  );
}
