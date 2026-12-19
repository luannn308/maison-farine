import type { StructureResolver } from "sanity/structure";

export const SINGLETON_TYPES = new Set(["siteSettings"]);

const MENU_CATEGORIES = [
  { title: "Bread", value: "bread" },
  { title: "Cakes", value: "cakes" },
  { title: "Pastries", value: "pastries" },
  { title: "Coffee & Espresso", value: "coffee" },
  { title: "Tea & Signatures", value: "tea" },
  { title: "Blended & Iced", value: "blended" },
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Website Content")
    .items([
      // 1. Singleton: Homepage copy, photos, video & SEO
      S.listItem()
        .title("Homepage, Story & Media")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Homepage, Story & Media")
        ),

      S.divider(),

      // 2. Daily Menu — browse all or filter cleanly by category
      S.listItem()
        .title("Daily Menu — All Items")
        .id("allMenuItems")
        .child(
          S.documentTypeList("menuItem")
            .title("All Menu Items")
            .defaultOrdering([{ field: "category", direction: "asc" }])
        ),

      S.listItem()
        .title("Menu by Category")
        .id("menuByCategory")
        .child(
          S.list()
            .title("Menu Categories")
            .items(
              MENU_CATEGORIES.map((cat) =>
                S.listItem()
                  .title(cat.title)
                  .id(`menu-cat-${cat.value}`)
                  .child(
                    S.documentList()
                      .title(cat.title)
                      .schemaType("menuItem")
                      .filter('_type == "menuItem" && category == $category')
                      .params({ category: cat.value })
                  )
              )
            )
        ),

      S.divider(),

      // 3. Cafe Locations
      S.listItem()
        .title("Cafe Locations")
        .id("cafeLocations")
        .child(
          S.documentTypeList("cafeLocation")
            .title("Cafe Locations")
            .defaultOrdering([{ field: "city", direction: "asc" }])
        ),
    ]);
