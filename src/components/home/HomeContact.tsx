import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import Magnetic from "@/components/ui/Magnetic";
import { siteConfig } from "@/config/site";

const whatsappNumber = siteConfig.contact.phone.replace(/\D/g, "");

export default function HomeContact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#05070D] py-24">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-sky-500/15 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-indigo-500/15 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-sky-300">
            Build. Automate. Grow.
          </span>
          <h2 className="mt-3 text-3xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-4xl">
            Let&apos;s build something intelligent.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Tell us what you want to build or automate. We will reply with a practical plan, a clear
            scope and an honest quote.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Magnetic>
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi StillAxis, I would like to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-sky-300/60 hover:bg-white/10"
              >
                <Mail className="h-4 w-4" /> Email us
              </a>
            </Magnetic>
          </div>
          <p className="mt-5 text-sm text-slate-400">
            {siteConfig.contact.hours}. Prefer a full page?{" "}
            <Link href="/contact" className="text-sky-300 hover:underline">
              Open the contact page
            </Link>
            .
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8 lg:col-span-3">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
