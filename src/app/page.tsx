import { BookingProvider } from "@/components/Booking";
import { About, Care } from "@/components/Care";
import { Compare } from "@/components/Compare";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MotionRoot } from "@/components/motion";
import { Results } from "@/components/Results";
import { Services } from "@/components/Services";
import { Space } from "@/components/Space";
import { Statement } from "@/components/Statement";

export default function Page() {
  return (
    <MotionRoot>
      <BookingProvider>
        <a href="#conteudo" className="sr-only z-50 bg-espresso p-4 text-rosa focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Ir para o conteúdo</a>
        <Header />
        <main id="conteudo">
          <Hero />
          <Statement />
          <Space />
          <Services />
          <Compare />
          <Results />
          <About />
          <Care />
        </main>
        <Contact />
      </BookingProvider>
    </MotionRoot>
  );
}
