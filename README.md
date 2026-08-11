# CodeStream - Portafolio personal

Mi portafolio web como desarrollador full-stack. Construido con Next.js 15 (App Router), TypeScript y Tailwind, desplegado en Vercel.

## Qué tiene

- Modo oscuro/claro con persistencia en localStorage
- Blog con generación estática (SSG) y artículos sobre desarrollo
- Formulario de contacto funcional con Resend
- SEO básico: Open Graph, sitemap dinámico y JSON-LD
- Accesibilidad: skip link, roles ARIA y navegación por teclado
- Animaciones de scroll con IntersectionObserver (respetando `prefers-reduced-motion`)

## Stack

| Tecnología | Uso |
|---|---|
| Next.js 15 (App Router) | Framework, renderizado híbrido |
| React 18 | UI |
| TypeScript | Tipado |
| Tailwind CSS 3 | Estilos |
| shadcn/ui (Radix) | Componentes accesibles |
| React Hook Form + Zod | Validación del formulario |
| Resend | Envío de emails |

## Decisiones de arquitectura

- **Blog SSG en vez de CMS**: los posts viven como Markdown en el repo. Para un portafolio no necesitaba la complejidad de un headless CMS, y el build estático es gratis en Vercel.
- **shadcn/ui sobre una librería de componentes completa**: solo copio los componentes que uso, mantengo el bundle liviano y los estilos consistentes con Tailwind.
- **Puerto 9002 en desarrollo**: para no chocar con otros proyectos Next.js locales (la boutique usa el 3000).

## Correrlo

```bash
npm install
npm run dev
```

Abrir http://localhost:9002

### Variables de entorno

```env
NEXT_PUBLIC_SITE_URL=https://tusitio.com
RESEND_API_KEY=tu_api_key
CONTACT_EMAIL=tu@email.com
NEXT_PUBLIC_WHATSAPP_NUMBER=Tu numero
NEXT_PUBLIC_GITHUB_URL=Tu perfil de GitHub
NEXT_PUBLIC_LINKEDIN_URL=Tu perfil de LinkedIn
NEXT_PUBLIC_GA_ID=G-XXXXXXXX  # opcional
```

## Scripts

| Comando | Descripcion |
|---|---|
| `npm run dev` | Servidor de desarrollo (puerto 9002) |
| `npm run build` | Build de produccion |
| `npm start` | Servidor de produccion |
| `npm run lint` | Linting |
| `npm run typecheck` | Verificacion de tipos |

## CI

GitHub Actions corre lint, typecheck y build en cada push (ver `.github/workflows/ci.yml`).
