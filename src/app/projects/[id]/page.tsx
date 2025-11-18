import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-12 md:py-24">
          <div className="mb-8">
            <Button asChild variant="ghost" className="pl-0">
              <Link href="/#projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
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
                data-ai-hint={project.imageHint}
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
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo en Vivo
                    </Link>
                  </Button>
                )}
                {project.repoUrl && (
                  <Button asChild variant="outline">
                    <Link href={project.repoUrl} target="_blank">
                      <Github className="mr-2 h-4 w-4" />
                      Código Fuente
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
