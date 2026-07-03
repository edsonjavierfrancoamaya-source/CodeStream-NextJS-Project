import type { Project, Testimonial, Skill, BlogPost } from '@/lib/types';

export const projects: Project[] = [
  {
    id: 'e-commerce-platform',
    title: 'Plataforma de E-commerce Moderna',
    description: 'Una tienda en línea rica en funciones con un CMS personalizado.',
    longDescription: 'Este proyecto implicó la construcción de una solución de comercio electrónico full-stack desde cero. Cuenta con un diseño moderno y responsivo, un proceso de pago seguro con integración de Stripe y un sistema de gestión de contenido personalizado para facilitar las actualizaciones de productos. El backend está construido con Node.js y Express, mientras que el frontend aprovecha React y Next.js para el renderizado del lado del servidor y un rendimiento óptimo.',
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    imageUrl: 'https://picsum.photos/seed/101/600/400',
    imageHint: 'website screenshot',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'corporate-portfolio',
    title: 'Portafolio Corporativo',
    description: 'Un elegante sitio web de portafolio para una agencia de diseño.',
    longDescription: 'Un sitio web de portafolio visualmente atractivo diseñado para mostrar el trabajo creativo de una agencia de diseño. El sitio presenta animaciones fluidas, una galería de proyectos filtrable y una estética limpia y minimalista. Construido con Gatsby para la velocidad y GSAP para las animaciones, proporciona una experiencia de usuario atractiva que resalta el talento de la agencia.',
    technologies: ['Gatsby', 'React', 'GSAP', 'Styled Components', 'Contentful'],
    imageUrl: 'https://picsum.photos/seed/102/600/400',
    imageHint: 'interface design',
    liveUrl: '#',
  },
  {
    id: 'booking-app',
    title: 'Aplicación Móvil de Reservas',
    description: 'Una aplicación multiplataforma para reservar citas.',
    longDescription: 'Esta aplicación móvil multiplataforma permite a los usuarios reservar citas con varios proveedores de servicios. Desarrollada con React Native, proporciona una apariencia nativa tanto en iOS como en Android. Las características incluyen disponibilidad en tiempo real, notificaciones push y una interfaz fácil de usar. El backend está impulsado por Firebase para autenticación, base de datos y funciones en la nube.',
    technologies: ['React Native', 'Firebase', 'TypeScript', 'Redux'],
    imageUrl: 'https://picsum.photos/seed/103/600/400',
    imageHint: 'app interface',
    repoUrl: '#',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jane Doe',
    title: 'CEO de Innovate Inc.',
    quote: 'CodeStream entregó un producto excepcional que superó nuestras expectativas. Su atención al detalle y compromiso con la calidad no tienen comparación. ¡Muy recomendado!',
    imageUrl: 'https://picsum.photos/seed/201/100/100',
    imageHint: 'person portrait',
  },
  {
    id: '2',
    name: 'John Smith',
    title: 'Fundador de Tech Startup',
    quote: 'Trabajar con CodeStream fue muy fácil. Son profesionales, receptivos e increíblemente talentosos. Nuestro nuevo sitio web ha recibido comentarios fantásticos de nuestros usuarios.',
    imageUrl: 'https://picsum.photos/seed/202/100/100',
    imageHint: 'man face',
  },
  {
    id: '3',
    name: 'Sarah Lee',
    title: 'Directora de Marketing en Creative Co.',
    quote: 'El equipo de CodeStream es de primera categoría. Entendieron nuestra visión y la hicieron realidad maravillosamente. Todo el proceso fue fluido y colaborativo.',
    imageUrl: 'https://picsum.photos/seed/203/100/100',
    imageHint: 'woman smiling',
  },
];

export const skills: Skill[] = [
  'HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express',
  'Python', 'Django', 'PostgreSQL', 'MongoDB', 'Firebase', 'GraphQL', 'REST APIs',
  'Docker', 'Git & GitHub', 'Metodologías Ágiles', 'Diseño UI/UX'
];

export const blogPosts: BlogPost[] = [
  {
    id: 'optimizacion-nextjs',
    title: 'Optimización de rendimiento en Next.js',
    excerpt: 'Técnicas clave para mejorar el rendimiento de tus aplicaciones Next.js: desde Image Optimization hasta Partial Prerendering.',
    content: 'Next.js ofrece múltiples herramientas para optimizar el rendimiento. Entre las más importantes están la optimización automática de imágenes con next/image, la carga diferida de componentes con dynamic imports, y el renderizado híbrido con PPR. Implementar estas técnicas puede reducir el tiempo de carga hasta en un 60%.',
    date: '2026-06-15',
    readTime: '5 min',
    tags: ['Next.js', 'Rendimiento', 'Optimización'],
    imageUrl: 'https://picsum.photos/seed/301/600/400',
  },
  {
    id: 'typescript-avanzado',
    title: 'TypeScript avanzado: tipos condicionales y mapped types',
    excerpt: 'Domina los tipos avanzados de TypeScript para escribir código más seguro y expresivo.',
    content: 'Los tipos condicionales y mapped types son dos de las características más poderosas de TypeScript. Permiten crear tipos que se transforman basados en condiciones y mapear sobre propiedades de objetos existentes para crear nuevos tipos de forma dinámica.',
    date: '2026-05-20',
    readTime: '7 min',
    tags: ['TypeScript', 'Tipos Avanzados'],
    imageUrl: 'https://picsum.photos/seed/302/600/400',
  },
  {
    id: 'tailwind-v4',
    title: 'Novedades de Tailwind CSS v4',
    excerpt: 'Un vistazo a las características más importantes de la nueva versión de Tailwind CSS.',
    content: 'Tailwind CSS v4 trae un motor de primera generación con mejoras significativas en rendimiento, la nueva directiva @theme para personalización, y una integración más profunda con CSS nativo.',
    date: '2026-04-10',
    readTime: '4 min',
    tags: ['CSS', 'Tailwind', 'Frontend'],
    imageUrl: 'https://picsum.photos/seed/303/600/400',
  },
];
