import { defineConfig } from "nitro";

export default defineConfig({
  cloudflare: {
    wrangler: {
      name: "akshayatam-portfolio",
      previews: {},
    },
  },
});
