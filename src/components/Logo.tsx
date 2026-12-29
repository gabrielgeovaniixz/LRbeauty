import { site } from "@/lib/site";

/** Monograma LR, redesenhado a partir do letreiro da clínica. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="118 84 240 360" className={className} fill="currentColor" aria-hidden>
      <path d="M125 90h27v222h-27zM125 309h145v5H125zM167 210h27v227h-27zM194 210h38c48 0 78 18 78 52s-30 52-78 52h-6c30-8 52-20 52-52 0-30-14-46-50-46h-34zM262 312c26 8 34 36 46 64 12 28 22 50 44 61h-22c-34-4-42-34-52-66-8-26-12-44-30-54z" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Monogram className="h-10 w-auto shrink-0" />
      <span><span className="display block whitespace-nowrap text-[1.6rem] leading-none">{site.name}</span><span className="mt-0.5 block text-xs">{site.descriptor}</span></span>
    </span>
  );
}
