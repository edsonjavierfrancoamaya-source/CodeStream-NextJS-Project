import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://codestream.dev';

export const metadata: Metadata = {
  title: {
    default: 'CodeStream | Desarrollador Web Full-Stack',
    template: '%s | CodeStream',
  },
  description: 'Portafolio profesional de CodeStream, desarrollador web full-stack especializado en React, Next.js y TypeScript.',
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'CodeStream',
    title: 'CodeStream | Desarrollador Web Full-Stack',
    description: 'Creando experiencias digitales fluidas desde el concepto hasta la implementación.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'CodeStream',
    jobTitle: 'Desarrollador Web Full-Stack',
    url: siteUrl,
    sameAs: [
      process.env.NEXT_PUBLIC_GITHUB_URL,
      process.env.NEXT_PUBLIC_LINKEDIN_URL,
    ].filter(Boolean),
    knowsAbout: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Desarrollo Web'],
  };

  return (
    <html lang="es" className={`${inter.variable} !scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
        >
          Saltar al contenido principal
        </a>
        <div className="flex min-h-dvh flex-col bg-background">
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
