import { defineConfig } from "astro/config";

// Fully prerendered static site: no adapter needed. Cloudflare serves the
// contents of ./dist as Workers Static Assets (see cloudflare.config.ts).
export default defineConfig({
	site: "https://bithell.com",
});
