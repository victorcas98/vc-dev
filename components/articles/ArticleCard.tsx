import Link from "next/link";

import { Article } from "@/types/article";
import GradientImage from "./GradientImage";

interface Props {
    article: Article;
}

export default function ArticleCard({
    article,
}: Props) {
    return (
        <Link
            href={`/articles/${article.slug}`}
            className="w-full transition-transform hover:scale-105"
            id={article.id}
        >
            <GradientImage slug={article.slug} />
            <div className="space-y-4 p-6 bg-surface rounded">
                <div className="flex gap-2">
                    {article.tags.map(tag => (
                        <span
                            key={tag}
                            className="rounded-full bg-primary px-3 py-1 text-xs"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <h2 className="text-3xl text-primary">
                    {article.title}
                </h2>
                <p>
                    {article.description}
                </p>
                <footer className="text-sm opacity-70">
                    {article.createdAt}
                    {article.readingTime ? <> • {article.readingTime} min</> : null}
                </footer>
            </div>
        </Link>
    );
}