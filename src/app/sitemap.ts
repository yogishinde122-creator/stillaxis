import type { MetadataRoute } from "next";
import { departments, services } from "@/config/services";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://youragencyname.com";

export default function sitemap(): MetadataRoute.Sitemap {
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
    lastModified: "2026-11-26",
  }));

  const departmentRoutes = departments.map((dept) => ({
    url: `${BASE_URL}/services/${dept.slug}`,
    lastModified: "2026-11-26",
  }));

  const serviceRoutes = services.map((srv) => ({
    url: `${BASE_URL}/services/${srv.departmentSlug}/${srv.slug}`,
    lastModified: "2026-11-26",
  }));

  return [...staticRoutes, ...departmentRoutes, ...serviceRoutes];
}