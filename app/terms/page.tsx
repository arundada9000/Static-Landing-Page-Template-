"use client";

import { siteConfig } from "@/config/site";
import {
  CopyCheck,
  FileText,
  Lock,
  Globe,
  AlertTriangle,
  HeadphonesIcon,
  Clock,
} from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

export default function TermsPage() {
  const lastUpdated = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const sections = [
    {
      id: "agreement",
      title: "1. Agreement to Terms",
      icon: <FileText className="w-5 h-5" />,
    },
    {
      id: "license",
      title: "2. License & Access",
      icon: <Lock className="w-5 h-5" />,
    },
    {
      id: "intellectual",
      title: "3. Intellectual Property",
      icon: <CopyCheck className="w-5 h-5" />,
    },
    {
      id: "warranties",
      title: "4. Products & Warranties",
      icon: <AlertTriangle className="w-5 h-5" />,
    },
    {
      id: "law",
      title: "5. Governing Law",
      icon: <Globe className="w-5 h-5" />,
    },
    {
      id: "contact",
      title: "6. Support & Contact",
      icon: <HeadphonesIcon className="w-5 h-5" />,
    },
  ];

  const contentSections = [
    {
      id: "agreement",
      icon: <FileText className="w-6 h-6" />,
      title: "1. Agreement to Terms",
      body: (
        <p>
          By accessing and using this website ({siteConfig.url}), you accept and
          agree to be bound by the terms and provision of this agreement. In
          addition, when using this website&apos;s services, you shall be
          subject to any posted guidelines.
        </p>
      ),
    },
    {
      id: "license",
      icon: <Lock className="w-6 h-6" />,
      title: "2. License and Site Access",
      body: (
        <p>
          We grant you a limited license to access and make personal use of this
          site and not to download or modify it, except with express written
          consent. This license does not include commercial use of this site or
          its contents.
        </p>
      ),
    },
    {
      id: "intellectual",
      icon: <CopyCheck className="w-6 h-6" />,
      title: "3. Intellectual Property",
      body: (
        <p>
          The Site and its original content, features, and functionality are
          owned by {siteConfig.name} and are protected by international
          copyright, trademark, and other intellectual property rights laws.
        </p>
      ),
    },
    {
      id: "warranties",
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "4. Product Descriptions & Warranties",
      body: (
        <>
          <p>
            We attempt to be as accurate as possible. However, we do not warrant
            that product descriptions are perfectly accurate, complete,
            reliable, or error-free.
          </p>
          <p>
            THIS SITE IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS
            AVAILABLE&quot; BASIS. WE MAKE NO REPRESENTATIONS OR WARRANTIES OF
            ANY KIND, EXPRESS OR IMPLIED.
          </p>
        </>
      ),
    },
    {
      id: "law",
      icon: <Globe className="w-6 h-6" />,
      title: "5. Governing Law",
      body: (
        <p>
          These Terms shall be governed and construed in accordance with the
          laws of our jurisdiction, without regard to its conflict of law
          provisions.
        </p>
      ),
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-surface-alt)" }}
    >
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section
          className="text-white pt-32 pb-20 lg:pt-40 lg:pb-24"
          style={{ backgroundColor: "var(--color-primary-dark)" }}
        >
          <div className="max-w-4xl mx-auto px-4 text-center">
            <FadeIn>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
                Terms of Service
              </h1>
              <p className="text-base md:text-lg text-white/60 max-w-xl mx-auto mb-6">
                Please read these terms carefully before using our platform.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.06] text-white/70 text-sm font-medium">
                <Clock className="w-4 h-4" />
                Last Updated: {lastUpdated}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              {/* Sticky Sidebar */}
              <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-32">
                <FadeIn direction="right">
                  <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-stone-200 overflow-hidden relative">
                    {/* Subtle gradient top bar */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1 rounded-t-[2rem]"
                      style={{
                        background:
                          "linear-gradient(to right, var(--color-primary), var(--color-accent))",
                      }}
                    />
                    <h3 className="text-sm font-extrabold uppercase tracking-widest text-stone-900 mb-6 px-4 pt-2">
                      Document Sections
                    </h3>
                    <nav className="space-y-1">
                      {sections.map((section, i) => (
                        <motion.a
                          key={section.id}
                          href={`#${section.id}`}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-stone-600 hover:text-stone-900 rounded-xl hover:bg-stone-50 transition-all group"
                          whileHover={{ x: 4 }}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.06 }}
                        >
                          <span style={{ color: "var(--color-primary-light)" }}>
                            {section.icon}
                          </span>
                          {section.title}
                        </motion.a>
                      ))}
                    </nav>
                  </div>
                </FadeIn>
              </aside>

              {/* Main Content */}
              <div className="flex-1 max-w-4xl space-y-8">
                <FadeIn direction="left">
                  <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-stone-200">
                    <p className="text-xl leading-relaxed text-stone-600 mb-0 font-medium pb-8 border-b border-stone-100">
                      Welcome to{" "}
                      <strong style={{ color: "var(--color-primary)" }}>
                        {siteConfig.name}
                      </strong>
                      . By accessing this website or purchasing our products,
                      you agree to be bound by these Terms.
                    </p>

                    <div className="mt-12 space-y-16">
                      {contentSections.map((s, i) => (
                        <motion.div
                          key={s.id}
                          id={s.id}
                          className="scroll-mt-32"
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 0.5, delay: i * 0.05 }}
                        >
                          <div className="flex items-center gap-4 mb-6">
                            <motion.div
                              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-inner border border-stone-100/50"
                              style={{
                                backgroundColor: "var(--color-primary-50)",
                                color: "var(--color-primary)",
                              }}
                              whileHover={{ rotate: 8, scale: 1.12 }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              {s.icon}
                            </motion.div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900">
                              {s.title}
                            </h2>
                          </div>
                          <div className="prose prose-stone prose-lg max-w-none text-stone-600">
                            {s.body}
                          </div>
                        </motion.div>
                      ))}

                      {/* Section 6 — Contact */}
                      <motion.div
                        id="contact"
                        className="scroll-mt-32 rounded-3xl p-8 border border-stone-100 relative overflow-hidden"
                        style={{ backgroundColor: "var(--color-primary-50)" }}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.5 }}
                      >
                        {/* Accent top border */}
                        <div
                          className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                          style={{
                            background:
                              "linear-gradient(to right, var(--color-primary), var(--color-accent))",
                          }}
                        />
                        <div className="flex items-center gap-4 mb-6">
                          <motion.div
                            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg"
                            style={{
                              background:
                                "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
                              color: "white",
                            }}
                            whileHover={{ rotate: 8, scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <HeadphonesIcon className="w-6 h-6" />
                          </motion.div>
                          <h2 className="text-2xl font-extrabold text-stone-900">
                            6. Support &amp; Contact
                          </h2>
                        </div>
                        <p className="text-stone-600 mb-6">
                          If you have any questions or require support regarding
                          these terms, please reach out to our team.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {[
                            {
                              href: `mailto:${siteConfig.contact.email}`,
                              icon: "Mail",
                              label: "Email Support",
                            },
                            {
                              href: `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`,
                              icon: "Phone",
                              label: "Call Us",
                            },
                          ].map((item, i) => (
                            <motion.a
                              key={i}
                              href={item.href}
                              className="flex items-center gap-3 bg-white p-4 rounded-xl border border-stone-200"
                              whileHover={{
                                y: -3,
                                boxShadow: "0 8px 24px rgba(79,70,229,0.12)",
                              }}
                              transition={{ type: "spring", stiffness: 300 }}
                            >
                              <span style={{ color: "var(--color-primary)" }}>
                                {item.icon === "Mail" ? "Email" : "Phone"}
                              </span>
                              <span className="font-bold text-stone-900">
                                {item.label}
                              </span>
                            </motion.a>
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
