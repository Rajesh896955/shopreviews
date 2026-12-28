
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Star,
} from "lucide-react";

export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#0B172A] text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 pt-16 pb-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">

            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-green-500 flex items-center justify-center">
                <Star size={23} className="text-white fill-white" />
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                Shop<span className="text-green-400">Review</span>
              </span>
            </Link>

            <p className="text-slate-400 mt-5 leading-7 max-w-sm text-sm">
              Discover trusted local shops, share your shopping
              experiences and earn exciting rewards with every
              approved visit.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-green-500 flex items-center justify-center transition"
              >
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-green-500 flex items-center justify-center transition"
              >
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-green-500 flex items-center justify-center transition"
              >
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-green-500 flex items-center justify-center transition"
              >
                <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-green-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-green-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/shops" className="hover:text-green-400 transition">
                  Explore Shops
                </Link>
              </li>
              <li>
                <Link href="/rewards" className="hover:text-green-400 transition">
                  Rewards
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-green-400 transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* For Business */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              For Business
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link href="/register-shop" className="hover:text-green-400 transition">
                  Register Your Shop
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-green-400 transition">
                  Shop Owner Login
                </Link>
              </li>
              <li>
                <Link href="/business" className="hover:text-green-400 transition">
                  Business Solutions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-green-400 transition">
                  Partner With Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">
              Support
            </h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link href="/faq" className="hover:text-green-400 transition">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-green-400 transition">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-green-400 transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-green-400 transition">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Contact Strip */}
        <div className="border-t border-white/10 mt-14 pt-8">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="flex items-center gap-3">
              <Mail className="text-green-400" size={20} />
              <div>
                <p className="text-xs text-slate-500">Email Us</p>
                <p className="text-sm text-slate-300">
                  shopprofile8969@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="text-green-400" size={20} />
              <div>
                <p className="text-xs text-slate-500">Call Us</p>
                <p className="text-sm text-slate-300">
                  +91 8920504484
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-green-400" size={20} />
              <div>
                <p className="text-xs text-slate-500">Location</p>
                <p className="text-sm text-slate-300">
                  Pune, Maharashtra, India
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500 text-center">
            © {year ?? ""} ShopReview. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/privacy-policy" className="hover:text-green-400">
              Privacy
            </Link>

            <Link href="/terms" className="hover:text-green-400">
              Terms
            </Link>

            <Link href="/contact" className="hover:text-green-400">
              Support
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}
