"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";

const tabs = ["All", "For Sale", "For Rent"];

export default function HeroSearch() {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop')",
        }}
      />
      <div className="hero-overlay absolute inset-0" />

      <div className="container-rh relative z-10 w-full pt-20 pb-12 sm:pt-24 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mb-8 max-w-4xl text-center sm:mb-10"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:mb-4 sm:text-sm">
            Find Your Dream Home
          </p>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Discover Premium Properties in Miami
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Browse our curated collection of luxury homes, villas, and apartments across South Florida.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full bg-white p-4 shadow-2xl sm:p-6 md:p-8"
        >
          <div className="mb-4 flex flex-col border border-border sm:mb-5 sm:flex-row">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 py-3 text-xs font-semibold uppercase tracking-wide transition-colors sm:text-sm ${
                  activeTab === tab
                    ? "search-tab-active"
                    : "bg-surface text-heading hover:bg-border/50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                Location
              </label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  type="text"
                  placeholder="Enter city, zip or address"
                  className="w-full border border-border py-3 pl-10 pr-4 text-sm text-heading outline-none focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                Property Type
              </label>
              <select className="w-full border border-border bg-white px-3 py-3 text-sm text-heading outline-none focus:border-primary">
                <option>All Types</option>
                <option>Single Family</option>
                <option>Villa</option>
                <option>Apartment</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                Max Price
              </label>
              <select className="w-full border border-border bg-white px-3 py-3 text-sm text-heading outline-none focus:border-primary">
                <option>Any Price</option>
                <option>$500,000</option>
                <option>$1,000,000</option>
                <option>$2,000,000</option>
              </select>
            </div>
          </div>

          <button type="button" className="btn-primary btn-inline mt-4 w-full sm:mt-5 sm:w-auto">
            <Search size={18} />
            Search Properties
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="h-10 w-6 rounded-full border-2 border-white/50 p-1"
        >
          <div className="mx-auto h-2 w-1 rounded-full bg-white/80" />
        </motion.div>
      </motion.div>
    </section>
  );
}
