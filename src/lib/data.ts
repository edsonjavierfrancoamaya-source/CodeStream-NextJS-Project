import type { Project, Testimonial, Skill } from '@/lib/types';

export const projects: Project[] = [
  {
    id: 'e-commerce-platform',
    title: 'Modern E-commerce Platform',
    description: 'A feature-rich online store with a custom CMS.',
    longDescription: 'This project involved building a full-stack e-commerce solution from scratch. It features a modern, responsive design, a secure checkout process with Stripe integration, and a custom content management system for easy product updates. The backend is built with Node.js and Express, while the frontend leverages React and Next.js for server-side rendering and optimal performance.',
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    imageUrl: 'https://picsum.photos/seed/101/600/400',
    imageHint: 'website screenshot',
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'corporate-portfolio',
    title: 'Corporate Portfolio',
    description: 'A sleek portfolio website for a design agency.',
    longDescription: 'A visually-driven portfolio website designed to showcase the creative work of a design agency. The site features smooth animations, a filterable project gallery, and a clean, minimalist aesthetic. Built with Gatsby for speed and GSAP for animations, it provides an engaging user experience that highlights the agency\'s talent.',
    technologies: ['Gatsby', 'React', 'GSAP', 'Styled Components', 'Contentful'],
    imageUrl: 'https://picsum.photos/seed/102/600/400',
    imageHint: 'interface design',
    liveUrl: '#',
  },
  {
    id: 'booking-app',
    title: 'Mobile Booking App',
    description: 'A cross-platform app for booking appointments.',
    longDescription: 'This cross-platform mobile application allows users to book appointments with various service providers. Developed using React Native, it provides a native look and feel on both iOS and Android. Features include real-time availability, push notifications, and a user-friendly interface. The backend is powered by Firebase for authentication, database, and cloud functions.',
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
    title: 'CEO of Innovate Inc.',
    quote: 'CodeStream delivered an exceptional product that exceeded our expectations. Their attention to detail and commitment to quality is unparalleled. Highly recommended!',
    imageUrl: 'https://picsum.photos/seed/201/100/100',
    imageHint: 'person portrait',
  },
  {
    id: '2',
    name: 'John Smith',
    title: 'Founder of Tech Startup',
    quote: 'Working with CodeStream was a breeze. They are professional, responsive, and incredibly talented. Our new website has received fantastic feedback from our users.',
    imageUrl: 'https://picsum.photos/seed/202/100/100',
    imageHint: 'man face',
  },
  {
    id: '3',
    name: 'Sarah Lee',
    title: 'Marketing Director at Creative Co.',
    quote: 'The team at CodeStream is top-notch. They understood our vision and brought it to life beautifully. The entire process was smooth and collaborative.',
    imageUrl: 'https://picsum.photos/seed/203/100/100',
    imageHint: 'woman smiling',
  },
];

export const skills: Skill[] = [
  'HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express',
  'Python', 'Django', 'PostgreSQL', 'MongoDB', 'Firebase', 'GraphQL', 'REST APIs',
  'Docker', 'Git & GitHub', 'Agile Methodologies', 'UI/UX Design'
];
