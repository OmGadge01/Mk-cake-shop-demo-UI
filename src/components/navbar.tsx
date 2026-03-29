"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X, Cake } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const navRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // GSAP animation on load
  useEffect(() => {
    gsap.from(navRef.current, {
      y: -80,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });
  }, []);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-lg shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <Cake className="text-rose-600" />
          <span className="text-xl font-bold text-rose-700">
            MK Cake Shop
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-gray-700 hover:text-rose-600 transition">
            Home
          </a>
          <a href="#products" className="text-gray-700 hover:text-rose-600 transition">
            Products
          </a>
          <a href="#about" className="text-gray-700 hover:text-rose-600 transition">
            About
          </a>
          <a href="#contact" className="text-gray-700 hover:text-rose-600 transition">
            Contact
          </a>
        </nav>

        {/* CTA + Mobile Icon */}
        <div className="flex items-center gap-4">

          {/* CTA Button */}
          <Button className="hidden md:inline-flex bg-rose-600 hover:bg-rose-700 text-white rounded-xl px-6">
            Order Now
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 pb-6">
          <div className="flex flex-col gap-4 mt-4">
            <a href="#home" onClick={() => setIsOpen(false)}>
              Home
            </a>
            <a href="#products" onClick={() => setIsOpen(false)}>
              Products
            </a>
            <a href="#about" onClick={() => setIsOpen(false)}>
              About
            </a>
            <a href="#contact" onClick={() => setIsOpen(false)}>
              Contact
            </a>

            <Button className="bg-rose-600 text-white mt-4">
              Order Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}