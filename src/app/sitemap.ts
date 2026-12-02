import type { MetadataRoute } from "next";
import { departments, services } from "@/config/services";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://stillaxis.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-11-30";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/industries",
    "/how-we-work",
    "/projects",
    "/case-studies",
    "/insights",
    "/contact",
    "/start-a-project",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
  }));

  const departmentRoutes = departments.map((dept) => ({
    url: `${BASE_URL}/services/${dept.slug}`,
    lastModified,
  }));

  const serviceRoutes = services.map((srv) => ({
    url: `${BASE_URL}/services/${srv.departmentSlug}/${srv.slug}`,
    lastModified,
  }));

  return [...staticRoutes, ...departmentRoutes, ...serviceRoutes];
}