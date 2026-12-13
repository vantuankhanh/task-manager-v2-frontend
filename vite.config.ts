import { execFileSync } from "node:child_process";
import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

const readCurrentCommit = () => {
  try {
    return execFileSync("git", ["rev-parse", "--short", "HEAD"], {
      encoding: "utf8",
    }).trim();
  } catch {
    return "unknown";
  }
};

// The build time tells apart two builds of one commit.
const applicationBuild = `${readCurrentCommit()}-${new Date().toISOString()}`;

/**
 * An open tab compares version.json with the value built into its code and
 * offers a reload when they differ (ADR-021 section 4 of VTK IAM).
 */
const writeVersionFile = (): Plugin => ({
  name: "write-version-file",
  apply: "build",
  generateBundle() {
    this.emitFile({
      type: "asset",
      fileName: "version.json",
      source: `${JSON.stringify({ build: applicationBuild })}\n`,
    });
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), writeVersionFile()],
  define: { __APP_BUILD__: JSON.stringify(applicationBuild) },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
