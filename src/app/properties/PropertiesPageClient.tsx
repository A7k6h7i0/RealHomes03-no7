"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Grid3X3, List, SlidersHorizontal } from "lucide-react";
import PropertyCard from "@/components/properties/PropertyCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { properties } from "@/data";
import { staggerContainer } from "@/lib/animations";

export default function PropertiesPageClient() {
  const searchParams = useSearchParams();
  const statusFilter = searchParams.get("status");
  const featuredFilter = searchParams.get("featured");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (statusFilter === "sale" && p.status !== "For Sale") return false;
      if (statusFilter === "rent" && p.status !== "For Rent") return false;
      if (featuredFilter === "true" && !p.badges?.includes("Featured")) return false;
      return true;
    });
  }, [statusFilter, featuredFilter]);

  return (
    <>
      <section className="relative flex h-[320px] items-center justify-center bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=600&fit=crop')",
          }}
        />
        <div className="container-rh relative pt-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white md:text-5xl"
          >
            Properties
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-white/70"
          >
            Browse our complete property listings
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-rh">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <p className="text-sm">
              Showing <strong className="text-heading">{filtered.length}</strong> properties
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="flex items-center gap-2 border border-border px-4 py-2 text-sm font-semibold text-heading hover:border-primary hover:text-primary"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>
              <div className="flex border border-border">
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  className={`p-2.5 ${view === "grid" ? "bg-primary text-white" : "text-heading hover:bg-surface"}`}
                  aria-label="Grid view"
                >
                  <Grid3X3 size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setView("list")}
                  className={`p-2.5 ${view === "list" ? "bg-primary text-white" : "text-heading hover:bg-surface"}`}
                  aria-label="List view"
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          <SectionHeader
            subtitle="All"
            title="Property Listings"
            description="Find your perfect home from our curated collection."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className={
              view === "grid"
                ? "grid-responsive"
                : "flex flex-col gap-4 sm:gap-6"
            }
          >
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
