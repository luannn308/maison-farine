"use client";

import Link from "next/link";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export default function SanityStudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-linen px-6 py-16 text-ink">
        <div className="mx-auto max-w-2xl rounded-2xl border border-hairline bg-parchment p-8 sm:p-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-crust uppercase">
            Sanity CMS Ready
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-ink">
            Connect Your Sanity Project
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-walnut">
            Sanity Studio and all 3 schemas (<code className="rounded bg-cream px-1.5 py-0.5 text-ink">siteSettings</code>,{" "}
            <code className="rounded bg-cream px-1.5 py-0.5 text-ink">menuItem</code>,{" "}
            <code className="rounded bg-cream px-1.5 py-0.5 text-ink">cafeLocation</code>) are installed and ready.
            Follow these 3 steps to activate live cloud editing with Google/GitHub login:
          </p>

          <ol className="mt-6 space-y-4 text-sm text-walnut">
            <li className="rounded-xl border border-hairline bg-linen p-4">
              <p className="font-semibold text-ink">1. Create a free project on Sanity</p>
              <p className="mt-1">
                Sign in at <strong className="text-ink">sanity.io/manage</strong>, create a new project with dataset{" "}
                <code className="rounded bg-parchment px-1.5 py-0.5 text-ink">production</code>, and copy the{" "}
                <strong className="text-ink">Project ID</strong>.
              </p>
            </li>

            <li className="rounded-xl border border-hairline bg-linen p-4">
              <p className="font-semibold text-ink">2. Add CORS origin</p>
              <p className="mt-1">
                In Sanity Project Settings → API → CORS Origins, add{" "}
                <code className="rounded bg-parchment px-1.5 py-0.5 text-ink">http://localhost:3004</code> (and your Vercel domain later) with{" "}
                <strong className="text-ink">Allow credentials</strong> checked.
              </p>
            </li>

            <li className="rounded-xl border border-hairline bg-linen p-4">
              <p className="font-semibold text-ink">3. Save to .env.local and restart dev server</p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-[#231B16] p-3 text-xs text-linen">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production`}
              </pre>
            </li>
          </ol>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full bg-sage px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-linen uppercase transition-colors hover:bg-sage-dark"
            >
              Back to Website
            </Link>
            <Link
              href="/studio"
              className="rounded-full border border-hairline bg-linen px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-sage/40"
            >
              Open Local JSON Studio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} scheme="light" />;
}
