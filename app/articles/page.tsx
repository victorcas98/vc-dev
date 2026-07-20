import ArticleCard from "@/components/articles/ArticleCard";
import { getArticles } from "@/lib/services/articles";

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <main className="mx-auto max-w-5xl px-8 py-16 w-full">
      <h1 className="mb-12 text-6xl text-primary">
        Articles
      </h1>

      <section className="flex flex-col gap-12 w-full">
        {articles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
          />
        ))}
      </section>
    </main>
  );
}