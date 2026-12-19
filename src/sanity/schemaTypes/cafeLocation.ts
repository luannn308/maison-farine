import { defineField, defineType } from "sanity";

export const cafeLocationType = defineType({
  name: "cafeLocation",
  title: "Bakery Cafe Location",
  type: "document",
  fieldsets: [
    {
      name: "identity",
      title: "Store Identity",
      options: { columns: 2 },
    },
    {
      name: "contact",
      title: "Hours & Contact",
      options: { columns: 2 },
    },
  ],
  fields: [
    defineField({
      name: "neighborhood",
      title: "Store / Neighborhood Name",
      type: "string",
      fieldset: "identity",
      description: "Example: Silver Lake Flagship",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
      fieldset: "identity",
      options: {
        list: ["Los Angeles", "New York", "San Francisco"],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "address",
      title: "Street Address",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hours",
      title: "Opening Hours",
      type: "string",
      fieldset: "contact",
      description: "Example: Daily 7:00 AM – 8:00 PM",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
      fieldset: "contact",
    }),
    defineField({
      name: "features",
      title: "Store Highlights / Amenities",
      type: "array",
      of: [{ type: "string" }],
      description: "Short tags shown on the location card (e.g. Outdoor Patio, Whole Cakes).",
    }),
  ],
  preview: {
    select: {
      title: "neighborhood",
      subtitle: "city",
    },
    prepare({ title, subtitle }) {
      return {
        title: title || "Unnamed Cafe",
        subtitle: subtitle || "",
      };
    },
  },
});
