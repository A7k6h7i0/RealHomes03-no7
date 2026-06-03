"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, User } from "lucide-react";
import { BlogPost } from "@/types";

export default function NewsDetailClient({ post }: { post: BlogPost }) {
  return (
    <>
      <section className="relative flex h-[360px] items-end bg-dark">
        <Image src={post.image} alt={post.title} fill className="object-cover opacity-50" priority />
        <div className="hero-overlay absolute inset-0" />
        <div className="container-rh relative pb-10 pt-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="mb-3 inline-block bg-primary px-3 py-1 text-xs font-bold uppercase text-white">
              {post.format}
            </span>
            <h1 className="mb-4 max-w-3xl text-3xl font-bold text-white md:text-4xl">{post.title}</h1>
            <div className="flex flex-wrap gap-4 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <User size={14} /> {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={14} /> {post.date}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-rh max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <p className="mb-6 text-lg leading-relaxed text-heading">{post.excerpt}</p>
            <div className="prose prose-lg max-w-none leading-relaxed text-body">
              <p>{post.content}</p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
            <Link href="/news" className="btn-outline mt-10 inline-flex">
              ← Back to News
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
