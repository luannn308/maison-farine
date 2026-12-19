import fs from "node:fs";
import path from "node:path";

// Load .env.local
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
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN.\n" +
      "Run: SANITY_API_WRITE_TOKEN=sk... npm run seed:images"
  );
  process.exit(1);
}

const IMAGE_MAP = [
  { field: "heroPosterImage", file: "hero-poster.jpg" },
  { field: "storyImage1", file: "story-dough.jpg" },
  { field: "storyImage2", file: "story-oven.jpg" },
  { field: "storyImage3", file: "story-cafe.jpg" },
  { field: "bakeryPastryImage", file: "cat-pastry.jpg" },
  { field: "bakeryBreadImage", file: "cat-bread.jpg" },
  { field: "bakeryCakeImage", file: "cat-cake.jpg" },
  { field: "beverageCoffeeImage", file: "bev-coffee.jpg" },
  { field: "beverageTeaImage", file: "bev-tea.jpg" },
  { field: "beverageBlendedImage", file: "bev-blended.jpg" },
];

const setPayload = {};

for (const { field, file } of IMAGE_MAP) {
  const filePath = path.join(process.cwd(), "public", "images", file);
  const bytes = fs.readFileSync(filePath);
  const uploadUrl = `https://${projectId}.api.sanity.io/v2024-12-01/assets/images/${dataset}?filename=${encodeURIComponent(file)}`;

  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      "Content-Type": "image/jpeg",
      Authorization: `Bearer ${token}`,
    },
    body: bytes,
  });

  if (!res.ok) {
    console.error(`Failed uploading ${file}:`, res.status, await res.text());
    process.exit(1);
  }

  const data = await res.json();
  const assetId = data?.document?._id;
  setPayload[field] = {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: assetId,
    },
  };
  console.log(`Uploaded ${file} -> ${assetId}`);
}

// Patch siteSettings without overwriting any text edits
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
          set: setPayload,
        },
      },
    ],
  }),
});

if (!patchRes.ok) {
  console.error("Patch siteSettings failed:", patchRes.status, await patchRes.text());
  process.exit(1);
}

console.log(`Synced all ${IMAGE_MAP.length} images to Sanity siteSettings (${projectId}/${dataset}).`);
