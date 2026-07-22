import { collection, getDocs, orderBy, query, where, limit, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Article } from "@/types/article";

function formatDate(value: unknown): string {
  return (value as Timestamp)?.toDate().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }) ?? "";
}

function toArticle(id: string, data: Record<string, unknown>): Article {
  return {
    ...data,
    id,
    createdAt: formatDate(data.createdAt),
    updatedAt: formatDate(data.updatedAt),
  } as Article;
}

export async function getArticles(): Promise<Article[]> {
  const q = query(collection(db, "articles"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => toArticle(d.id, d.data()));
}

export async function getArticle(slug: string): Promise<Article | null> {
  const q = query(collection(db, "articles"), where("slug", "==", slug), limit(1));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return toArticle(d.id, d.data());
}
