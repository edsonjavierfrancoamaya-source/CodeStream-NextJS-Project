import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowDown, MessageCircle, FileText } from "lucide-react";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573237070967';

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border bg-card px-4 py-1.5 text-sm text-foreground/70 mb-8">
            Disponible para nuevos proyectos
            <span className="ml-2 h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-6xl lg:text-7xl">
            CodeStream
          </h1>
          <p className="mt-6 text-lg leading-8 text-foreground/80 sm:text-xl">
            Desarrollador Web Full-Stack creando experiencias digitales fluidas desde el concepto hasta la implementación.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6 flex-wrap gap-y-4">
            <Button asChild size="lg">
              <Link href="#projects">
                Ver Mi Trabajo
                <ArrowDown className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="default" size="lg">
              <a href="/cv.pdf" download aria-label="Descargar currículum">
                <FileText className="mr-2 h-4 w-4" />
                Descargar CV
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                Contáctame
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
