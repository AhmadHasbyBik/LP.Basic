import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// Dibuat sekali saat `npm run build` → out/opengraph-image.png
export const dynamic = "force-static";
export const alt = site.seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (pkg: string, file: string) =>
  readFile(path.join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

export default async function Image() {
  const [display, sans] = await Promise.all([
    font("fraunces", "fraunces-latin-600-normal.woff"),
    font("plus-jakarta-sans", "plus-jakarta-sans-latin-600-normal.woff"),
  ]);
  const h = site.hero;

  const folds = [
    { w: 300, c: "#f9e1b4", b: "#f6cf8a" },
    { w: 380, c: "#fbf8f3", b: "#ebe2d3" },
    { w: 430, c: "#9cc2b6", b: "#6fa395" },
    { w: 410, c: "#f0b65e", b: "#c27f1c" },
    { w: 460, c: "#ebe2d3", b: "#d8cbb6" },
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fbf8f3", fontFamily: "Jakarta" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 56px 72px", width: 680 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 999, background: "#143a36", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 26, height: 26, borderRadius: 999, border: "2.5px solid #fbf8f3", display: "flex" }} />
            </div>
            <span style={{ fontFamily: "Fraunces", fontSize: 30, color: "#0f2d29", letterSpacing: -1 }}>{site.brand.name}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 20, color: "#8f560b", letterSpacing: 3, textTransform: "uppercase" }}>{h.eyebrow}</span>
            <span style={{ fontFamily: "Fraunces", fontSize: 76, lineHeight: 1, color: "#0f2d29", letterSpacing: -3, marginTop: 20 }}>
              {`${h.headlineLead} ${h.headlineAccent} ${h.headlineTail}`}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, color: "#4b4439" }}>
            <span style={{ background: "#143a36", color: "#fbf8f3", padding: "10px 22px", borderRadius: 999 }}>WhatsApp {site.contact.whatsappDisplay}</span>
            <span>Rating {h.trustBadge.rating} di Google</span>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, position: "relative", padding: "48px 56px 0 0" }}>
          <div
            style={{
              display: "flex",
              flex: 1,
              background: "#143a36",
              borderTopLeftRadius: 260,
              borderTopRightRadius: 260,
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingBottom: 30,
              position: "relative",
            }}
          >
            <div style={{ position: "absolute", top: 70, width: 300, height: 300, borderRadius: 999, border: "18px solid #1d4c46", background: "#0f2d29", display: "flex" }} />
            {folds.map((f) => (
              <div
                key={f.w}
                style={{
                  width: f.w,
                  height: 58,
                  marginTop: -4,
                  borderRadius: 14,
                  background: f.c,
                  borderBottom: `18px solid ${f.b}`,
                  display: "flex",
                  boxShadow: "0 6px 14px rgba(10,33,30,.25)",
                }}
              />
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              top: 30,
              right: 24,
              width: 132,
              height: 132,
              borderRadius: 999,
              background: "#e9a23b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Fraunces",
              fontSize: 22,
              color: "#0f2d29",
              textAlign: "center",
              lineHeight: 1.1,
            }}
          >
            {site.brand.city}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: display, weight: 600, style: "normal" },
        { name: "Jakarta", data: sans, weight: 600, style: "normal" },
      ],
    },
  );
}
