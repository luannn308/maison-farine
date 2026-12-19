import BakeryPageClient from "@/components/BakeryPageClient";
import { getSiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getSiteContent();
  return <BakeryPageClient content={content} />;
}
