import type { Project, Testimonial, Skill } from '@/lib/types';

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
