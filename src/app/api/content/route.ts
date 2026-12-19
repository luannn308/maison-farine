import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getSiteContent, saveSiteContent, SiteContent } from "@/lib/content";

export async function GET() {
  try {
    const content = await getSiteContent();
    return NextResponse.json(content);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to read site content", detail: String(err) },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as SiteContent;

    if (!body?.seo?.title || !body?.hero?.headlineLine1 || !Array.isArray(body?.menuItems)) {
      return NextResponse.json(
        { error: "Invalid content payload" },
        { status: 400 }
      );
    }

    await saveSiteContent(body);

    // Clear Next.js cache so changes appear immediately on "/"
    revalidatePath("/");

    return NextResponse.json({
      ok: true,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          "Could not save content. On read-only serverless hosting (Vercel), connect Sanity or a Git-backed CMS.",
        detail: String(err),
      },
      { status: 500 }
    );
  }
}
