"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { SANITY_CONFIG } from "./app/lib/sanity";
import { schemaTypes } from "./sanity/schemaTypes";

export default defineConfig({
  name: "jp-dental-studio",
  title: "JP Dental Care Studio",
  basePath: "/studio",
  projectId: SANITY_CONFIG.projectId,
  dataset: SANITY_CONFIG.dataset,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
