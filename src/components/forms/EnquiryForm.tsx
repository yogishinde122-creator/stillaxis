"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { departments } from "@/config/services";
import {
  enquirySchema,
  type EnquiryFormData,
} from "@/lib/validations/enquiry";

const budgetOptions = [
  "Under ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2,00,000+",
  "Not sure yet",
];

export default function EnquiryForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      companyName: "",
      department: "",
      budget: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to submit enquiry");
      }

      setIsSubmitted(true);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  if (isSubmitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-[#0A192F]">
          Enquiry Received!
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for reaching out. Our team will review your requirements and
          get back to you within 24 business hours.
        </p>
        <button
          type="button"
          onClick={() => setIsSubmitted(false)}
          className="mt-6 rounded-full bg-[#0A192F] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {serverError && (
        <div className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Hidden Honeypot Field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        {...register("website")}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-[#0A192F]">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="e.g. Rohan Deshmukh"
            {...register("fullName")}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A192F] outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0A192F]">
            Work Email *
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            {...register("email")}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A192F] outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-[#0A192F]">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A192F] outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0A192F]">
            Company / Business Name
          </label>
          <input
            type="text"
            placeholder="Optional"
            {...register("companyName")}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A192F] outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-[#0A192F]">
            Service Department *
          </label>
          <select
            {...register("department")}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A192F] outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
          >
            <option value="">Select a department</option>
            {departments.map((dept) => (
              <option key={dept.slug} value={dept.name}>
                {dept.name}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.department.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#0A192F]">
            Estimated Budget
          </label>
          <select
            {...register("budget")}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A192F] outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
          >
            <option value="">Select budget range</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#0A192F]">
          Project Details *
        </label>
        <textarea
          rows={4}
          placeholder="Tell us what you want to build, automate, or improve..."
          {...register("message")}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0A192F] outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-600">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Send Project Enquiry
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}