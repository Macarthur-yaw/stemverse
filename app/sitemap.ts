import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

const paths = ["", "/what-we-teach", "/weekend-classes", "/schools", "/summer-school", "/kits", "/about", "/faq", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
