import StudioClient from "@/components/StudioClient";
import { getSiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Content Studio — Maison Farine",
  description: "Edit homepage copy, daily bake menu, pricing, and cafe locations.",
};

export default async function StudioPage() {
  const initialContent = await getSiteContent();
  return <StudioClient initialContent={initialContent} />;
}
