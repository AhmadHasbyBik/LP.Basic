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
  const [display, sans, script] = await Promise.all([
    font("young-serif", "young-serif-latin-400-normal.woff"),
    font("figtree", "figtree-latin-700-normal.woff"),
    font("caveat", "caveat-latin-700-normal.woff"),
  ]);
  const h = site.hero;
  // Headline Inggris sedikit lebih panjang
  const headlineSize = site.locale.lang === "id" ? 70 : 62;
  const stripes = Array.from({ length: 10 });

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fffbf3", fontFamily: "Figtree" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 0 56px 72px", width: 690 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 999, background: "#9b1b30", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 22, height: 22, borderRadius: "9px 9px 3px 3px", background: "#fbe6a6", display: "flex" }} />
            </div>
            <span style={{ fontFamily: "Young", fontSize: 32, color: "#2a070f" }}>{site.brand.name}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 20, color: "#9b1b30", letterSpacing: 3, textTransform: "uppercase" }}>{h.eyebrow}</span>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", fontFamily: "Young", fontSize: headlineSize, lineHeight: 1.05, color: "#2a070f", letterSpacing: -2, marginTop: 20 }}>
              <span style={{ marginRight: 18 }}>{h.headlineLead}</span>
              <span style={{ fontFamily: "Caveat", fontSize: headlineSize + 16, color: "#9b1b30", background: "#f8d877", padding: "0 10px", borderRadius: 20, marginRight: 18, letterSpacing: 0 }}>
                {h.headlineAccent}
              </span>
              <span>{h.headlineTail}</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#4b4237" }}>
            <span style={{ background: "#9b1b30", color: "#fffbf3", padding: "10px 22px", borderRadius: 999 }}>{ctaIsWhatsApp ? `WhatsApp ${site.contact.whatsappDisplay}` : site.contact.phoneDisplay}</span>
            <span>{site.ui.ogRating(h.trustBadge.rating)}</span>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, padding: "40px 48px 40px 0" }}>
          <div style={{ display: "flex", flex: 1, flexDirection: "column", position: "relative", background: "#f8d877", borderRadius: 48, overflow: "hidden" }}>
            {/* kanopi */}
            <div style={{ display: "flex", height: 70 }}>
              {stripes.map((_, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    display: "flex",
                    background: i % 2 ? "#fffbf3" : "#9b1b30",
                    borderBottomLeftRadius: 999,
                    borderBottomRightRadius: 999,
                  }}
                />
              ))}
            </div>
            {/* roti */}
            <div style={{ display: "flex", flex: 1, alignItems: "flex-end", justifyContent: "center", paddingBottom: 70 }}>
              <div
                style={{
                  width: 270,
                  height: 220,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 42% 34%, #f3c87f 0%, #d6913f 45%, #a85c1e 85%, #7d3e12 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 18px 30px rgba(19,32,99,.3)",
                }}
              >
                <div style={{ width: 170, height: 22, borderRadius: 999, background: "#f6deae", display: "flex", transform: "rotate(-14deg)" }} />
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 120,
                display: "flex",
                background: "#fffbf3",
                backgroundImage:
                  "linear-gradient(90deg, rgba(53,80,192,.38) 50%, transparent 50%), linear-gradient(rgba(53,80,192,.38) 50%, transparent 50%)",
                backgroundSize: "30px 30px",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 96,
                right: 26,
                width: 128,
                height: 128,
                borderRadius: 999,
                background: "#d94f84",
                color: "#fffbf3",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                transform: "rotate(-8deg)",
              }}
            >
              <span style={{ fontFamily: "Young", fontSize: 34, lineHeight: 1 }}>{h.sticker.top}</span>
              <span style={{ fontFamily: "Caveat", fontSize: 26, lineHeight: 1 }}>{h.sticker.bottom}</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Young", data: display, weight: 400, style: "normal" },
        { name: "Figtree", data: sans, weight: 700, style: "normal" },
        { name: "Caveat", data: script, weight: 700, style: "normal" },
      ],
    },
  );
}
