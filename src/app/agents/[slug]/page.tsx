import { notFound } from "next/navigation";
import AgentDetailClient from "./AgentDetailClient";
import { agents, getAgentBySlug } from "@/data";

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const agent = getAgentBySlug(slug);
  if (!agent) notFound();
  return <AgentDetailClient agent={agent} />;
}
