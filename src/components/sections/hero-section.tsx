import Link from "next/link";
import { Button } from "@/components/ui/button";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573237070967';

export function HeroSection() {
  return (
    <section id="hero" className="container py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-6xl">
          CodeStream
        </h1>
        <p className="mt-6 text-lg leading-8 text-foreground/80">
          Desarrollador Web Full-Stack creando experiencias digitales fluidas desde el concepto hasta la implementación.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild size="lg">
            <Link href="#projects">Ver Mi Trabajo</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">Contáctame</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
