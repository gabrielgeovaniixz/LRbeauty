"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { buildMessage, periods, profiles, services, site, whatsappUrl } from "@/lib/site";
import type { ServiceId } from "@/lib/site";
import { EASE } from "./motion";

type Booking = {
  service: ServiceId | null;
  setService: (id: ServiceId | null) => void;
  open: (id?: ServiceId) => void;
};
const Ctx = createContext<Booking | null>(null);

export function useBooking() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useBooking precisa estar dentro de BookingProvider");
  return value;
}

/** Foco preso, Esc fecha, rolagem travada e foco devolvido a quem abriu. */
export function useOverlay(ref: RefObject<HTMLElement | null>, close: () => void) {
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    document.body.style.paddingRight = `${gap}px`;
    const items = () => [...(ref.current?.querySelectorAll<HTMLElement>("a[href],button,input,textarea") ?? [])]
      .filter((el) => el.offsetParent !== null && !(el instanceof HTMLInputElement && el.type === "radio" && !el.checked));
    items()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      const list = items();
      const first = list[0];
      const last = list[list.length - 1];
      const inside = ref.current?.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !inside)) { e.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
      document.body.style.paddingRight = "";
      const target = opener?.isConnected && opener.offsetParent !== null ? opener : document.getElementById("menu-toggle");
      target?.focus({ preventScroll: true });
    };
  }, [ref, close]);
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [service, setService] = useState<ServiceId | null>(null);
  const [form, setForm] = useState({ profile: profiles[0] as string, period: periods[0] as string, name: "", goal: "" });
  const open = useCallback((id?: ServiceId) => { if (id) setService(id); setOpen(true); }, []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ service, setService, open }), [service, open]);
  return (
    <Ctx.Provider value={value}>
      {children}
      <AnimatePresence>
        {isOpen && <Panel key="painel" close={close} form={form} setForm={setForm} />}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

type Form = { profile: string; period: string; name: string; goal: string };

function Choice({ legend, name, options, value, onChange }: {
  legend: string; name: string; options: readonly string[]; value: string; onChange: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-medium">{legend}</legend>
      <div className="grid grid-cols-3 overflow-hidden rounded-3xl border border-espresso/30">
        {options.map((o) => (
          <label key={o} className="relative flex min-h-12 cursor-pointer items-center justify-center px-2 text-center text-sm leading-tight has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {value === o && <motion.span layoutId={`sel-${name}`} className="absolute inset-0 bg-rubi" transition={{ duration: 0.45, ease: EASE }} />}
            <span className={`relative transition-colors duration-300 ${value === o ? "text-rosa" : ""}`}>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Panel({ close, form, setForm }: { close: () => void; form: Form; setForm: (f: Form) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const { service, setService } = useBooking();
  const [error, setError] = useState(false);
  useOverlay(ref, close);
  const current = services.find((s) => s.id === service);
  const set = (patch: Partial<Form>) => setForm({ ...form, ...patch });
  const message = buildMessage({ service, ...form });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) { setError(true); nameRef.current?.focus(); return; }
    window.open(whatsappUrl(site.whatsapp, message), "_blank", "noopener,noreferrer");
  };

  const rows = [
    ["Procedimento", current?.name ?? "Quero orientação"],
    ["Referência", current ? `${current.duration}, a partir de ${current.price}` : "Definida na avaliação"],
    ["Perfil", form.profile],
    ["Período", form.period],
    ["Nome", form.name.trim() || "a preencher"],
  ];

  return (
    <div className="fixed inset-0 z-50">
      <motion.div className="absolute inset-0 bg-espresso/45 backdrop-blur-md" onClick={close}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} />
      <motion.div ref={ref} role="dialog" aria-modal="true" aria-labelledby="triagem-titulo"
        className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col overflow-y-auto overscroll-contain bg-rosa"
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.65, ease: EASE }}>
        <div className="flex items-start justify-between gap-6 px-6 pb-4 pt-6 sm:px-10 sm:pt-9">
          <h2 id="triagem-titulo" className="display text-6xl">Seu horário</h2>
          <button type="button" onClick={close} className="link min-h-11 px-1">Fechar</button>
        </div>
        <form noValidate onSubmit={submit} className="flex flex-1 flex-col gap-8 px-6 pb-8 sm:px-10">
          <fieldset>
            <legend className="mb-3 font-medium">O que você quer fazer?</legend>
            <div className="grid sm:grid-cols-2 sm:gap-x-6">
              {[{ id: null, name: "Quero orientação" }, ...services].map((s) => (
                <label key={s.id ?? "x"} className="flex min-h-11 cursor-pointer items-center gap-3 border-b border-espresso/15 has-focus-visible:outline-2">
                  <input type="radio" name="procedimento" checked={service === s.id} onChange={() => setService(s.id)} className="sr-only" />
                  <span aria-hidden className="relative h-px w-6 shrink-0 bg-espresso/25">
                    {service === s.id && <motion.span layoutId="sel-proc" className="absolute -top-[1.5px] left-0 h-1 w-6 rounded-full bg-rubi" transition={{ duration: 0.45, ease: EASE }} />}
                  </span>
                  <span className={service === s.id ? "font-medium" : "text-cafe"}>{s.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Choice legend="Você já se atendeu com a Liliane?" name="perfil" options={profiles} value={form.profile} onChange={(profile) => set({ profile })} />
          <Choice legend="Melhor período" name="periodo" options={periods} value={form.period} onChange={(period) => set({ period })} />
          <div>
            <label htmlFor="nome" className="font-medium">Seu nome</label>
            <input ref={nameRef} id="nome" autoComplete="name" className="field" value={form.name} aria-invalid={error} aria-describedby={error ? "nome-erro" : undefined}
              onChange={(e) => { set({ name: e.target.value }); setError(false); }} />
            {error && <p id="nome-erro" role="alert" className="mt-2 text-sm font-medium text-[#9c2f42]">Escreva seu nome para a Liliane saber com quem fala.</p>}
          </div>
          <div>
            <label htmlFor="objetivo" className="font-medium">O que incomoda ou o que você espera <span className="font-normal text-cafe">(opcional)</span></label>
            <textarea id="objetivo" rows={2} maxLength={400} className="field resize-none" value={form.goal} onChange={(e) => set({ goal: e.target.value })} />
          </div>
          <div className="mt-auto rounded-[1.75rem] bg-rosa-2 p-5 sm:p-6">
            <dl className="meta grid grid-cols-[8.5rem_1fr] gap-y-1.5" aria-live="polite">
              {rows.map(([k, v]) => (
                <div key={k} className="contents"><dt className="text-cafe">{k}</dt><dd className="min-w-0 break-words">{v}</dd></div>
              ))}
            </dl>
            <button type="submit" className="cta mt-5 w-full">Enviar pelo WhatsApp</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export function BookButton({ children, service, className = "" }: { children: ReactNode; service?: ServiceId; className?: string }) {
  const { open } = useBooking();
  return <button type="button" onClick={() => open(service)} className={`cta ${className}`}>{children}</button>;
}
