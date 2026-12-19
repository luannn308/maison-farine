import { defineField, defineType } from "sanity";

export const menuItemType = defineType({
  name: "menuItem",
  title: "Daily Menu Item",
  type: "document",
  fieldsets: [
    {
      name: "pricing",
      title: "Category & Pricing",
      options: { columns: 2 },
    },
    {
      name: "details",
      title: "Extra Labels",
      options: { columns: 2 },
    },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Item Name",
      type: "string",
      description: "Displayed on the Daily Menu card (e.g. Milk Cream Soboro).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Menu Category",
      type: "string",
      fieldset: "pricing",
      options: {
        list: [
          { title: "Bread", value: "bread" },
          { title: "Cakes", value: "cakes" },
          { title: "Pastries", value: "pastries" },
          { title: "Coffee & Espresso", value: "coffee" },
          { title: "Tea & Signatures", value: "tea" },
          { title: "Blended & Iced", value: "blended" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price (USD)",
      type: "number",
      fieldset: "pricing",
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: "description",
      title: "Short Description",
      type: "text",
      rows: 2,
      description: "1–2 appetizing lines describing flavor or texture.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "note",
      title: "Highlight Badge (Optional)",
      type: "string",
      fieldset: "details",
      description: "Example: Bestseller, Warm every hour, House Favorite",
    }),
    defineField({
      name: "allergens",
      title: "Allergens",
      type: "string",
      fieldset: "details",
      initialValue: "Wheat, Dairy, Egg",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "category",
      price: "price",
    },
    prepare({ title, subtitle, price }) {
      return {
        title: title || "Untitled Menu Item",
        subtitle: `${subtitle || "item"} · $${Number(price || 0).toFixed(2)}`,
      };
    },
  },
});
