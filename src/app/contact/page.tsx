"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { siteConfig } from "@/config/site";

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
    <div className="bg-slate-50/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            Get in Touch
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Let&apos;s Build Something{" "}
            <span className="text-blue-600">Great Together</span>
          </h1>
          <p className="mt-4 text-base text-slate-600">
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
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-blue-600">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.sub}</p>
                  </div>
                </div>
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