"use client";

import { siteConfig } from "@/config/site";
import {
  Cookie,
  UserCheck,
  Share2,
  Scale,
  Clock,
  Mail,
} from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

export default function PrivacyPage() {
  const lastUpdated = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const sections = [
    {
      id: "information",
      title: "1. Information We Collect",
      icon: <UserCheck className="w-5 h-5" />,
    },
    {
      id: "usage",
      title: "2. How We Use Your Information",
      icon: <Cookie className="w-5 h-5" />,
    },
    {
      id: "sharing",
      title: "3. Information Sharing",
      icon: <Share2 className="w-5 h-5" />,
    },
    {
      id: "rights",
      title: "4. Your Rights",
      icon: <Scale className="w-5 h-5" />,
    },
    {
      id: "retention",
      title: "5. Data Retention",
      icon: <Clock className="w-5 h-5" />,
    },
    {
      id: "contact",
      title: "6. Contact Us",
      icon: <Mail className="w-5 h-5" />,
    },
  ];

  const contentSections = [
    {
      id: "information",
      icon: <UserCheck className="w-6 h-6" />,
      title: "1. Information We Collect",
      body: (
        <>
          <p>
            We automatically collect certain information about your device,
            including information about your web browser, IP address, time zone,
            and some of the cookies that are installed on your device.
          </p>
          <ul>
            <li>
              <strong>Cookies</strong> are data files placed on your device.
            </li>
            <li>
              <strong>Log files</strong> track actions occurring on the Site.
            </li>
            <li>
              <strong>Order Information</strong> when you make a purchase or
              attempt to make a purchase.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "usage",
      icon: <Cookie className="w-6 h-6" />,
      title: "2. How We Use Your Information",
      body: (
        <p>
          We use the Order Information to fulfill orders placed through the
          Site. We use Device Information to screen for potential risk and
          fraud, and to improve and optimize our Site.
        </p>
      ),
    },
    {
      id: "sharing",
      icon: <Share2 className="w-6 h-6" />,
      title: "3. Information Sharing",
      body: (
        <p>
          We share your Personal Information with reliable third parties to help
          us use it as described above. We may also share it to comply with
          applicable laws.
        </p>
      ),
    },
    {
      id: "rights",
      icon: <Scale className="w-6 h-6" />,
      title: "4. Your Rights",
      body: (
        <p>
          You have the right to access personal information we hold about you
          and to ask that it be corrected, updated, or deleted.
        </p>
      ),
    },
    {
      id: "retention",
      icon: <Clock className="w-6 h-6" />,
      title: "5. Data Retention",
      body: (
        <p>
          When you place an order, we will maintain your Information for our
          records unless you ask us to delete it.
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
                Privacy Policy
              </h1>
              <p className="text-base md:text-lg text-white/60 max-w-xl mx-auto mb-6">
                We value your privacy and are committed to protecting your personal data transparently and securely.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.06] text-white/70 text-sm font-medium">
                <Clock className="w-4 h-4" />
                Last Updated: {lastUpdated}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Content Section ── */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              {/* Sticky Sidebar */}
              <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-32">
                <FadeIn direction="right">
                  <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-stone-200 overflow-hidden relative">
                    <div
                      className="absolute top-0 left-0 right-0 h-1 rounded-t-[2rem]"
                      style={{
                        background:
                          "linear-gradient(to right, var(--color-primary), var(--color-accent))",
                      }}
                    />
                    <h3 className="text-sm font-extrabold uppercase tracking-widest text-stone-900 mb-6 px-4 pt-2">
                      Contents
                    </h3>
                    <nav className="space-y-1">
                      {sections.map((section, i) => (
                        <motion.a
                          key={section.id}
                          href={`#${section.id}`}
                          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-stone-600 hover:text-stone-900 rounded-xl hover:bg-stone-50 transition-all"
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
                      At{" "}
                      <strong style={{ color: "var(--color-primary)" }}>
                        {siteConfig.name}
                      </strong>
                      , we run our business on trust. This privacy policy
                      explains how we collect, use, and protect your personal
                      information when you use our services.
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
                            <Mail className="w-6 h-6" />
                          </motion.div>
                          <h2 className="text-2xl font-extrabold text-stone-900">
                            6. Contact Us
                          </h2>
                        </div>
                        <p className="text-stone-600 mb-6">
                          For more information about our privacy practices, if
                          you have questions, or if you would like to make a
                          complaint, please contact us.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {[
                            {
                              href: `mailto:${siteConfig.contact.email}`,
                              icon: "Email",
                              label: siteConfig.contact.email,
                            },
                            {
                              href: `tel:${siteConfig.contact.phone}`,
                              icon: "Phone",
                              label: siteConfig.contact.phone,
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
                                {item.icon}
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
