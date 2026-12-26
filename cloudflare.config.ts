import { defineConfig } from "cf/config";

// bithell.com is a fully prerendered Astro site, so the Worker has no
// entrypoint: Cloudflare serves the build output (./dist) as static assets.
//
// Cloudflare Workers Builds deploys this on every push. README.md lists the
// build settings and how to attach the custom domains.
export default defineConfig({
	worker: {
		name: "bithell-com",
		compatibilityDate: "2026-12-17",
		assets: {
			htmlHandling: "auto-trailing-slash",
			// Every unknown path serves the home page with a 200, as the
			// previous Cloudflare Pages deployment did.
			notFoundHandling: "single-page-application",
		},
		domains: ["bithell.com", "www.bithell.com"],
		// Declaring domains turns these two off by default. Keep them on so the
		// workers.dev URL and branch Preview URLs carry on working.
		workersDev: true,
		previewUrls: true,
		observability: {
			enabled: true,
		},
	},
});
