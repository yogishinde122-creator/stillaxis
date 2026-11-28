"use client";

import { useEffect, useState } from "react";
import {
  RefreshCw,
  LogOut,
  Mail,
  Phone,
  Building2,
  Inbox,
  CheckCircle2,
  Clock,
} from "lucide-react";

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string;
  budget: string | null;
  message: string;
  status: "new" | "contacted" | "closed";
  created_at: string;
}

const statusColors: Record<Enquiry["status"], string> = {
  new: "bg-blue-50 text-blue-700 border-blue-200",
  contacted: "bg-amber-50 text-amber-700 border-amber-200",
  closed: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [filter, setFilter] = useState<"all" | "new" | "contacted" | "closed">(
    "all"
  );

  const fetchEnquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/enquiries");
      const data = await res.json();
      if (res.ok) {
        setEnquiries(data.enquiries || []);
      }
    } finally {
      setLoading(false);
    }
  };

  // Initial load (loading is already true, so no synchronous setState inside the effect)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/enquiries");
        const data = await res.json();
        if (res.ok && !cancelled) {
          setEnquiries(data.enquiries || []);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const updateStatus = async (id: string, status: Enquiry["status"]) => {
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });

    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/login", { method: "DELETE" });
      window.location.href = "/admin/login";
    } finally {
      setLoggingOut(false);
    }
  };

  const filtered =
    filter === "all"
      ? enquiries
      : enquiries.filter((e) => e.status === filter);

  return (
    <div className="min-h-screen bg-slate-50 py-12 text-[#0A192F]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Admin Panel
            </span>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
              Project Enquiries
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchEnquiries}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A192F] shadow-sm transition-colors hover:border-blue-300"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-semibold text-red-700 shadow-sm transition-colors hover:bg-red-100 disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" />
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <Inbox className="h-4 w-4 text-blue-600" /> Total Enquiries
            </div>
            <p className="mt-2 text-3xl font-extrabold">{enquiries.length}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <Clock className="h-4 w-4 text-amber-600" /> New / Pending
            </div>
            <p className="mt-2 text-3xl font-extrabold">
              {enquiries.filter((e) => e.status === "new").length}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase text-slate-500">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Closed
            </div>
            <p className="mt-2 text-3xl font-extrabold">
              {enquiries.filter((e) => e.status === "closed").length}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {(["all", "new", "contacted", "closed"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
                filter === tab
                  ? "bg-[#0A192F] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Enquiries List */}
        <div className="mt-6 space-y-4">
          {loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Loading enquiries...
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No enquiries found in this category.
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-lg font-bold">{item.name}</h2>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                          statusColors[item.status] || statusColors.new
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {item.service}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5" /> {item.email}
                      </span>
                      {item.phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5" /> {item.phone}
                        </span>
                      )}
                      {item.company && (
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5" /> {item.company}
                        </span>
                      )}
                      {item.budget && (
                        <span className="font-semibold text-slate-700">
                          Budget: {item.budget}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Status Selector */}
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(
                        item.id,
                        e.target.value as Enquiry["status"]
                      )
                    }
                    className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0A192F] outline-none focus:border-blue-600"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                  {item.message}
                </p>

                <p className="mt-3 text-[11px] text-slate-400">
                  Received: {new Date(item.created_at).toLocaleString("en-IN")}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}