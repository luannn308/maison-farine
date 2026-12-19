import type { SchemaTypeDefinition } from "sanity";
import { siteSettingsType } from "./siteSettings";
import { menuItemType } from "./menuItem";
import { cafeLocationType } from "./cafeLocation";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettingsType,
  menuItemType,
  cafeLocationType,
];
