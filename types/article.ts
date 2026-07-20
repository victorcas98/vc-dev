export interface Article {
  id: string;
  slug: string;

  title: string;
  description: string;

  coverImage: string;

  tags: string[];

  readingTime: number;

  createdAt: string;
  updatedAt: string;

  content: string;
}