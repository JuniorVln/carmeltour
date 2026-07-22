"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { buildLegacyTheme } from "sanity";

import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { StudioLogo } from "./src/sanity/StudioLogo";

// Paleta da Carmel aplicada ao painel (navy + dourado + creme).
const props = {
  "--carmel-navy": "#142F3D",
  "--carmel-navy-dark": "#0A1C25",
  "--carmel-amber": "#B88A3B",
  "--carmel-amber-light": "#D2AD68",
  "--carmel-cream": "#F6F2EA",
  "--carmel-dark": "#1E1A16",
  "--white": "#fff",
};

const carmelTheme = buildLegacyTheme({
  "--black": props["--carmel-dark"],
  "--white": props["--white"],
  "--gray": "#8a8578",
  "--gray-base": "#8a8578",
  "--component-bg": props["--white"],
  "--component-text-color": props["--carmel-dark"],
  "--brand-primary": props["--carmel-amber"],
  "--default-button-color": "#8a8578",
  "--default-button-primary-color": props["--carmel-amber"],
  "--default-button-success-color": props["--carmel-navy"],
  "--default-button-warning-color": "#c98a2b",
  "--default-button-danger-color": "#b23b3b",
  "--state-info-color": props["--carmel-navy"],
  "--state-success-color": props["--carmel-navy"],
  "--state-warning-color": "#c98a2b",
  "--state-danger-color": "#b23b3b",
  "--main-navigation-color": props["--carmel-navy"],
  "--main-navigation-color--inverted": props["--white"],
  "--focus-color": props["--carmel-amber"],
});

export default defineConfig({
  basePath: "/studio",
  title: "Carmel Tour",
  projectId,
  dataset,
  schema,
  theme: carmelTheme,
  studio: {
    components: {
      logo: StudioLogo,
    },
  },
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
