import { notFound } from "next/navigation";
import PropertyDetailClient from "./PropertyDetailClient";
import { getPropertyBySlug, properties } from "@/data";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();
  return <PropertyDetailClient property={property} />;
}
