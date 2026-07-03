export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  imageUrl: string;
  imageHint: string;
  liveUrl?: string;
  repoUrl?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  title: string;
  quote: string;
  imageUrl: string;
  imageHint: string;
};

export type Skill = string;

export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  imageUrl: string;
};
