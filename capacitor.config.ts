import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId:   "com.adtechgpt.app",
  appName: "AdTechGPT",
  webDir:  "www", // not used in server-url mode, placeholder only

  // ── Loads the live site — no local bundle needed ──────────────────────────
  // All API routes, live data, and Vercel deployments reflect automatically.
  // Update the site → no App Store re-submission required.
  server: {
    url:       "https://www.adtechgpt.com",
    cleartext: false,
  },

  ios: {
    contentInset:                       "always",
    backgroundColor:                    "#0a1628",
    scrollEnabled:                      true,
    limitsNavigationsToAppBoundDomains: true,
  },
};

export default config;
