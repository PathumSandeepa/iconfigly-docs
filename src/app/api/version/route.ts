import { NextResponse } from "next/server";
import { resolvePlatformVersion } from "@/lib/version";

export async function GET() {
  const info = await resolvePlatformVersion();
  return NextResponse.json(info, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
