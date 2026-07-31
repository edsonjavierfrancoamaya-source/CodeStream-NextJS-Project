# CodeStream · Portafolio Profesional

[![Next.js](https://img.shields.io/badge/Next.js-15.3-000?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-000?logo=shadcnui)](https://ui.shadcn.com)
[![CI](https://github.com/edsonjavierfrancoamaya-source/CodeStream-NextJS-Project/actions/workflows/ci.yml/badge.svg)](https://github.com/edsonjavierfrancoamaya-source/CodeStream-NextJS-Project/actions/workflows/ci.yml)

Portafolio web personal de **CodeStream** — Desarrollador Web Full-Stack. Diseñado con un enfoque en rendimiento, accesibilidad y experiencia de usuario.

![Vista previa](https://picsum.photos/seed/codestream/1200/630)

---

## ✨ Características

- **Modo oscuro/claro** con persistencia en localStorage
- **SEO optimizado** — Open Graph, Twitter Cards, JSON-LD, sitemap dinámico
- **Accesibilidad** — Skip link, roles ARIA, `aria-current`, navegación por teclado
- **Blog** — Artículos sobre desarrollo web con generación estática
- **Formulario de contacto** funcional con Resend
- **Lightbox** para imágenes de proyectos
- **Animaciones** al hacer scroll con IntersectionObserver
- **Scroll spy** en la navegación
- **Totalmente responsivo**

## 🛠️ Stack

| Tecnología | Propósito |
|---|---|
| **Next.js 15** (App Router) | Framework React con renderizado híbrido |
| **React 18** | UI interactiva |
| **TypeScript** | Tipado estático |
| **Tailwind CSS 3** | Estilos utilitarios |
| **shadcn/ui** | Componentes accesibles (Radix UI) |
| **Lucide** | Iconos SVG |
| **React Hook Form + Zod** | Validación de formularios |
| **Resend** | Envío de emails |
| **Embla Carousel** | Carrusel de testimonios |

## 🚀 Empezar

```bash
npm install
npm run dev
```

Abrir [http://localhost:9002](http://localhost:9002).

### Variables de entorno

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=Tu número
NEXT_PUBLIC_GITHUB_URL=Tu perfil de GitHub
NEXT_PUBLIC_LINKEDIN_URL=Tu perfil de LinkedIn
NEXT_PUBLIC_SITE_URL=https://tusitio.com
RESEND_API_KEY=tu_api_key       # Para el formulario de contacto
CONTACT_EMAIL=tu@email.com       # Donde recibir los mensajes
NEXT_PUBLIC_GA_ID=G-XXXXXXXX    # Google Analytics (opcional)
```

## 📦 Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia servidor de desarrollo (puerto 9002) |
| `npm run build` | Build de producción |
| `npm start` | Inicia servidor de producción |
| `npm run lint` | Linting |
| `npm run typecheck` | Verificación de tipos |

## 📁 Estructura

```
src/
├── app/              # App Router (páginas, layout, API)
│   ├── blog/         # Páginas del blog
│   └── projects/     # Detalle de proyectos
├── components/
│   ├── sections/     # Secciones del portafolio
│   └── ui/           # Componentes shadcn/ui
├── lib/              # Datos estáticos, tipos, utilidades
├── hooks/            # Custom hooks
└── types/            # Declaraciones de tipos
```

---

Hecho con ❤️ por CodeStream
