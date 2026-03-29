"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-text", {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".hero-image", {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 overflow-hidden"
    >
      {/* SOFT BACKGROUND BLOBS */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-rose-300/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">

          <p className="hero-text text-sm uppercase tracking-[0.3em] text-rose-500 mb-4">
            MK Cake Shop
          </p>

          <h1 className="hero-text text-4xl md:text-6xl font-bold leading-tight text-gray-800">
            Delicious Cakes <br />
            Made For Every <span className="text-rose-500">Celebration</span>
          </h1>

          <p className="hero-text mt-6 text-gray-600 text-lg max-w-md">
            Freshly baked cakes, pastries & desserts crafted with love in Pune.
          </p>

          {/* BUTTONS */}
          <div className="hero-text mt-8 flex gap-4 flex-wrap justify-center md:justify-start">

            <a
              href="#products"
              className="bg-rose-500 text-white px-8 py-3 rounded-xl shadow-lg hover:bg-rose-600 transition"
            >
              Order Now
            </a>

            <button className="border border-gray-300 px-8 py-3 rounded-xl hover:bg-gray-100 transition">
              Explore Menu
            </button>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative hero-image flex justify-center">

          <div className="relative w-[300px] md:w-[400px] aspect-square rounded-full overflow-hidden shadow-2xl">

            <Image
              src="https://images.unsplash.com/photo-1603532648955-039310d9ed75"
              alt="Cake"
              fill
              className="object-cover"
            />

          </div>

          {/* FLOATING CARD */}
          <div className="absolute bottom-0 right-0 bg-white p-4 rounded-xl shadow-lg">
            <p className="text-sm text-gray-500">Starting from</p>
            <p className="text-xl font-bold text-rose-500">₹399</p>
          </div>

        </div>

      </div>
    </section>
  );
}