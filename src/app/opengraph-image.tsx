import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";

export const alt = `${site.name}: vuelve a tener vida crediticia`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card: logo, headline and the score gauge. Rendered once at build time. */
export default async function OpengraphImage() {
  const [logo, font] = await Promise.all([
    readFile(join(process.cwd(), "public/logo.svg"), "base64"),
    readFile(join(process.cwd(), "src/app/fonts/albert-sans-latin-800-normal.woff")),
  ]);
  const gauge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" fill="none" stroke-linecap="round" stroke-width="58"><defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#a80812"/><stop offset=".45" stop-color="#f3262f"/><stop offset=".86" stop-color="#f5b301"/><stop offset="1" stop-color="#ffd95a"/></linearGradient></defs><path d="M122.5 477.5A251 251 0 1 1 477.5 477.5" stroke="#f0e8e7"/><path d="M122.5 477.5A251 251 0 1 1 548.6 265" stroke="url(#g)"/></svg>`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", color: "#2b0c10", fontFamily: "Albert", position: "relative" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "54px 0 54px 64px", width: 760 }}>
          <img src={`data:image/svg+xml;base64,${logo}`} width={229} height={130} alt="" />
          <div style={{ display: "flex", flexDirection: "column", fontSize: 74, lineHeight: 1.02, letterSpacing: -3 }}>
            {hero.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span style={{ color: "#dc111b" }}>{hero.accent}</span>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#65484c" }}>{hero.badge}</div>
        </div>
        <img src={`data:image/svg+xml;base64,${Buffer.from(gauge).toString("base64")}`} width={470} height={470} alt="" style={{ position: "absolute", right: -30, top: 90 }} />
      </div>
    ),
    { ...size, fonts: [{ name: "Albert", data: font, weight: 800 }] },
  );
}
