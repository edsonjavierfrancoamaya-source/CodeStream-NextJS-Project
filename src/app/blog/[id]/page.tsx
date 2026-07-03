import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    id: post.id,
  }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params;
  const post = blogPosts.find((p) => p.id === id);
  if (!post) {
    return { title: 'Artículo no encontrado' };
  }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.imageUrl }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.imageUrl],
    },
  };
}

export default async function BlogPostPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="mb-8">
        <Button asChild variant="ghost" className="pl-0">
          <Link href="/#blog">
            <ArrowLeft className="mr-2" />
            Volver al Blog
          </Link>
        </Button>
      </div>
      <article className="mx-auto max-w-3xl">
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-foreground/60">
            <span className="flex items-center gap-1">
              <CalendarDays className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
        </div>
        <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-lg mb-8">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="prose prose-gray dark:prose-invert max-w-none">
          <p className="text-lg leading-8 text-foreground/80">{post.content}</p>
        </div>
        <div className="mt-12 pt-8 border-t">
          <Button asChild variant="outline">
            <Link href="/#blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Más Artículos
            </Link>
          </Button>
        </div>
      </article>
    </div>
  );
}
