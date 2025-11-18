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
