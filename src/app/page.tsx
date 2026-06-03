"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Palette, Search, Settings, Shield, Upload, Map } from "lucide-react";
import HeroSearch from "@/components/home/HeroSearch";
import PropertyCard from "@/components/properties/PropertyCard";
import { AgentGrid } from "@/components/agents/AgentCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { agents, blogPosts, partners, properties } from "@/data";
import { fadeUp, staggerContainer } from "@/lib/animations";

const features = [
  {
    icon: Settings,
    title: "Live Customizer",
    desc: "Configure and customize your website without going into code. Customize price format and URL slugs easily.",
  },
  {
    icon: Palette,
    title: "Design Variations",
    desc: "RealHomes includes two major design variations. Use the classic or modern look based on your choice.",
  },
  {
    icon: Search,
    title: "Advance Search",
    desc: "Advanced properties search feature that is powerful and fully customizable to fulfill various needs.",
  },
  {
    icon: Map,
    title: "Google & OpenStreet Maps",
    desc: "Google Maps API integration to display maps with property markers on search and detail pages.",
  },
  {
    icon: Shield,
    title: "Member Support",
    desc: "User registration, login and social login features to let users access member-only features.",
  },
  {
    icon: Upload,
    title: "Front End Property Submit",
    desc: "Front end property submit template so users can submit properties without accessing the dashboard.",
  },
];

export default function HomePage() {
  const recent = properties.slice(0, 3);
  const featured = properties.filter((p) => p.badges?.includes("Featured")).slice(0, 3);
  const forSale = properties.filter((p) => p.status === "For Sale").slice(0, 3);
  const forRent = properties.filter((p) => p.status === "For Rent").slice(0, 3);

  return (
    <>
      <HeroSearch />

      {/* Recent Properties */}
      <section className="section-padding bg-white">
        <div className="container-rh">
          <SectionHeader
            subtitle="Recent"
            title="Properties"
            description="Check out some of our latest properties."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid-responsive-3"
          >
            {recent.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="section-padding bg-surface">
        <div className="container-rh">
          <SectionHeader
            subtitle="Check out"
            title="Featured Properties"
            description="View list of our short listed properties"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid-responsive-3"
          >
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} variant="featured" />
            ))}
          </motion.div>
        </div>
      </section>

      {/* For Sale */}
      <section className="section-padding bg-white">
        <div className="container-rh">
          <SectionHeader
            subtitle="Properties"
            title="For Sale"
            description="Check out latest properties for sale."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid-responsive-3"
          >
            {forSale.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* For Rent */}
      <section className="section-padding bg-surface">
        <div className="container-rh">
          <SectionHeader
            subtitle="Properties"
            title="For Rent"
            description="Check out latest properties for rent."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid-responsive-3"
          >
            {forRent.map((property) => (
              <PropertyCard key={property.id} property={property} variant="compact" />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Buy or Sell CTA */}
      <section className="relative overflow-hidden bg-primary py-20">
        <div className="absolute inset-0 opacity-10">
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=600&fit=crop')",
            }}
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="container-rh relative text-center"
        >
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/80">
            Buy or Sell
          </p>
          <h2 className="mx-auto mb-8 max-w-2xl text-2xl font-bold text-white md:text-3xl">
            Looking to Buy a new property or Sell an existing one? RealHomes provides an awesome
            solution!
          </h2>
          <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Link href="/contact" className="btn-outline btn-inline !border-white !text-white hover:!bg-white hover:!text-primary sm:w-auto">
              Submit Property
            </Link>
            <Link href="/properties" className="btn-inline w-full bg-white px-7 py-3.5 text-center text-sm font-semibold text-primary transition-colors hover:bg-white/90 sm:w-auto">
              Browse Properties
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Agents */}
      <section className="section-padding bg-white">
        <div className="container-rh">
          <SectionHeader
            subtitle="Meet Our"
            title="Agents"
            description="Get in touch with our real estate experts."
            align="center"
          />
          <AgentGrid agents={agents} />
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding bg-surface">
        <div className="container-rh">
          <motion.blockquote
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-6 text-5xl text-primary">&ldquo;</div>
            <p className="mb-8 text-lg italic leading-relaxed text-heading md:text-xl">
              I have been looking at this theme for a long time so I decided to check it out and I am
              so happy I did its great. The quality of the work is exceptional. I have decided I am
              going to use it on multiple projects and cant wait to get them up and running. It just
              works.
            </p>
            <footer className="text-sm font-semibold uppercase tracking-wide text-primary">
              Netang
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* News */}
      <section className="section-padding bg-white">
        <div className="container-rh">
          <SectionHeader
            subtitle="Check out recent"
            title="News & Updates"
            description="From real estate industry and beyond."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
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
                    <h3 className="mb-3 text-lg font-semibold text-heading group-hover:text-primary">
                      {post.title}
                    </h3>
                    <p className="mb-4 line-clamp-2 text-sm">{post.excerpt}</p>
                    <p className="text-xs text-muted">By {post.author}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-surface">
        <div className="container-rh">
          <SectionHeader
            subtitle="Amazing"
            title="Features"
            description="Test featured from elementor."
            align="center"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid-responsive-3"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="group bg-white p-8 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <feature.icon size={24} />
                </div>
                <h3 className="mb-3 text-lg font-semibold text-heading">{feature.title}</h3>
                <p className="text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Looking for More CTA */}
      <section className="section-padding bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container-rh text-center"
        >
          <p className="section-subtitle">Looking for More?</p>
          <h2 className="section-title mx-auto max-w-xl">
            Talk to our experts or Browse through more properties.
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap"
          >
            <Link href="/contact" className="btn-primary btn-inline sm:w-auto">
              Get In Touch
              <ArrowRight size={16} />
            </Link>
            <Link href="/properties" className="btn-outline btn-inline sm:w-auto">
              Browse More
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Partners */}
      <section className="border-t border-border bg-surface py-12">
        <div className="container-rh">
          <SectionHeader subtitle="Our" title="Partners" align="center" />
          <div className="overflow-hidden">
            <div className="animate-marquee flex w-max gap-16">
              {[...partners, ...partners].map((partner, i) => (
                <div
                  key={`${partner.name}-${i}`}
                  className="flex h-16 min-w-[160px] items-center justify-center border border-border bg-white px-8 text-sm font-bold tracking-widest text-muted"
                >
                  {partner.logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
