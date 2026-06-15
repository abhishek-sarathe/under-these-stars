export const REVIEWS = [
    { name: "Neha",    rating: 5, text: "This was for the night we first met. Small thing, but seeing the exact location and time on the poster made it feel like our story. Really sweet gift ❤️" },
    { name: "Sudipta", rating: 5, text: "Made one for our anniversary and honestly it looked way better than I expected. The map felt very personal, especially with the date and place printed below. My husband actually asked where I got it from 😊" },
    { name: null,      rating: 4, text: "The poster came out beautiful. I changed the title twice before finalizing because I was being picky 😅 but the final version looked really elegant. Would be nice to have more themes." },
  ];
  
  const avg = (REVIEWS.reduce((s, r) => s + r.rating, 0) / REVIEWS.length).toFixed(1);
  
  function Stars({ n }: { n: number }) {
    return (
      <div aria-label={`${n} out of 5 stars`} style={{ color: "#C8A96E", fontSize: "15px", letterSpacing: "2px" }}>
        {"★".repeat(n)}
        <span style={{ color: "rgba(200,169,110,0.25)" }}>{"★".repeat(5 - n)}</span>
      </div>
    );
  }
  
  export default function Reviews() {
    return (
      <section id="reviews" style={{ background: "#080E1A", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "100px 24px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <p style={{ color: "#C8A96E", fontSize: "11px", fontWeight: 700, letterSpacing: "5px", textTransform: "uppercase", marginBottom: "14px" }}>
              Loved by early customers
            </p>
            <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(30px, 4vw, 44px)", fontWeight: 700, color: "white", marginBottom: "12px" }}>
              Memories Mapped in the Sky
            </h2>
            <p style={{ color: "rgba(234,239,246,0.7)", fontSize: "14px", letterSpacing: "0.5px" }}>
              ★ {avg} / 5 · verified buyers
            </p>
          </div>
  
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            {REVIEWS.map((r, i) => (
              <figure key={i} style={{
                margin: 0, background: "rgba(27,45,79,0.18)",
                border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px",
                padding: "28px 26px", display: "flex", flexDirection: "column", gap: "14px",
              }}>
                <Stars n={r.rating} />
                <blockquote style={{ margin: 0, fontSize: "15px", lineHeight: 1.7, color: "rgba(234,239,246,0.88)" }}>
                  {r.text}
                </blockquote>
                <figcaption style={{ marginTop: "auto", color: "#C8A96E", fontSize: "13px", fontWeight: 600, letterSpacing: "0.5px" }}>
                  — {r.name ?? "Verified buyer"}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }