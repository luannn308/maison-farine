import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityDataset, sanityProjectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { SINGLETON_TYPES, structure } from "./src/sanity/structure";
import { studioTheme } from "./src/sanity/theme";
import { StudioNavbar } from "./src/sanity/components/StudioNavbar";

const SINGLETON_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "maison-farine-studio",
  title: "Maison Farine",
  projectId: sanityProjectId || "missing-project-id",
  dataset: sanityDataset,
  basePath: "/sanity",
  theme: studioTheme,
  studio: {
    components: {
      navbar: StudioNavbar,
    },
  },
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // Hide singleton types from the global "+ New document" menu
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },
  document: {
    // Prevent clients from accidentally deleting or duplicating Site Settings
    actions: (input, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? input.filter(({ action }) => action && SINGLETON_ACTIONS.has(action))
        : input,
  },
});
