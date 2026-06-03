"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/agents", label: "Agents" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        transparent
          ? "bg-transparent"
          : "bg-white shadow-[var(--shadow-header)]"
      }`}
    >
      <div className="container-rh w-full">
        <div className="flex h-16 items-center justify-between sm:h-[80px]">
          <Link href="/" className="flex items-center gap-2">
            <span
              className={`text-xl font-bold tracking-tight transition-colors sm:text-2xl ${
                transparent ? "text-white" : "text-heading"
              }`}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Real<span className="text-primary">Homes</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[14px] font-semibold uppercase tracking-wide transition-colors ${
                  transparent ? "text-white/90 hover:text-white" : "text-heading hover:text-primary"
                } ${pathname === link.href ? "text-primary" : ""}`}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 h-[2px] w-full bg-primary"
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="tel:+13055550100"
              className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                transparent ? "text-white" : "text-heading"
              }`}
            >
              <Phone size={16} className="text-primary" />
              +1 (305) 555-0100
            </a>
            <Link href="/contact" className="btn-primary !py-3 !px-6 !text-[13px]">
              Submit Property
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden ${transparent ? "text-white" : "text-heading"}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border bg-white lg:hidden"
          >
            <nav className="container-rh flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-3 text-sm font-semibold uppercase tracking-wide ${
                    pathname === link.href ? "text-primary" : "text-heading"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/contact" className="btn-primary mt-3 text-center">
                Submit Property
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
