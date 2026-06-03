"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Home, Users, TrendingUp } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { fadeUp, staggerContainer } from "@/lib/animations";

const stats = [
  { icon: Home, value: "500+", label: "Properties Listed" },
  { icon: Users, value: "33,000+", label: "Happy Customers" },
  { icon: Award, value: "4.7", label: "Average Rating" },
  { icon: TrendingUp, value: "12+", label: "Years Experience" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative flex h-[320px] items-center justify-center bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=600&fit=crop')",
          }}
        />
        <div className="container-rh relative pt-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white md:text-5xl"
          >
            About RealHomes
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-white/70"
          >
            Your trusted partner in real estate
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-rh">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="section-subtitle">Who We Are</p>
              <h2 className="section-title">Handcrafted Real Estate Experience</h2>
              <p className="mb-4 leading-relaxed">
                RealHomes is a handcrafted WordPress theme for real estate websites, recreated here
                as a modern React application. We provide design variations, a high level of
                customizability, and advanced functionality for property search and listings.
              </p>
              <p className="mb-6 leading-relaxed">
                Our team of expert agents serves Miami, Coral Gables, Hollywood, and surrounding
                South Florida communities with dedication and local market knowledge.
              </p>
              <Link href="/properties" className="btn-primary">
                Browse Properties
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop"
                alt="Luxury home"
                fill
                className="object-cover"
                sizes="50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-rh">
          <SectionHeader
            subtitle="Our Numbers"
            title="Trusted by Thousands"
            align="center"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid-responsive-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                className="bg-white p-8 text-center shadow-[var(--shadow-card)]"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center bg-primary/10 text-primary">
                  <stat.icon size={24} />
                </div>
                <p className="text-3xl font-bold text-heading">{stat.value}</p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
