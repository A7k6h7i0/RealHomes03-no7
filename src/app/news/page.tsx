"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { blogPosts } from "@/data";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function NewsPage() {
  return (
    <>
      <section className="relative flex h-[320px] items-center justify-center bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=600&fit=crop')",
          }}
        />
        <div className="container-rh relative pt-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white md:text-5xl"
          >
            News & Updates
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-white/70"
          >
            From real estate industry and beyond
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-rh">
          <SectionHeader
            subtitle="Latest"
            title="Blog Posts"
            description="Stay updated with the latest real estate news and market insights."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid-responsive-3"
          >
            {blogPosts.map((post) => (
              <motion.article key={post.id} variants={fadeUp} className="group overflow-hidden bg-white shadow-[var(--shadow-card)]">
                <Link href={`/news/${post.slug}`}>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="33vw"
                    />
                    <span className="absolute left-3 top-3 bg-primary px-2 py-1 text-[10px] font-bold uppercase text-white">
                      {post.format}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="mb-2 text-xs text-muted">{post.date}</p>
                    <h3 className="mb-3 text-lg font-semibold text-heading group-hover:text-primary">
                      {post.title}
                    </h3>
                    <p className="line-clamp-3 text-sm">{post.excerpt}</p>
                    <p className="mt-4 text-xs font-semibold text-primary">By {post.author}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
