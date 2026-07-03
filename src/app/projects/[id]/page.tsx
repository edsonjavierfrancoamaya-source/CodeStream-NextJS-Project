import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params;
  const project = projects.find((p) => p.id === id);
  if (!project) {
    return { title: 'Proyecto no encontrado' };
  }
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.imageUrl }],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: [project.imageUrl],
    },
  };
}

export default async function ProjectPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="mb-8">
        <Button asChild variant="ghost" className="pl-0">
          <Link href="/#projects">
                <ArrowLeft className="mr-2" />
                Volver a Proyectos
          </Link>
        </Button>
      </div>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div className="relative h-80 md:h-full w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">{project.title}</h1>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
          <p className="text-lg text-foreground/80">{project.longDescription}</p>
          <div className="flex items-center gap-4 pt-4">
            {project.liveUrl && (
              <Button asChild>
                <Link href={project.liveUrl} target="_blank">
                      <ExternalLink className="mr-2" />
                  Demo en Vivo
                </Link>
              </Button>
            )}
            {project.repoUrl && (
              <Button asChild variant="outline">
                <Link href={project.repoUrl} target="_blank">
                      <Github className="mr-2" />
                  Código Fuente
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
