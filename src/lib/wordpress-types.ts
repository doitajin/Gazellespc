
export interface WpCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface WpPost {
  id: number;
  date: string;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  author: number;
  featured_media: number;
  _embedded: {
    author: {
      id: number;
      name: string;
    }[];
    'wp:featuredmedia'?: {
      source_url: string;
      alt_text: string;
    }[];
    'wp:term': WpCategory[][];
  };
}

export interface WpCaseStudy {
  id: number;
  date: string;
  slug: string;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  featured_media: number;
  _embedded: {
    'wp:featuredmedia'?: {
      source_url: string;
      alt_text: string;
    }[];
    'wp:term'?: WpCategory[][];
  };
}
