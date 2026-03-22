export interface NavItem {
  label: string;
  href: string;
  dropdown?: NavItem[];
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Resource {
  title: string;
  description: string;
  link: string;
}

export interface GalleryImage {
  url: string;
  alt: string;
}
