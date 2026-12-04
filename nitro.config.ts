import { defineConfig } from "nitro";

export default defineConfig({
  cloudflare: {
    wrangler: {
      name: "akshayatam-portfolio",
      workers_dev: false,
      preview_urls: true,
      previews: {},
    },
  },
});
