"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { siteConfig } from "@/config/site";
import { SpotlightCard } from "@/components/demo/fx";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Us",
    value: siteConfig.contact.email,
    sub: "We reply within 24 hours",
  },
  {
    icon: MapPin,
    title: "Location",
    value: siteConfig.contact.location,
    sub: "Serving clients worldwide",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: siteConfig.contact.hours,
    sub: "IST (UTC+5:30)",
  },
];

export default function ContactPage() {
  return (
    <div className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3.5 py-1 text-xs font-semibold text-indigo-200">
            Get in Touch
          </span>
          <h1 className="mt-4 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">Great Together</span>
          </h1>
          <p className="mt-4 text-base text-slate-300">
            Share your project idea below. No sensitive documents required—just
            basic details to get the conversation started.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Left Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={item.title} className="p-6"><div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-sm font-medium text-sky-300">{item.value}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{item.sub}</p>
                  </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <EnquiryForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}