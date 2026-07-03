'use client';

import { useState } from 'react';
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Expand } from "lucide-react";
import { FadeInView } from '@/components/fade-in-view';
import { Lightbox } from '@/components/lightbox';

export function ProjectsSection() {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container">
        <FadeInView>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">Mis Proyectos</h2>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl/relaxed mt-4">
              Estos son algunos de los proyectos en los que estoy orgulloso de haber trabajado.
            </p>
          </div>
        </FadeInView>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <FadeInView key={project.id}>
              <Card className="group flex flex-col overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl h-full">
                <CardHeader>
                  <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <button
                      onClick={() => setLightboxSrc(project.imageUrl)}
                      className="absolute top-2 right-2 rounded-full bg-background/80 p-1.5 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-background"
                      aria-label={`Ampliar imagen de ${project.title}`}
                    >
                      <Expand className="h-4 w-4" />
                    </button>
                  </div>
                  <CardTitle className="pt-4">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="link" className="p-0 h-auto">
                    <Link href={`/projects/${project.id}`}>
                      Ver Detalles <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </FadeInView>
          ))}
        </div>
      </div>
      {lightboxSrc && (
        <Lightbox src={lightboxSrc} alt="Imagen del proyecto" onClose={() => setLightboxSrc(null)} />
      )}
    </section>
  );
}
