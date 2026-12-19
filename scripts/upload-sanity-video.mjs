import fs from "node:fs";
import path from "node:path";

const envPath = path.join(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN.");
  process.exit(1);
}

const filePath = path.join(process.cwd(), "public", "videos", "bakery-hero.mp4");
const bytes = fs.readFileSync(filePath);
const uploadUrl = `https://${projectId}.api.sanity.io/v2024-12-01/assets/files/${dataset}?filename=bakery-hero.mp4`;

const res = await fetch(uploadUrl, {
  method: "POST",
  headers: {
    "Content-Type": "video/mp4",
    Authorization: `Bearer ${token}`,
  },
  body: bytes,
});

if (!res.ok) {
  console.error("Video upload failed:", res.status, await res.text());
  process.exit(1);
}

const data = await res.json();
const assetId = data?.document?._id;
console.log("Uploaded bakery-hero.mp4 ->", assetId);

const mutateUrl = `https://${projectId}.api.sanity.io/v2024-12-01/data/mutate/${dataset}`;
const patchRes = await fetch(mutateUrl, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({
    mutations: [
      {
        patch: {
          id: "siteSettings",
          set: {
            heroVideoFile: {
              _type: "file",
              asset: {
                _type: "reference",
                _ref: assetId,
              },
            },
          },
        },
      },
    ],
  }),
});

if (!patchRes.ok) {
  console.error("Patch siteSettings failed:", patchRes.status, await patchRes.text());
  process.exit(1);
}

console.log(`Synced bakery-hero.mp4 to Sanity siteSettings (${projectId}/${dataset}).`);
