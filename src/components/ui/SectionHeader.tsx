"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { fadeUp, staggerContainer } from "@/lib/animations";

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: ReactNode;
}

export default function SectionHeader({
  subtitle,
  title,
  description,
  align = "left",
  children,
}: SectionHeaderProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`mb-12 ${align === "center" ? "text-center" : ""}`}
    >
      <motion.p variants={fadeUp} custom={0} className="section-subtitle">
        {subtitle}
      </motion.p>
      <motion.h2 variants={fadeUp} custom={1} className="section-title">
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          custom={2}
          className={`section-desc ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
      {children}
    </motion.div>
  );
}
