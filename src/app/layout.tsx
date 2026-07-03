import type {Metadata} from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { ScrollToTop } from '@/components/scroll-to-top';
import { GoogleAnalytics } from '@next/third-parties/google';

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
  keywords: ['desarrollador web', 'full-stack', 'React', 'Next.js', 'TypeScript', 'portafolio', 'Colombia'],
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
    url: '/',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CodeStream | Desarrollador Web Full-Stack',
    description: 'Creando experiencias digitales fluidas desde el concepto hasta la implementación.',
    images: ['/og-image.png'],
  },
  other: {
    'theme-color': '#24305E',
  },
};

function JsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'CodeStream',
    givenName: 'Edson Javier',
    familyName: 'Franco Amaya',
    jobTitle: 'Desarrollador Web Full-Stack',
    url: siteUrl,
    sameAs: [
      process.env.NEXT_PUBLIC_GITHUB_URL,
      process.env.NEXT_PUBLIC_LINKEDIN_URL,
    ].filter(Boolean),
    knowsAbout: ['React', 'Next.js', 'TypeScript', 'Node.js', 'JavaScript', 'Desarrollo Web', 'UI/UX'],
    worksFor: {
      '@type': 'Organization',
      name: 'CodeStream',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} !scroll-smooth`} suppressHydrationWarning>
      <head>
        <JsonLd />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>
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
          <ScrollToTop />
          <Toaster />
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  );
}
