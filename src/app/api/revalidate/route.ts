import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * Production Webhook Endpoint for Headless CMS (Sanity, Storyblok, Contentful).
 * Configure your CMS webhook to send a POST request to /api/revalidate?secret=YOUR_SECRET
 */
export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const expected = process.env.REVALIDATE_SECRET;

  if (expected && secret !== expected) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }

  revalidatePath("/");
  return NextResponse.json({ revalidated: true, now: Date.now() });
}
