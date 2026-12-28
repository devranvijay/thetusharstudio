import type { MetadataRoute } from "next";
import { SITE_URL } from "./data";

const LAST_UPDATED = "2026-12-28";

// One page today. Add an entry here for each new page (for example /weddings, /brands).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, lastModified: LAST_UPDATED, changeFrequency: "monthly", priority: 1 }];
}
