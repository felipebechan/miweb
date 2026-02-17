import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import obfuscator from "vite-plugin-javascript-obfuscator";

const isProd = process.env.NODE_ENV === "production";

export default defineConfig({
  plugins: [
    react(),

    // Ofuscar SOLO en build
    isProd &&
      obfuscator({
        apply: "build",
        // evita tocar dependencias
        exclude: ["node_modules/**"],

        options: {
          compact: true,
          stringArray: true,
          stringArrayEncoding: ["base64"],
          stringArrayThreshold: 0.75,

          
          deadCodeInjection: false,
          debugProtection: false,
          renameGlobals: false,

          
          disableConsoleOutput: true,

          identifierNamesGenerator: "hexadecimal",
        },
      }),
  ].filter(Boolean),

  build: {
    //  No sourcemaps publicos
    sourcemap: false, 
    
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        passes: 2,
      },
      format: {
        comments: false,
      },
      mangle: true,
    },

    
    rollupOptions: {
      output: {
        entryFileNames: "assets/[hash].js",
        chunkFileNames: "assets/[hash].js",
        assetFileNames: "assets/[hash][extname]",
      },
    },
  },
});
