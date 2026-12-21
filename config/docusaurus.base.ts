import path from "path";

import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type { NavbarItem } from "@docusaurus/theme-common";
import type * as Preset from "@docusaurus/preset-classic";
import type { ThemeConfig as TypesenseThemeConfig } from "docusaurus-theme-search-typesense";

import docsFactory from "../docs"
import { getDocsPlugins } from "./plugins";
import { getDocsNavbarItems, getDocsVersionDropdownNavbarItems } from "./navbar-items";
import { getDocsFooterItems, getFooterItems } from "./footer-items";

require("dotenv").config();

const defaultLanguage = "en";
const availableLanguages = ["en", "pl"];

interface ConfigOptions {
  production?: boolean;
  enableI18n?: boolean;
  enableSearch?: boolean;
}

const localeDropdown: NavbarItem = {
  type: "localeDropdown",
  position: "right",
};

// Search runs against the in-cluster Typesense behind search.learn.computec.one.
// The key is the public, scoped search-only key (repository variable TYPESENSE_SEARCH_API_KEY);
// it ends up in the JS bundle by design. Without it the build has no search box.
// The gateway allows CORS only for https://learn.computec.one, so search works on production only.
//
// The theme itself is loaded in every build: the swizzled src/theme/SearchBar imports
// @theme/SearchTranslations, which exists only while the theme is loaded. With search off
// (local start:dev, PR previews) the config has no server: the SearchBar renders nothing, and
// searchPagePath: false leaves out the /search page, opensearch.xml and its <head> link.
function getTypesenseConfig(
  enableSearch = false
): Partial<TypesenseThemeConfig["typesense"]> {
  // The live alias; the scoped key covers the alias, not the concrete collections.
  const typesenseCollectionName = "learn-computec-docs";
  const apiKey = process.env.TYPESENSE_SEARCH_API_KEY;

  if (!enableSearch || !apiKey) {
    return { typesenseCollectionName, searchPagePath: false };
  }

  return {
    typesenseCollectionName,
    typesenseServerConfig: {
      nodes: [
        { host: "search.learn.computec.one", port: 443, protocol: "https" },
      ],
      apiKey,
      // In the browser typesense-js sends the key as ?x-typesense-api-key= by default,
      // which puts it into the gateway access log. Send it as a header instead
      // (the gateway's CORS preflight allows x-typesense-api-key, cached for an hour).
      sendApiKeyAsQueryParam: false,
    },
    // Facets present in the index: docusaurus_tag, version, language.
    contextualSearch: true,
  };
}

export default async function createBaseConfigAsync(
  options: ConfigOptions = {}
): Promise<Config> {
  const docs = docsFactory(options.production);
  const docsPlugins = getDocsPlugins(docs);
  const docsNavbarItems = getDocsNavbarItems(docs);
  const docsVersionDropdownNavbarItems =
    getDocsVersionDropdownNavbarItems(docs);
  const docsFooterItems = getDocsFooterItems(docs);
  const footerItems = getFooterItems(docsFooterItems)
  const typesense = getTypesenseConfig(options.enableSearch);

  return {
    title: "CompuTec Learn",
    tagline:
      "Gain expert-level knowledge about CompuTec solutions for advanced manufacturing and logistics using our documentation and training resources.",
    favicon: "img/favicon.ico",

    url: process.env.PRODUCTION_URL ?? "https://example.com",
    baseUrl: "/",

    onBrokenLinks: "throw",

    markdown: {
      hooks: {
        onBrokenMarkdownLinks: "throw",
      },
    },

    i18n: {
      defaultLocale: defaultLanguage,
      locales: options.enableI18n ? availableLanguages : [defaultLanguage],
    },

    scripts: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=G-RN8XXN2E6V",
        async: true,
      },
    ],

    clientModules: ["./src/modules/gtag.ts"],

    plugins: [
      ...docsPlugins,
      path.resolve(__dirname, "../plugins/zoom/index.ts"),
      path.resolve(__dirname, "../plugins/anchor-scroll/index.ts"),
    ],

    themes: ["docusaurus-theme-search-typesense"],

    presets: [
      [
        "classic",
        {
          docs: false,
          blog: false,
          pages: {},
          theme: {
            customCss: "./src/css/custom.css",
          },
        } satisfies Preset.Options,
      ],
    ],

    themeConfig: {
         metadata: [
        {
          name: "og:type",
          content: "website",
        },
        {
          name: "og:image",
          content: new URL(
            "/img/og-image.png",
            process.env.PRODUCTION_URL ?? "https://example.com"
          ).href,
        },
        {
          name: "og:image:secure_url",
          content: new URL(
            "/img/og-image.png",
            process.env.PRODUCTION_URL ?? "https://example.com"
          ).href,
        },
        {
          name: "og:image:width",
          content: "1200",
        },
        {
          name: "og:image:height",
          content: "630",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:image",
          content: new URL(
            "/img/og-image.png",
            process.env.PRODUCTION_URL ?? "https://example.com"
          ).href,
        },
      ],
      navbar: {
        logo: {
          alt: "CompuTec",
          src: "img/CompuTecLogo.svg",
          srcDark: "img/CompuTecLogoDark.svg",
        },
        items: [
          ...docsNavbarItems,
          ...docsVersionDropdownNavbarItems,
          ...(options.enableI18n ? [localeDropdown] : []),
        ],
      },
      footer: {
        style: "dark",
        links: footerItems,
        copyright: `Copyright © ${new Date().getFullYear()} CompuTec S.A.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ["regex", "batch", "sql", "powershell", "csharp"],
      },
      typesense,
    } satisfies Preset.ThemeConfig,
  };
}
