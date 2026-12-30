import { NextResponse, type NextRequest } from "next/server";

// Preserve the canonical homepage for search crawlers.
const BOT =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|whatsapp|linkedinbot|google-inspectiontool|go-http-client/i;

export function middleware(req: NextRequest) {
  const { hostname, searchParams, search } = req.nextUrl;
  const step = searchParams.get("r");
  const handoff = step !== null && /^\d+$/.test(step) && Number.isSafeInteger(Number(step));
  if (!["jagdishsah.com.np", "www.jagdishsah.com.np"].includes(hostname) ||
      handoff || BOT.test(req.headers.get("user-agent") ?? "")) return NextResponse.next();

  const url = new URL("https://nature.jagdishsah.com.np/" + search);
  url.searchParams.set("r", "1");
  const response = NextResponse.redirect(url, 302);
  response.headers.set("Vary", "User-Agent");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: "/" };
