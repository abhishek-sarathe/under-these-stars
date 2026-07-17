import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import { POSTS } from "@/lib/blog/posts";

export const metadata: Metadata = {
  title: "Journal — Star Map Stories & Gift Guides",
  description:
    "Guides and ideas for personalised star maps and meaningful gifts — how they're made, which occasions suit them, and how to give a moment instead of a thing.",
  alternates: { canonical: "/blog" },
};

const gold = "#C8A96E";

export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));
  return (
    <>
      <div style={{
        minHeight: "100vh",
        background: "radial-gradient(ellipse at top, #1B2D4F 0%, #080E1A 60%)",
        paddingTop: "112px", paddingBottom: "80px",
      }}>
        <section style={{ maxWidth: "820px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p style={{ color: gold, fontSize: "12px", fontWeight: 700, letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px" }}>
              The Journal
            </p>
            <h1 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 700, color: "white", lineHeight: 1.15, marginBottom: "18px",
            }}>
              Stories, ideas &amp; <span style={{ color: gold, fontStyle: "italic" }}>gift guides</span>
            </h1>
            <p style={{ fontSize: "17px", color: "rgba(138,175,212,0.75)", lineHeight: 1.7, maxWidth: "560px", margin: "0 auto" }}>
              How star maps are made, which moments suit them, and how to give a gift that means something.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {posts.map(post => (
              <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
                <div style={{
                  display: "flex", gap: "20px", alignItems: "center",
                  padding: "18px", borderRadius: "16px",
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                }}>
                  {post.hero && (
                    <div style={{ flexShrink: 0, width: "96px", borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(200,169,110,0.2)" }} className="blog-thumb">
                      <Image src={post.hero.src} alt={post.hero.alt} width={96} height={134} style={{ width: "100%", height: "auto", display: "block" }} />
                    </div>
                  )}
                  <div>
                    <p style={{ fontSize: "11px", color: "rgba(138,175,212,0.5)", margin: "0 0 6px", letterSpacing: "0.5px" }}>
                      {new Date(post.datePublished).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {post.readMins} min read
                    </p>
                    <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "19px", fontWeight: 600, color: "white", margin: "0 0 6px", lineHeight: 1.3 }}>
                      {post.title}
                    </h2>
                    <p style={{ fontSize: "14px", color: "rgba(138,175,212,0.65)", margin: 0, lineHeight: 1.6 }}>
                      {post.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <style>{`@media (max-width: 520px) { .blog-thumb { display: none; } }`}</style>
      <Footer />
    </>
  );
}
