import type { SchemaTypeDefinition } from "sanity";
import { seoSettingsType } from "./seoSettings";
import { heroBannerType } from "./heroBanner";
import { pageSeoType } from "./pageSeo";
import { categorySeoType } from "./categorySeo";
import { postType } from "./post";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [seoSettingsType, heroBannerType, pageSeoType, categorySeoType, postType],
};
