import fs from "node:fs";
import path from "node:path";

// Load .env.local manually so no extra dotenv dependency is needed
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

if (!projectId) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local");
  process.exit(1);
}
if (!token) {
  console.error(
    "Missing SANITY_API_WRITE_TOKEN. Create an Editor token in sanity.io/manage -> API -> Tokens, then run:\n" +
      "SANITY_API_WRITE_TOKEN=sk... npm run seed:sanity"
  );
  process.exit(1);
}

const content = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "content", "site-content.json"), "utf8")
);

const mutations = [
  {
    createOrReplace: {
      _id: "siteSettings",
      _type: "siteSettings",
      seoTitle: content.seo.title,
      seoDescription: content.seo.description,
      heroEyebrow: content.hero.eyebrow,
      heroHeadlineLine1: content.hero.headlineLine1,
      heroHeadlineAccent: content.hero.headlineAccent,
      heroSubline: content.hero.subline,
      heroBakeStatus: content.hero.bakeStatus,
      storyHeadlineLine1: content.story.headlineLine1,
      storyHeadlineAccent: content.story.headlineAccent,
      storyBody: content.story.body,
    },
  },
  ...content.menuItems.map((item) => ({
    createOrReplace: {
      _id: `menuItem-${item.id}`,
      _type: "menuItem",
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      note: item.note || "",
      allergens: item.allergens,
    },
  })),
  ...content.locations.map((loc) => ({
    createOrReplace: {
      _id: `cafeLocation-${loc.id}`,
      _type: "cafeLocation",
      city: loc.city,
      neighborhood: loc.neighborhood,
      address: loc.address,
      hours: loc.hours,
      phone: loc.phone,
      features: loc.features,
    },
  })),
];

const endpoint = `https://${projectId}.api.sanity.io/v2024-12-01/data/mutate/${dataset}`;

const res = await fetch(endpoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({ mutations }),
});

if (!res.ok) {
  console.error("Sanity seed failed:", res.status, await res.text());
  process.exit(1);
}

console.log(
  `Seeded ${mutations.length} documents (1 siteSettings, ${content.menuItems.length} menuItems, ${content.locations.length} locations) to Sanity (${projectId}/${dataset}).`
);
