import { ImageResponse } from "next/og";
import path from "node:path";
import sharp from "sharp";
import { TOPICS } from "../../../data/topics";
import { PORTFOLIO_DATA } from "../../../data/portfolioData";

// Render share cards once at build time, including any newly published topics.
export const dynamic = "force-static";
export const dynamicParams = false;

const titles = new Map<string, string>([
  ["home", PORTFOLIO_DATA.personal.name],
  ["about", "My journey through Nepal"],
  ["projects", "Project index"],
  ["spaces", "Digital spaces"],
  ["cv", "Curriculum vitae"],
  ["contact", "Send a note"],
  ["topics", "Writing"],
  ["nepse", "NEPSE research"],
  ...TOPICS.map(({ slug, title }) => [slug, title] as const),
]);

export function generateStaticParams() {
  return Array.from(titles.keys(), (section) => ({ section }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const title = titles.get(section);
  if (!title) return new Response(null, { status: 404 });

  // The OG renderer decodes JPEG and PNG, while the website uses WebP.
  const lake = await sharp(path.join(process.cwd(), "public", "phewa.webp"))
    .resize(1104)
    .jpeg({ quality: 92 })
    .toBuffer();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "32px 48px",
        background: "#f8f4e9",
        color: "#122f38",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
          color: "#b4371f",
          borderBottom: "2px solid #122f38",
          paddingBottom: 15,
        }}
      >
        <span>Postcards from Nepal</span>
        <span>{section === "home" ? "Pokhara, Nepal" : PORTFOLIO_DATA.personal.name}</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 130,
          fontSize: Math.min(84, 1740 / title.length),
          letterSpacing: "-3px",
        }}
      >
        {title}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- This is rendered to PNG, outside the browser. */}
      <img
        src={`data:image/jpeg;base64,${lake.toString("base64")}`}
        width="1104"
        height="368"
        alt="Phewa Lake"
      />
    </div>,
    { width: 1200, height: 630 },
  );
}
