export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  tags: string[];
  live?: string;
  repo?: string;
  cover?: string;
  featured?: boolean;
  content: string;
};
