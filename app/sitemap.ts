import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://underthesestars.in";
  const now = new Date();

  const blogPosts: MetadataRoute.Sitemap = POSTS.map(p => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.dateModified || p.datePublished),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    { url: base,                lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/customize`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about`,     lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/how-accurate-are-star-maps`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    // SEO landing pages (topic cluster)
    { url: `${base}/personalised-star-map`,          lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/custom-star-map-india`,          lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/unique-personalised-gifts`,      lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/anniversary-star-map`,           lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/birthday-star-map`,              lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/wedding-star-map`,               lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/meaningful-gifts-to-remember`,   lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/star-map-examples`,              lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    // Blog
    { url: `${base}/blog`,      lastModified: now, changeFrequency: "weekly",  priority: 0.6 },
    ...blogPosts,
    { url: `${base}/contact`,   lastModified: now, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${base}/refund`,    lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
    { url: `${base}/privacy`,   lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
    { url: `${base}/terms`,     lastModified: now, changeFrequency: "yearly",  priority: 0.2 },
  ];
}