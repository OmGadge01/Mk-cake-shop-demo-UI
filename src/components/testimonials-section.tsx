"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote } from "lucide-react";

// Safely register ScrollTrigger for Next.js SSR
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const testimonials = [
  {
    name: "Aarav Sharma",
    text: "Best cake I’ve ever had in Pune! Super fresh, perfectly sweet, and absolutely delicious.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=150&h=150",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    text: "Beautiful custom cake and amazing taste. The details were flawless. Highly recommended!",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=150&h=150",
    rating: 5,
  },
  {
    name: "Rohit Patil",
    text: "Quick delivery and perfect packaging. Loved the cupcakes, they melted in my mouth!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=150&h=150",
    rating: 4,
  },
  {
    name: "Sneha Joshi",
    text: "Ordered a red velvet for my daughter's birthday — everyone at the party loved it!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fit=crop&w=150&h=150",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Animate Header
      gsap.from(".test-header", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // 2. Continuous Marquee Animation
      if (sliderRef.current) {
        tweenRef.current = gsap.to(sliderRef.current, {
          xPercent: -50, // Move exactly half the width
          repeat: -1,
          duration: 30, // Adjusted for a smooth, readable speed
          ease: "linear",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handlers to pause/play on hover for better UX
  const handleMouseEnter = () => tweenRef.current?.pause();
  const handleMouseLeave = () => tweenRef.current?.play();

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Soft Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-rose-50/30 to-white pointer-events-none" />

      <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Heading */}
        <div className="test-header text-center mb-16 md:mb-20">
          <span className="text-rose-600 font-semibold tracking-wide uppercase text-sm mb-3 block">
            Sweet Words
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight text-balance">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto text-lg">
            Real reviews from happy customers across Pune ❤️
          </p>
        </div>

        {/* Marquee Wrapper with Fade Edges */}
        <div 
          className="relative flex overflow-hidden w-full group"
          style={{ maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={sliderRef}
            className="flex gap-6 md:gap-8 w-max pl-6 md:pl-8 cursor-grab active:cursor-grabbing"
          >
            {/* Double the array to create a seamless infinite loop */}
            {[...testimonials, ...testimonials].map((item, i) => (
              <div
                key={i}
                className="relative min-w-[320px] max-w-[360px] bg-white rounded-[2rem] p-8 border border-rose-100/50 shadow-sm hover:shadow-xl hover:shadow-rose-100 transition-all duration-300 z-10 overflow-hidden"
              >
                {/* Decorative Quote Icon */}
                <Quote 
                  size={80} 
                  className="absolute top-4 right-4 text-rose-50 opacity-50 -z-10 rotate-12" 
                />

                {/* User Info Row */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-rose-100 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 leading-tight">
                      {item.name}
                    </h4>
                    {/* Star Rating */}
                    <div className="flex items-center gap-0.5 mt-1 text-yellow-400">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star 
                          key={idx} 
                          size={14} 
                          fill={idx < item.rating ? "currentColor" : "none"} 
                          className={idx < item.rating ? "text-yellow-400" : "text-gray-200"}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-gray-600 leading-relaxed text-[15px]">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}