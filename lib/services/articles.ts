import { Article } from "@/types/article";

const articles: Article[] = [
  {
    id: "1",
    slug: "react-usememo",

    title: "Understanding useMemo",

    description:
      "Learn how and when to use useMemo.",

    coverImage: "/images/article01.webp",

    tags: ["React"],

    readingTime: 8,

    createdAt: "2026-07-16",

    updatedAt: "2026-07-16",

    content: "# Hello World",
  },
  {
    id: "2",
    slug: "react-usememo",

    title: "Understanding useMemo",

    description:
      "Learn how and when to use useMemo.",

    coverImage: "/images/article01.webp",

    tags: ["React"],

    readingTime: 8,

    createdAt: "2026-07-16",

    updatedAt: "2026-07-16",

    content: "# Hello World",
  },
  {
    id: "3",
    slug: "react-usememo",

    title: "Understanding useMemo",

    description:
      "Learn how and when to use useMemo.",

    coverImage: "/images/article01.webp",

    tags: ["React"],

    readingTime: 8,

    createdAt: "2026-07-16",

    updatedAt: "2026-07-16",

    content: "# Hello World",
  },
  {
    id: "4",
    slug: "react-usememo",

    title: "Understanding useMemo",

    description:
      "Learn how and when to use useMemo.",

    coverImage: "/images/article01.webp",

    tags: ["React"],

    readingTime: 8,

    createdAt: "2026-07-16",

    updatedAt: "2026-07-16",

    content: "# Hello World",
  },
];

export async function getArticles() {
  return articles;
}

export async function getArticle(slug: string) {
  return articles.find(article => article.slug === slug);
}