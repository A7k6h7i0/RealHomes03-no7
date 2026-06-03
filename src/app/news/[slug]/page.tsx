import { notFound } from "next/navigation";
import NewsDetailClient from "./NewsDetailClient";
import { blogPosts, getBlogBySlug } from "@/data";

export function generateStaticParams() {
  return blogPosts.map((b) => ({ slug: b.slug }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();
  return <NewsDetailClient post={post} />;
}
