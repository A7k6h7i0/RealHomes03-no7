"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bath, BedDouble, Camera, Maximize2 } from "lucide-react";
import { getAgentById } from "@/data";
import { formatPrice, badgeColor, cn } from "@/lib/utils";
import { Property } from "@/types";
import { scaleIn } from "@/lib/animations";

interface PropertyCardProps {
  property: Property;
  variant?: "default" | "compact" | "featured";
  index?: number;
}

export default function PropertyCard({
  property,
  variant = "default",
  index = 0,
}: PropertyCardProps) {
  const agent = getAgentById(property.agentId);

  if (variant === "featured") {
    return (
      <motion.article
        variants={scaleIn}
        custom={index}
        className="group overflow-hidden bg-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
      >
        <Link href={`/properties/${property.slug}`} className="block">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="property-card-image object-cover"
              sizes="(max-width:768px) 100vw, 33vw"
            />
            {property.badges?.map((badge) => (
              <span
                key={badge}
                className={cn(
                  "absolute left-3 top-3 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide",
                  badgeColor(badge)
                )}
              >
                {badge}
              </span>
            ))}
          </div>
          <div className="p-6">
            <h3 className="mb-3 text-lg font-semibold text-heading transition-colors group-hover:text-primary">
              {property.title}
            </h3>
            <p className="mb-4 line-clamp-2 text-sm leading-relaxed">{property.description}</p>
            <div className="mb-4 flex flex-wrap gap-4 border-b border-border pb-4 text-sm">
              <span className="flex items-center gap-1.5">
                <BedDouble size={15} className="text-primary" />
                {property.bedrooms}
              </span>
              <span className="flex items-center gap-1.5">
                <Bath size={15} className="text-primary" />
                {property.bathrooms}
              </span>
              <span className="flex items-center gap-1.5">
                <Maximize2 size={15} className="text-primary" />
                {property.area} {property.areaUnit}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                {property.status}
              </span>
              <span className="text-lg font-bold text-heading">{formatPrice(property)}</span>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  if (variant === "compact") {
    return (
      <motion.article
        variants={scaleIn}
        className="group overflow-hidden bg-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
      >
        <Link href={`/properties/${property.slug}`} className="block">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="property-card-image object-cover"
              sizes="(max-width:768px) 100vw, 25vw"
            />
            {property.badges?.map((badge) => (
              <span
                key={badge}
                className={cn(
                  "absolute left-3 top-3 px-2 py-0.5 text-[10px] font-bold uppercase",
                  badgeColor(badge)
                )}
              >
                {badge}
              </span>
            ))}
          </div>
          <div className="p-5">
            <h3 className="mb-2 text-base font-semibold text-heading group-hover:text-primary">
              {property.title}
            </h3>
            <p className="mb-3 line-clamp-2 text-sm">{property.description}</p>
            <div className="mb-3 flex gap-3 text-xs">
              <span className="flex items-center gap-1">
                <BedDouble size={13} className="text-primary" /> {property.bedrooms}
              </span>
              <span className="flex items-center gap-1">
                <Bath size={13} className="text-primary" /> {property.bathrooms}
              </span>
              <span className="flex items-center gap-1">
                <Maximize2 size={13} className="text-primary" /> {property.area}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="text-[11px] font-semibold uppercase text-primary">{property.status}</span>
              <span className="text-sm font-bold text-heading">{formatPrice(property)}</span>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      variants={scaleIn}
      className="group overflow-hidden bg-white shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)]"
    >
      <Link href={`/properties/${property.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={property.image}
            alt={property.title}
            fill
            className="property-card-image object-cover"
            sizes="(max-width:768px) 100vw, 33vw"
          />
          <div className="absolute right-3 top-3 flex items-center gap-1.5 bg-dark/70 px-2 py-1 text-xs text-white">
            <Camera size={12} />
            {property.gallery.length}
          </div>
          {property.badges?.map((badge) => (
            <span
              key={badge}
              className={cn(
                "absolute left-3 top-3 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide",
                badgeColor(badge)
              )}
            >
              {badge}
            </span>
          ))}
          {property.type && (
            <span className="absolute bottom-3 left-3 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase text-heading">
              {property.type}
            </span>
          )}
          <span className="absolute bottom-3 right-3 bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase text-white">
            {property.status}
          </span>
        </div>
        <div className="p-5">
          <h3 className="mb-1 text-lg font-semibold text-heading transition-colors group-hover:text-primary">
            {property.title}
          </h3>
          <p className="mb-3 text-sm text-muted">{property.address}</p>
          <div className="mb-4 flex flex-wrap gap-4 border-b border-border pb-4 text-sm">
            <div className="text-center">
              <span className="block text-[11px] uppercase text-muted">Bedrooms</span>
              <span className="font-semibold text-heading">{property.bedrooms}</span>
            </div>
            <div className="text-center">
              <span className="block text-[11px] uppercase text-muted">Bathrooms</span>
              <span className="font-semibold text-heading">{property.bathrooms}</span>
            </div>
            <div className="text-center">
              <span className="block text-[11px] uppercase text-muted">Area</span>
              <span className="font-semibold text-heading">
                {property.area}
                {property.areaUnit}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-lg font-bold text-heading sm:text-xl">{formatPrice(property)}</span>
            {agent && (
              <div className="flex items-center gap-2">
                <Image
                  src={agent.image}
                  alt={agent.name}
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                />
                <div className="text-right">
                  <p className="text-xs font-semibold text-heading">{agent.name}</p>
                  <p className="text-[10px] text-muted">{agent.agency}</p>
                </div>
              </div>
            )}
          </div>
          <p className="mt-3 text-xs text-muted">Added: {property.addedDate}</p>
        </div>
      </Link>
    </motion.article>
  );
}
