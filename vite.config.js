import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const VENDOR_CHUNKS = {
  react: ["react", "react-dom", "react-router", "react-router-dom", "scheduler"],
  supabase: ["@supabase"],
  motion: ["framer-motion", "motion-dom", "motion-utils"],
  state: ["@reduxjs", "react-redux", "redux", "immer", "reselect"],
  i18n: ["i18next", "react-i18next"],
};

function vendorChunk(id) {
  if (!id.includes("node_modules")) return undefined;
  const name = id.split("node_modules/").pop();
  return Object.keys(VENDOR_CHUNKS).find((chunk) =>
    VENDOR_CHUNKS[chunk].some((pkg) => name === pkg || name.startsWith(`${pkg}/`)),
  );
}

const EARLY_MODULES = [/src\/data\/lessonsData\.js$/, /src\/locales\/uz\.js$/];

function preloadStartupData() {
  return {
    name: "preload-startup-data",
    enforce: "post",
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      const files = Object.values(ctx.bundle)
        .filter((chunk) => chunk.type === "chunk" && EARLY_MODULES.some((re) => re.test(chunk.facadeModuleId || "")))
        .map((chunk) => chunk.fileName);
      return {
        html,
        tags: files.map((file) => ({ tag: "link", attrs: { rel: "modulepreload", crossorigin: true, href: `/${file}` }, injectTo: "head" })),
      };
    },
  };
}

const VOCAB_DIR = fileURLToPath(new URL("./data/vocab/", import.meta.url));
const DECK_FILE = /[\\/]data[\\/]vocab[\\/]deck-\d+\.json$/;
const VOCAB_PACK = "virtual:vocab-lang/";

function vocabLanguagePacks() {
  const packFor = (language) => {
    const pack = {};
    readdirSync(VOCAB_DIR)
      .filter((file) => /^deck-\d+\.json$/.test(file))
      .forEach((file) => {
        JSON.parse(readFileSync(path.join(VOCAB_DIR, file), "utf8")).forEach((word) => {
          const example = word.example?.[language] ? { [language]: word.example[language] } : undefined;
          const extra = language === "ru" ? { russian: word.russian, example } : { example };
          if (extra.russian || extra.example) pack[`${word.lesson}-${word.id}`] = extra;
        });
      });
    return pack;
  };
  return {
    name: "vocab-language-packs",
    enforce: "pre",
    resolveId(id) {
      if (id.startsWith(VOCAB_PACK)) return `\0${id}`;
      return undefined;
    },
    load(id) {
      if (!id.startsWith(`\0${VOCAB_PACK}`)) return undefined;
      const language = id.slice(VOCAB_PACK.length + 1);
      return `export default ${JSON.stringify(packFor(language))};`;
    },
    transform(code, id) {
      if (!DECK_FILE.test(id.split("?")[0])) return undefined;
      const words = JSON.parse(code).map((word) => {
        const base = { ...word, example: word.example && { ko: word.example.ko, uz: word.example.uz } };
        delete base.russian;
        return base;
      });
      return { code: JSON.stringify(words), map: null };
    },
  };
}

export default defineConfig({
  build: {
    rollupOptions: { output: { manualChunks: vendorChunk } },
  },
  server: {
    watch: { ignored: ["**/dist/**", "**/dev-dist/**"] },
  },
  plugins: [
    react(),
    vocabLanguagePacks(),
    preloadStartupData(),
    VitePWA({
      manifest: {
        name: "K-TALIM",
        short_name: "K-TALIM",
        description:
          "Everything to learn Korean and prepare for TOPIK in one place: vocabulary, grammar, listening, reading, speaking and real TOPIK papers.",
        start_url: "/",
        display: "standalone",
        background_color: "#0D0F14",
        theme_color: "#0D0F14",
        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "maskable",
          },
          {
            src: "/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        importScripts: ["/push-sw.js"],
        globPatterns: ["**/*.{js,mjs,css,html,ico,png,svg,woff2,woff,ttf,eot}"],
        globIgnores: ["**/pdf*.{js,mjs}", "**/paper[0-9]*.js", "**/paperII*.js", "**/Admin*.js", "**/universities-*.js", "**/korea/**", "**/vocab-[0-9]*.js", "**/node_modules/**"],
        navigateFallbackDenylist: [/\.(?:pdf|mp3)(?:$|[?#])/i],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => /\/topik-assets\/.*\.pdf$/i.test(url.pathname),
            handler: "CacheFirst",
            options: {
              cacheName: "topik-pdf-cache",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
              cacheableResponse: {
                statuses: [200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-cache",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: "CacheFirst",
            options: {
              cacheName: "google-fonts-woff2-cache",
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: ({ url, sameOrigin }) =>
              sameOrigin && url.pathname.startsWith("/api/"),
            handler: "NetworkOnly",
          },
        ],
        clientsClaim: true,
      },
      registerType: "prompt",
      injectRegister: null,
      devOptions: {
        enabled: true,
      },
    }),
  ],
});
