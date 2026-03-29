"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Truck, HeartHandshake, Sparkles, ArrowRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const features = [
  {
    icon: Star,
    title: "Premium Ingredients",
    desc: "Sourced locally and baked fresh daily to ensure a rich, authentic taste.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    desc: "Careful, temperature-controlled transit across Pune so your cake arrives perfectly.",
  },
  {
    icon: HeartHandshake,
    title: "Handcrafted",
    desc: "No mass production. Every cake is made to order by our expert pastry chefs.",
  },
  {
    icon: Sparkles,
    title: "Custom Designs",
    desc: "From elegant wedding tiers to fun birthday themes, we bring your vision to life.",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Animation
      gsap.from(".feature-header", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        clearProps: "all", // Wipes GSAP styles at the end to fix the text blur
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // 2. Cards Animation
      gsap.from(".feature-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "all", // Wipes GSAP styles to fix the text blur
        scrollTrigger: {
          trigger: ".feature-grid",
          start: "top 80%",
        },
      });

      // 3. CTA Animation
      gsap.from(".feature-cta", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "all", // Wipes GSAP styles to fix the text blur
        scrollTrigger: {
          trigger: ".feature-grid",
          start: "top 60%", 
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-stone-50 border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header - Removed the opacity-0 and translate classes from here */}
        <div className="feature-header max-w-2xl mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-medium text-stone-900 tracking-tight">
            The MK Difference
          </h2>
          <p className="mt-4 text-stone-600 text-lg leading-relaxed">
            We believe that a great cake should taste just as incredible as it looks. Here is how we ensure quality in every slice.
          </p>
        </div>

        {/* Grid */}
        <div className="feature-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((item, i) => (
            <div
              key={i}
              // Removed the opacity-0 and translate classes from here
              className="feature-card group flex flex-col p-8 bg-white rounded-2xl border border-stone-200 hover:border-stone-300 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-stone-100 text-stone-800 mb-6 transition-colors group-hover:bg-stone-900 group-hover:text-white duration-300">
                <item.icon size={22} strokeWidth={1.5} />
              </div>

              <h3 className="text-lg font-semibold mb-2 text-stone-900">
                {item.title}
              </h3>

              <p className="text-stone-500 leading-relaxed text-sm">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA - Removed the opacity-0 and translate classes from here */}
        <div className="feature-cta mt-16 border-t border-stone-200 pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-stone-600 font-medium">Ready to taste the difference?</p>
          <button className="group flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-lg font-medium shadow-sm hover:bg-stone-800 transition-all duration-200">
            Explore Our Menu
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}