import { defineField, defineType } from "sanity";
import { VideoFileInput } from "../components/VideoFileInput";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Homepage, Story & Media",
  type: "document",
  groups: [
    { name: "hero", title: "1. Hero Banner", default: true },
    { name: "story", title: "2. Our Story" },
    { name: "photos", title: "3. Photos & Video" },
    { name: "seo", title: "4. Google & Social (SEO)" },
  ],
  fieldsets: [
    {
      name: "heroHeadlines",
      title: "Main Headline",
      options: { columns: 2 },
    },
    {
      name: "storyHeadlines",
      title: "Story Section Heading",
      options: { columns: 2 },
    },
    {
      name: "heroMedia",
      title: "Hero Video & Cover Photo",
      options: { collapsible: true, collapsed: false },
    },
    {
      name: "storyGallery",
      title: "Our Story Gallery (3 Photos)",
      options: { collapsible: true, collapsed: true },
    },
    {
      name: "bakeryGallery",
      title: "Bakery Showcase (3 Photos)",
      options: { collapsible: true, collapsed: true },
    },
    {
      name: "beverageGallery",
      title: "Beverages Showcase (3 Photos)",
      options: { collapsible: true, collapsed: true },
    },
  ],
  fields: [
    // 1. Hero Banner
    defineField({
      name: "heroEyebrow",
      title: "Small Top Label",
      type: "string",
      group: "hero",
      description: "Short uppercase line above the main headline (e.g. Freshly Baked, Everyday).",
    }),
    defineField({
      name: "heroHeadlineLine1",
      title: "Headline — Line 1",
      type: "string",
      group: "hero",
      fieldset: "heroHeadlines",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroHeadlineAccent",
      title: "Headline — Line 2 (Italic)",
      type: "string",
      group: "hero",
      fieldset: "heroHeadlines",
    }),
    defineField({
      name: "heroSubline",
      title: "Intro Paragraph",
      type: "text",
      rows: 3,
      group: "hero",
      description: "1–2 short sentences shown below the hero headline.",
    }),
    defineField({
      name: "heroBakeStatus",
      title: "Live Oven Status Pill",
      type: "string",
      group: "hero",
      description: "Small status badge at the bottom of the hero video (e.g. Fresh Croissants · Next Oven at 7:00 AM).",
    }),

    // 2. Our Story
    defineField({
      name: "storyHeadlineLine1",
      title: "Heading — Line 1",
      type: "string",
      group: "story",
      fieldset: "storyHeadlines",
    }),
    defineField({
      name: "storyHeadlineAccent",
      title: "Heading — Accent Line",
      type: "string",
      group: "story",
      fieldset: "storyHeadlines",
    }),
    defineField({
      name: "storyBody",
      title: "Brand Story Paragraph",
      type: "text",
      rows: 5,
      group: "story",
      description: "Appears beside the 3-photo bakery collage.",
    }),

    // 3. Photos & Video
    defineField({
      name: "heroVideoFile",
      title: "Hero Background Video (MP4 / WebM)",
      type: "file",
      group: "photos",
      fieldset: "heroMedia",
      options: { accept: "video/mp4,video/webm" },
      description: "Short looping brand video for the top banner (recommended under 8 MB).",
      components: {
        input: VideoFileInput,
      },
    }),
    defineField({
      name: "heroPosterImage",
      title: "Hero Cover Photo (Fallback & Share Preview)",
      type: "image",
      group: "photos",
      fieldset: "heroMedia",
      options: { hotspot: true },
      description: "Shown while the video loads and when sharing the website link.",
    }),
    defineField({
      name: "storyImage1",
      title: "Story Photo 1 — Tall Left",
      type: "image",
      group: "photos",
      fieldset: "storyGallery",
      options: { hotspot: true },
    }),
    defineField({
      name: "storyImage2",
      title: "Story Photo 2 — Top Right",
      type: "image",
      group: "photos",
      fieldset: "storyGallery",
      options: { hotspot: true },
    }),
    defineField({
      name: "storyImage3",
      title: "Story Photo 3 — Bottom Right",
      type: "image",
      group: "photos",
      fieldset: "storyGallery",
      options: { hotspot: true },
    }),
    defineField({
      name: "bakeryPastryImage",
      title: "Pastries Feature Photo (Large Left)",
      type: "image",
      group: "photos",
      fieldset: "bakeryGallery",
      options: { hotspot: true },
    }),
    defineField({
      name: "bakeryBreadImage",
      title: "Bread Photo (Top Right)",
      type: "image",
      group: "photos",
      fieldset: "bakeryGallery",
      options: { hotspot: true },
    }),
    defineField({
      name: "bakeryCakeImage",
      title: "Cakes Photo (Bottom Right)",
      type: "image",
      group: "photos",
      fieldset: "bakeryGallery",
      options: { hotspot: true },
    }),
    defineField({
      name: "beverageCoffeeImage",
      title: "Coffee & Espresso Photo",
      type: "image",
      group: "photos",
      fieldset: "beverageGallery",
      options: { hotspot: true },
    }),
    defineField({
      name: "beverageTeaImage",
      title: "Tea & Signatures Photo",
      type: "image",
      group: "photos",
      fieldset: "beverageGallery",
      options: { hotspot: true },
    }),
    defineField({
      name: "beverageBlendedImage",
      title: "Blended & Iced Photo",
      type: "image",
      group: "photos",
      fieldset: "beverageGallery",
      options: { hotspot: true },
    }),

    // 4. Google & Social (SEO)
    defineField({
      name: "seoTitle",
      title: "Browser Tab & Google Title",
      type: "string",
      group: "seo",
      description: "Shown in browser tabs and Google search results (recommended 50–60 characters).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seoDescription",
      title: "Google & Social Share Description",
      type: "text",
      rows: 3,
      group: "seo",
      description: "Short summary shown under your link on Google, Facebook, or iMessage (120–160 characters).",
    }),
  ],
  preview: {
    select: { title: "seoTitle" },
    prepare({ title }) {
      return { title: title || "Maison Farine — Homepage, Story & Media" };
    },
  },
});
