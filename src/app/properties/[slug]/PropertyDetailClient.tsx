"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Bath,
  BedDouble,
  Calendar,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Share2,
} from "lucide-react";
import PropertyCard from "@/components/properties/PropertyCard";
import { getAgentById, properties } from "@/data";
import { formatPrice } from "@/lib/utils";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { badgeColor, cn } from "@/lib/utils";
import { Property } from "@/types";

export default function PropertyDetailClient({ property }: { property: Property }) {
  const agent = getAgentById(property.agentId);
  const related = properties.filter((p) => p.id !== property.id).slice(0, 3);

  return (
    <>
      <section className="relative h-[420px] overflow-hidden md:h-[520px]">
        <Image
          src={property.image}
          alt={property.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="container-rh relative flex h-full flex-col justify-end pb-10 pt-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-3 flex flex-wrap gap-2">
              {property.badges?.map((badge) => (
                <span
                  key={badge}
                  className={cn("px-3 py-1 text-xs font-bold uppercase", badgeColor(badge))}
                >
                  {badge}
                </span>
              ))}
              <span className="bg-white px-3 py-1 text-xs font-semibold uppercase text-heading">
                {property.status}
              </span>
            </div>
            <h1 className="mb-2 text-3xl font-bold text-white md:text-5xl">{property.title}</h1>
            <p className="flex items-center gap-2 text-white/80">
              <MapPin size={16} className="text-primary" />
              {property.address}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-rh">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-10">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
              >
                <span className="text-2xl font-bold text-primary sm:text-3xl">{formatPrice(property)}</span>
                <div className="flex flex-wrap gap-4 gap-y-2 text-sm sm:gap-6">
                  <span className="flex items-center gap-2">
                    <BedDouble size={18} className="text-primary" />
                    {property.bedrooms} Beds
                  </span>
                  <span className="flex items-center gap-2">
                    <Bath size={18} className="text-primary" />
                    {property.bathrooms} Baths
                  </span>
                  <span className="flex items-center gap-2">
                    <Maximize2 size={18} className="text-primary" />
                    {property.area} {property.areaUnit}
                  </span>
                </div>
              </motion.div>

              <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="mb-10 grid grid-cols-2 gap-3 md:grid-cols-4">
                {property.gallery.map((img, i) => (
                  <motion.div
                    key={img}
                    variants={fadeUp}
                    custom={i}
                    className={`relative overflow-hidden ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="25vw" />
                  </motion.div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                <h2 className="mb-4 text-2xl font-semibold text-heading">Description</h2>
                <p className="mb-8 leading-relaxed">{property.description}</p>

                <h3 className="mb-4 text-xl font-semibold text-heading">Features</h3>
                <ul className="mb-8 grid gap-3 sm:grid-cols-2">
                  {property.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <span className="h-1.5 w-1.5 bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-2 text-sm text-muted">
                  <Calendar size={16} />
                  Added: {property.addedDate}
                </div>
              </motion.div>
            </div>

            <aside>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="sticky top-28 border border-border bg-surface p-6"
              >
                {agent && (
                  <>
                    <div className="mb-6 text-center">
                      <div className="relative mx-auto mb-4 h-24 w-24 overflow-hidden rounded-full">
                        <Image src={agent.image} alt={agent.name} fill className="object-cover" />
                      </div>
                      <h3 className="text-lg font-semibold text-heading">{agent.name}</h3>
                      <p className="text-sm text-muted">{agent.agency}</p>
                    </div>
                    <div className="space-y-3 border-t border-border pt-4 text-sm">
                      <p className="flex items-center gap-3">
                        <Phone size={16} className="text-primary" />
                        {agent.phone}
                      </p>
                      <p className="flex items-center gap-3">
                        <Phone size={16} className="text-primary" />
                        Office: {agent.office}
                      </p>
                      <p className="flex items-center gap-3">
                        <Mail size={16} className="text-primary" />
                        {agent.email}
                      </p>
                    </div>
                    <Link href={`/agents/${agent.slug}`} className="btn-primary mt-6 w-full text-center">
                      View Agent Profile
                    </Link>
                  </>
                )}
                <button type="button" className="btn-outline mt-3 w-full">
                  <Share2 size={16} />
                  Share Property
                </button>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-rh">
          <h2 className="section-title mb-8">Related Properties</h2>
          <div className="grid-responsive-3">
            {related.map((p) => (
              <PropertyCard key={p.id} property={p} variant="compact" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
