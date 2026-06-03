"use client";

import { motion } from "framer-motion";
import { AgentGrid } from "@/components/agents/AgentCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { agents } from "@/data";

export default function AgentsPage() {
  return (
    <>
      <section className="relative flex h-[320px] items-center justify-center bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1920&h=600&fit=crop')",
          }}
        />
        <div className="container-rh relative pt-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white md:text-5xl"
          >
            Our Agents
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-white/70"
          >
            Meet our real estate experts
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-rh">
          <SectionHeader
            subtitle="Meet Our"
            title="Real Estate Agents"
            description="Get in touch with our real estate experts who know Miami and South Florida inside out."
            align="center"
          />
          <AgentGrid agents={agents} />
        </div>
      </section>
    </>
  );
}
