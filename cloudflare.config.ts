import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "palawan-odyssey",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-19",
    compatibilityFlags: ["nodejs_compat", "nodejs_compat_populate_process_env"],
    domains: ["palawancollective.com"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
