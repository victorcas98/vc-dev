import { notFound } from "next/navigation";

import ArticleContent from "@/components/articles/ArticleContent";
import ArticleHeader from "@/components/articles/ArticleHeader";
import { getArticle } from "@/lib/services/articles";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ArticlePage({
  params,
}: Props) {
  const { slug } = await params;

  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-8 py-16 w-full">

      <ArticleHeader article={article} />

      <div className="mt-16">
        <ArticleContent
          content={article.content}
        />
      </div>

    </main>
  );
}