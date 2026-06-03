"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, Building2 } from "lucide-react";
import PropertyCard from "@/components/properties/PropertyCard";
import { properties } from "@/data";
import { Agent } from "@/types";

export default function AgentDetailClient({ agent }: { agent: Agent }) {
  const agentProperties = properties.filter((p) => p.agentId === agent.id);

  return (
    <>
      <section className="relative flex h-[280px] items-end bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=400&fit=crop')",
          }}
        />
        <div className="container-rh relative pb-10 pt-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-end gap-6">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-primary">
              <Image src={agent.image} alt={agent.name} fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white md:text-4xl">{agent.name}</h1>
              <p className="text-white/70">{agent.agency}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-rh">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="mb-4 text-2xl font-semibold text-heading">About {agent.name}</h2>
              <p className="mb-8 leading-relaxed">{agent.bio}</p>

              <h3 className="mb-6 text-xl font-semibold text-heading">
                Listed Properties ({agentProperties.length})
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {agentProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} variant="compact" />
                ))}
              </div>
            </div>

            <aside>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="sticky top-28 border border-border bg-surface p-6"
              >
                <h3 className="mb-5 text-lg font-semibold text-heading">Contact Info</h3>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-center gap-3">
                    <Phone size={18} className="text-primary" />
                    {agent.phone}
                  </li>
                  <li className="flex items-center gap-3">
                    <Building2 size={18} className="text-primary" />
                    Office: {agent.office}
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail size={18} className="text-primary" />
                    {agent.email}
                  </li>
                </ul>
                <div className="mt-6 border-t border-border pt-6 text-center">
                  <span className="text-3xl font-bold text-primary">{agent.listedCount}</span>
                  <p className="text-xs uppercase text-muted">Total Listings</p>
                </div>
                <Link href="/contact" className="btn-primary mt-6 block text-center">
                  Contact Agent
                </Link>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
