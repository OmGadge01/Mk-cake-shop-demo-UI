"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cake, MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth upward fade for footer content
      gsap.to(".footer-element", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "all", // Ensures crisp text rendering
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-stone-950 text-stone-300 pt-20 pb-10 border-t border-stone-800"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="footer-element opacity-0 translate-y-6 will-change-transform lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5 mb-6 outline-none inline-block">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-rose-900/30 text-rose-500">
                <Cake size={20} />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                MK Cake Shop
              </span>
            </a>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Baking happiness daily. We specialize in handcrafted, premium cakes and pastries for all your special occasions across Pune.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-stone-900 border border-stone-800 hover:bg-rose-600 hover:border-rose-600 hover:text-white transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-element opacity-0 translate-y-6 will-change-transform">
            <h3 className="text-white font-semibold mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-4">
              {["Home", "Our Menu", "About Us", "Custom Orders"].map((link) => (
                <li key={link}>
                  <a href={`#${link.split(' ')[0].toLowerCase()}`} className="text-sm text-stone-400 hover:text-rose-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-element opacity-0 translate-y-6 will-change-transform">
            <h3 className="text-white font-semibold mb-6 tracking-wide">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-stone-400">
                <MapPin size={18} className="text-rose-500 shrink-0 mt-0.5" />
                <span>123 Bakery Street, Koregaon Park,<br />Pune, Maharashtra 411001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-stone-400">
                <Phone size={18} className="text-rose-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-stone-400">
                <Mail size={18} className="text-rose-500 shrink-0" />
                <span>hello@mkcakeshop.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="footer-element opacity-0 translate-y-6 will-change-transform">
            <h3 className="text-white font-semibold mb-6 tracking-wide">Opening Hours</h3>
            <ul className="space-y-4 text-sm text-stone-400">
              <li className="flex justify-between items-center border-b border-stone-800 pb-2">
                <span>Monday - Friday</span>
                <span className="text-white">9:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between items-center border-b border-stone-800 pb-2">
                <span>Saturday</span>
                <span className="text-white">10:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Sunday</span>
                <span className="text-rose-400 font-medium">Closed</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-element opacity-0 translate-y-4 will-change-transform flex flex-col md:flex-row items-center justify-between pt-8 border-t border-stone-800 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} MK Cake Shop. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}