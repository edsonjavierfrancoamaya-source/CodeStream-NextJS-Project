import { skills } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { FadeInView } from '@/components/fade-in-view';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <FadeInView>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">Sobre Mí</h2>
              <p className="max-w-[600px] text-card-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Soy un desarrollador web apasionado y orientado a los detalles, con un don para construir soluciones elegantes y eficientes. Con una sólida base en tecnologías web modernas, me especializo en la creación de aplicaciones dinámicas, responsivas y fáciles de usar. Mi objetivo es transformar ideas en código de alta calidad y ofrecer experiencias digitales excepcionales.
              </p>
              <h3 className="text-2xl font-bold tracking-tighter text-primary">Servicios Ofrecidos</h3>
              <ul className="list-disc list-inside space-y-2 text-card-foreground/80">
                <li>Desarrollo de Aplicaciones Web a Medida</li>
                <li>Diseño y Desarrollo Frontend Responsivo</li>
                <li>Desarrollo de Backend y API Escalables</li>
                <li>Soluciones de E-commerce y CMS</li>
                <li>Optimización del Rendimiento</li>
              </ul>
            </div>
          </FadeInView>
          <FadeInView>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold tracking-tighter text-primary">Mis Habilidades</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm font-medium">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
