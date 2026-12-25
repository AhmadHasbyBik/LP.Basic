import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { ctaIsWhatsApp } from "@/lib/contact";

// Dibuat sekali saat `npm run build` → out/opengraph-image.png
export const dynamic = "force-static";
export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (pkg: string, file: string) =>
  readFile(path.join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

export default async function Image() {
  const [display, serif] = await Promise.all([
    font("bricolage-grotesque", "bricolage-grotesque-latin-700-normal.woff"),
    font("instrument-serif", "instrument-serif-latin-400-italic.woff"),
  ]);
  const h = site.hero;

  const beans = [
    { top: 70, left: 60, r: -24, s: 44 },
    { top: 470, left: 40, r: 48, s: 36 },
    { top: 500, left: 360, r: 12, s: 48 },
    { top: 90, left: 380, r: 80, s: 30 },
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#faf6ef", fontFamily: "Bricolage" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 56px 72px", width: 700 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 999, background: "#2f1f15", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 14, height: 20, borderRadius: 999, background: "#d2603f", display: "flex", transform: "rotate(32deg)" }} />
            </div>
            <span style={{ fontSize: 30, color: "#22160f", letterSpacing: -1.2 }}>{site.brand.name}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 20, color: "#b84a30", letterSpacing: 3, textTransform: "uppercase" }}>{h.eyebrow}</span>
            <div style={{ display: "flex", flexWrap: "wrap", fontSize: 76, lineHeight: 1, color: "#22160f", letterSpacing: -3.5, marginTop: 20 }}>
              <span style={{ marginRight: 18 }}>{h.headlineLead}</span>
              <span style={{ fontFamily: "Instrument", color: "#b84a30", letterSpacing: -1, marginRight: 18 }}>{h.headlineAccent}</span>
              <span>{h.headlineTail}</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#4a4037" }}>
            <span style={{ background: "#b84a30", color: "#faf6ef", padding: "10px 22px", borderRadius: 999 }}>{ctaIsWhatsApp ? `WhatsApp ${site.contact.whatsappDisplay}` : site.contact.phoneDisplay}</span>
            <span>{site.ui.ogRating(h.trustBadge.rating)}</span>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, padding: "40px 48px 40px 0" }}>
          <div
            style={{
              display: "flex",
              flex: 1,
              position: "relative",
              background: "#d2603f",
              borderRadius: 48,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {beans.map((b, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: b.top,
                  left: b.left,
                  width: b.s * 0.75,
                  height: b.s,
                  borderRadius: 999,
                  background: "#2f1f15",
                  transform: `rotate(${b.r}deg)`,
                  display: "flex",
                }}
              />
            ))}
            {/* lepek + cangkir + crema */}
            <div style={{ width: 340, height: 340, borderRadius: 999, background: "#faf6ef", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "8px 16px 30px rgba(23,15,10,.35)" }}>
              <div style={{ width: 250, height: 250, borderRadius: 999, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div
                  style={{
                    width: 214,
                    height: 214,
                    borderRadius: 999,
                    background: "radial-gradient(circle at 50% 46%, #c99566 0%, #9a6238 55%, #5b3219 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ width: 90, height: 90, borderRadius: 999, background: "#f7eddf", display: "flex" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, weight: 700, style: "normal" },
        { name: "Instrument", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
