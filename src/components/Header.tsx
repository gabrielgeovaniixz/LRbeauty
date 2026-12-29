"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { BookButton, useOverlay } from "./Booking";
import { Logo } from "./Logo";
import { EASE } from "./motion";

const links = [["espaco", "A clínica"], ["procedimentos", "Procedimentos"], ["resultados", "Resultados"], ["atendimento", "Atendimento"], ["contato", "Contato"]] as const;

export function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const close = useCallback(() => setMenu(false), []);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 24));
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ["inicio", ...links.map(([id]) => id)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (<>
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ${solid ? "border-espresso/15 bg-rosa/90 backdrop-blur-lg" : "border-transparent text-white"}`}>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#inicio" aria-label={`${site.name}, início`}>
          <Logo />
        </a>
        <div className="flex items-center gap-8">
          <nav aria-label="Principal" className="hidden gap-7 lg:flex">
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} className="relative py-2">
                {label}
                {active === id && <motion.span layoutId="nav" className="absolute inset-x-0 bottom-1 h-0.5 rounded-full bg-current" transition={{ duration: 0.55, ease: EASE }} />}
              </a>
            ))}
          </nav>
          <BookButton className="!hidden !min-h-11 !px-6 !py-2 sm:!inline-flex">Agendar horário</BookButton>
          <button id="menu-toggle" type="button" className="min-h-11 px-1 lg:hidden" aria-expanded={menu} aria-haspopup="dialog" onClick={() => setMenu(true)}>Menu</button>
        </div>
      </div>
      <motion.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-ouro" style={{ scaleX }} />
      <AnimatePresence>{menu && <MobileMenu close={close} />}</AnimatePresence>
    </header>
    {/* Fora do header: o desfoque dele prenderia o position: fixed. */}
      <AnimatePresence>{solid && !menu && !["inicio", "procedimentos", "contato"].includes(active) && (
        <motion.div className="fixed bottom-4 right-4 z-30 sm:hidden" initial={{ y: 90 }} animate={{ y: 0 }} exit={{ y: 90 }} transition={{ duration: 0.5, ease: EASE }}><BookButton className="shadow-[0_8px_24px_rgba(51,26,28,.28)]">Agendar horário</BookButton></motion.div>
      )}</AnimatePresence>
  </>);
}

function MobileMenu({ close }: { close: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useOverlay(ref, close);
  return (
    <motion.div ref={ref} role="dialog" aria-modal="true" aria-label="Menu"
      className="fixed inset-x-0 top-0 flex h-dvh flex-col overflow-y-auto parede text-white lg:hidden"
      initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.6, ease: EASE }}>
      <div className="wrap flex h-[4.5rem] shrink-0 items-center justify-between">
        <Logo />
        <button type="button" className="min-h-11 px-1" onClick={close}>Fechar</button>
      </div>
      <nav aria-label="Menu" className="wrap flex flex-1 flex-col justify-center gap-3">
        {links.map(([id, label], i) => (
          <motion.a key={id} href={`#${id}`} onClick={close} className="display py-1 text-6xl"
            initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE }}>{label}</motion.a>
        ))}
      </nav>
      <p className="wrap meta pb-8">{site.city} / {site.hours}</p>
    </motion.div>
  );
}
