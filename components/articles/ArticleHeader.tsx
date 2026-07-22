import Link from "next/link";

import { Article } from "@/types/article";
import GradientImage from "./GradientImage";

interface Props {
  article: Article;
}

export default function ArticleHeader({
  article,
}: Props) {
  return (
    <header className="space-y-8">

      <Link
        href="/articles"
        className="text-primary hover:underline"
      >
        ← Return to Articles
      </Link>

      <GradientImage slug={article.slug} />
      
      <h1 className="lg:text-6xl text-4xl text-primary">
        {article.title}
      </h1>

      <p className="text-2xl">
        {article.description}
      </p>

      <div className="flex gap-6 text-sm">

        <span>{article.createdAt}</span>

        <span>
          {article.readingTime} min
        </span>

      </div>

    </header>
  );
}