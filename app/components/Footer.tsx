"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Clock,
  Shield,
  Truck,
  CheckCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { footerLinks, footerTagline } from "@/config/content";
import { motion } from "framer-motion";
import { toast } from "sonner";

const trustBadges = [
  { icon: Shield, label: "Secure Payments" },
  { icon: Truck, label: "Free Shipping" },
  { icon: CheckCircle, label: "30-Day Returns" },
  { icon: Clock, label: "24/7 Support" },
];

const socialLinks = [
  {
    name: "Facebook",
    href: siteConfig.social.facebook,
    svg: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: siteConfig.social.instagram,
    svg: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success("Thanks for subscribing!", {
        description: "We will keep you updated on new arrivals.",
      });
      setEmail("");
    }
  };

  return (
    <footer id="contact" className="text-white pt-20 pb-8 bg-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Trust Badges Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16 -mt-1"
        >
          {trustBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className="flex items-center gap-3 bg-white/[0.06] rounded-2xl px-4 py-3.5 border border-white/[0.08] ios-hover-lift"
              >
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/[0.08] shrink-0">
                  <Icon className="w-4.5 h-4.5" style={{ color: "var(--color-primary-light)" }} />
                </div>
                <span className="text-xs font-bold text-white/80 leading-tight">{badge.label}</span>
              </div>
            );
          })}
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Brand + Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="sm:col-span-2 lg:col-span-5"
          >
            <Link href="/" className="flex items-center gap-3 mb-5 group w-fit">
              {siteConfig.logoSrc ? (
                <div className="relative w-10 h-10">
                  <Image
                    src={siteConfig.logoSrc}
                    alt={siteConfig.name}
                    fill
                    sizes="40px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-lg text-white"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  {siteConfig.name.charAt(0)}
                </div>
              )}
              <div>
                <span className="font-extrabold text-lg leading-tight block text-white">
                  {siteConfig.name}
                </span>
                <span
                  className="text-[10px] font-bold tracking-widest uppercase block"
                  style={{ color: "var(--color-primary-light)" }}
                >
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>

            <p className="text-sm max-w-sm leading-relaxed mb-6 text-white/50">
              {footerTagline}
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-xs font-bold text-white/70 uppercase tracking-widest mb-3">Stay in the loop</p>
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 px-4 py-2.5 bg-white/[0.06] border border-white/[0.1] rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/25 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl font-bold text-sm shrink-0 ios-press cursor-pointer transition-all"
                  style={{ backgroundColor: "var(--color-primary)", color: "white" }}
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Social Icons */}
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/[0.08] text-white/50 hover:bg-white/[0.15] hover:text-white transition-all duration-200 ios-press"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-6">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm flex items-center gap-2 group text-white/50 hover:text-white transition-colors"
                  >
                    <span
                      className="w-0 h-px group-hover:w-3 transition-all duration-300"
                      style={{ backgroundColor: "var(--color-primary-light)" }}
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-6">
              Get in Touch
            </h4>
            <div className="space-y-3">
              {/* Address Card */}
              <div className="bg-white/[0.04] rounded-xl px-4 py-3 border border-white/[0.06]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--color-primary-light)" }} />
                  <span className="text-sm leading-snug text-white/60">
                    {siteConfig.contact.address}
                  </span>
                </div>
              </div>

              {/* Phone Card */}
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 bg-white/[0.04] rounded-xl px-4 py-3 border border-white/[0.06] hover:bg-white/[0.08] transition-colors group"
              >
                <Phone className="w-4 h-4 shrink-0" style={{ color: "var(--color-primary-light)" }} />
                <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">
                  {siteConfig.contact.phone}
                </span>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 bg-white/[0.04] rounded-xl px-4 py-3 border border-white/[0.06] hover:bg-white/[0.08] transition-colors group"
              >
                <Mail className="w-4 h-4 shrink-0" style={{ color: "var(--color-primary-light)" }} />
                <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors truncate">
                  {siteConfig.contact.email}
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/35"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-2 items-center">
            <Link href="/privacy" className="py-2 px-2 hover:text-white/60 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="py-2 px-2 hover:text-white/60 transition-colors">
              Terms
            </Link>
            <a
              href={siteConfig.agency.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-2 hover:text-white/60 transition-colors"
            >
              {siteConfig.agency.name}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
