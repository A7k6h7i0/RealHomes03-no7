"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Agent } from "@/types";
import { scaleIn, staggerContainer } from "@/lib/animations";

interface AgentCardProps {
  agent: Agent;
}

export default function AgentCard({ agent }: AgentCardProps) {
  return (
    <motion.article
      variants={scaleIn}
      className="group overflow-hidden bg-white text-center shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
    >
      <Link href={`/agents/${agent.slug}`}>
        <div className="relative mx-auto mt-8 h-32 w-32 overflow-hidden rounded-full border-4 border-primary/20 transition-colors group-hover:border-primary">
          <Image
            src={agent.image}
            alt={agent.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="128px"
          />
        </div>
        <div className="p-6">
          <h3 className="mb-1 text-lg font-semibold text-heading group-hover:text-primary">
            {agent.name}
          </h3>
          <p className="mb-4 text-sm text-muted">{agent.agency}</p>
          <div className="border-t border-border pt-4">
            <span className="text-2xl font-bold text-primary">{agent.listedCount}</span>
            <p className="text-xs uppercase tracking-wide text-muted">Listed Properties</p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function AgentGrid({ agents }: { agents: Agent[] }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="grid-responsive-4"
    >
      {agents.map((agent) => (
        <AgentCard key={agent.id} agent={agent} />
      ))}
    </motion.div>
  );
}
