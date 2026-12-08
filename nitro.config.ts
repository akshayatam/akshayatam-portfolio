import { defineConfig } from "nitro";

export default defineConfig({
  routeRules: {
    "/**": {
      headers: {
        "x-content-type-options": "nosniff",
        "x-frame-options": "DENY",
        "referrer-policy": "strict-origin-when-cross-origin",
        "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
        "cross-origin-opener-policy": "same-origin",
      },
    },
  },

  cloudflare: {
    wrangler: {
      name: "akshayatam-portfolio",
      workers_dev: false,
      preview_urls: true,
      previews: {},
    },
  },
});
