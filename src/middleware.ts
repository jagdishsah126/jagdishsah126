import { NextResponse } from "next/server";

// Keep the experimental homepage on this deployment, including on phones.
export function middleware() {
  return NextResponse.next();
}

export const config = { matcher: "/" };
