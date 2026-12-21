import type { SchemaTypeDefinition } from "sanity";
import { pageSeoType } from "./pageSeo";
import { categorySeoType } from "./categorySeo";
import { postType } from "./post";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [pageSeoType, categorySeoType, postType],
};
