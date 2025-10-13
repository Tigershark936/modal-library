import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.js"],   // point d'entrée
  format: ["esm", "cjs"],    // formats de sortie
  outDir: "dist",            // dossier de sortie
  target: "es2018",          // compatibilité
  sourcemap: true,           // cartes de source
  clean: true,               // nettoie dist avant build
  jsx: "automatic",          // support JSX sans import React
  dts: false,                // pas de fichiers .d.ts
  minify: false,
  splitting: false
});