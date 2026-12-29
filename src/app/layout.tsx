import type { Metadata, Viewport } from "next";
import { Albert_Sans, Belleza, DM_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const display = Belleza({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const sans = Albert_Sans({ subsets: ["latin"], variable: "--font-sans" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Liliane Ramos Beauty Clinic | Sobrancelhas e estética facial no Riacho Fundo I, DF",
  description: "Design de sobrancelhas, brow lamination, micropigmentação e cuidados com a pele no Riacho Fundo I, DF. O formato é medido no seu rosto e aprovado por você antes de começar.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Liliane Ramos Beauty Clinic", title: "O desenho vem antes da pinça", description: "Sobrancelhas e estética facial no Riacho Fundo I, DF, com mapeamento do seu rosto." },
};
export const viewport: Viewport = { themeColor: "#b94955" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <noscript><style>{`[data-reveal]{transform:none!important;opacity:1!important}[data-reveal-clip]{clip-path:none!important}`}</style></noscript>
        {children}
      </body>
    </html>
  );
}
