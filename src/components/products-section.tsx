"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Cake, Star } from "lucide-react";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Staggered Text Reveal
      gsap.from(".hero-element", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.1,
      });

      // 2. Main Image Reveal
      gsap.from(".hero-image-container", {
        x: 60,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "power3.out",
        delay: 0.4,
      });

      // 3. Floating Animation for the decorative badge
      gsap.to(".floating-badge", {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[90vh] flex items-center bg-white overflow-hidden pt-20 pb-16 lg:pt-0"
    >
      {/* Soft Background Accent */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-rose-100/60 via-pink-50/40 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="max-w-2xl">
            {/* Top Badge */}
            <div className="hero-element inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-rose-600 font-semibold text-sm mb-8">
              <Cake size={16} />
              <span>Baked Fresh Daily in Pune</span>
            </div>

            {/* Main Headline */}
            <h1 className="hero-element text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6 text-balance">
              Celebrate Life's <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-500">
                Sweetest Moments
              </span>
            </h1>

            {/* Subtitle */}
            <p className="hero-element text-lg sm:text-xl text-gray-500 mb-8 leading-relaxed max-w-lg text-balance">
              Artisan cakes and pastries handcrafted with love. Make your birthdays, weddings, and anniversaries unforgettable with MK Cake Shop.
            </p>

            {/* Call to Action Buttons */}
            <div className="hero-element flex flex-wrap items-center gap-4 mb-12">
              <button className="group flex items-center gap-2 px-8 py-4 bg-rose-600 text-white rounded-full font-bold text-lg shadow-lg shadow-rose-200 hover:bg-rose-700 hover:shadow-rose-300 hover:-translate-y-1 transition-all duration-300 active:translate-y-0">
                Order Now
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white text-gray-800 rounded-full font-bold text-lg border-2 border-gray-100 hover:border-rose-200 hover:bg-rose-50 transition-all duration-300">
                View Menu
              </button>
            </div>

            {/* Social Proof */}
            <div className="hero-element flex items-center gap-4">
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
                ].map((img, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <Image src={img} alt="Customer" width={40} height={40} className="object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex text-yellow-500 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 font-medium">
                  Loved by 1,000+ customers
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="hero-image-container relative">
            {/* Main Image Wrapper */}
            <div className="relative aspect-square max-w-md lg:max-w-none mx-auto lg:ml-auto">
              {/* Decorative Background Blob */}
              <div className="absolute inset-0 bg-rose-200/50 rounded-full blur-2xl transform scale-90 translate-y-10" />
              
              <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl shadow-rose-100/50 rotate-2 hover:rotate-0 transition-transform duration-700">
                <Image
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop"
                  alt="Beautiful customized cake"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority // Important for LCP on the hero section
                />
              </div>

              {/* Floating Highlight Badge */}
              <div className="floating-badge absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-rose-50 flex items-center gap-4 z-10">
                <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                  <Star fill="currentColor" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Top Rated</p>
                  <p className="text-gray-900 font-bold leading-tight">100% Eggless <br/> Available</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}