"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="z-50">
          <span className={`font-playfair italic text-2xl font-bold transition-colors ${
            scrolled ? "text-accent" : "text-white"
          }`}>
            RK Weddings
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-poppins text-sm transition-colors hover:text-accent ${
                scrolled ? "text-text" : "text-white/90"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/919827687105"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-accent text-white font-poppins text-sm rounded-full transition-transform hover:scale-105"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50 text-accent"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} className={scrolled ? "text-text" : "text-white"} /> : <Menu size={28} className={scrolled ? "text-text" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 bg-background z-40 flex flex-col items-center justify-center space-y-8"
          >
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-playfair text-2xl text-text hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="https://wa.me/919827687105"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-accent text-white font-poppins text-lg rounded-full mt-4"
            >
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
