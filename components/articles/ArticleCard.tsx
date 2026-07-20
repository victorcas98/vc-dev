import Link from "next/link";
import Image from "next/image";

import { Article } from "@/types/article";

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
            <div className="relative w-full h-32">
                <Image
                    src={article.coverImage}
                    alt={article.title}
                    fill
                    className="object-cover bg-green-200"
                />
            </div>

            <div className="space-y-4 p-6 ">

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

                    •

                    {article.readingTime} min

                </footer>

            </div>

        </Link>
    );
}