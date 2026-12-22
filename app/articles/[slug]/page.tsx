import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/ArticleBody";
import { articles, getArticle } from "@/lib/articles";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return {};

  const title = article.seoTitle ?? article.title;
  const description = article.metaDescription ?? article.excerpt;
  const keywords = article.primaryKeyword
    ? [article.primaryKeyword, ...article.keywords]
    : article.keywords;

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: "article",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  return <ArticleBody article={article} />;
}
