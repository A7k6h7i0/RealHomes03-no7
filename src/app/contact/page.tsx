"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="relative flex h-[320px] items-center justify-center bg-dark">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=600&fit=crop')",
          }}
        />
        <div className="container-rh relative pt-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white md:text-5xl"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-white/70"
          >
            Get in touch with our team
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-rh">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-1">
              <SectionHeader subtitle="Reach Us" title="Contact Information" />
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary/10 text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-heading">Address</p>
                    <p className="text-sm">33134 Merrick Way, Miami, Florida</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary/10 text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-heading">Phone</p>
                    <p className="text-sm">+1 (305) 555-0100</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary/10 text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-heading">Email</p>
                    <p className="text-sm">info@realhomes.io</p>
                  </div>
                </li>
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 border border-border bg-surface p-8"
            >
              <h3 className="mb-6 text-xl font-semibold text-heading">Send us a Message</h3>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded bg-success/10 p-8 text-center"
                >
                  <p className="text-lg font-semibold text-success">
                    Thank you! Your message has been sent successfully.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                      placeholder="+1 (305) 555-0000"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                      Subject
                    </label>
                    <select className="w-full border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary">
                      <option>General Inquiry</option>
                      <option>Submit Property</option>
                      <option>Schedule Viewing</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-muted">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full resize-none border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                      placeholder="Your message..."
                    />
                  </div>
                  <button type="submit" className="btn-primary md:col-span-2">
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
